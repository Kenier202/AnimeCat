import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, switchMap } from 'rxjs';
import { AnimeApiService } from '@data/animecat-api/anime-api.service';
import { AnimeCardComponent } from '@shared/ui/anime-card/anime-card.component';
import { SkeletonCardComponent } from '@shared/ui/skeleton-card/skeleton-card.component';
import { Anime } from '@domain/models/anime.model';

@Component({
  selector: 'app-search-page',
  imports: [FormsModule, AnimeCardComponent, SkeletonCardComponent],
  template: `
    <div class="pt-20 pb-12 px-4 sm:px-8">
      <h1 class="text-3xl font-black text-white mb-6">Search</h1>

      <div class="relative max-w-xl mb-8">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-(--color-text-muted) fill-current" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <input
          type="text"
          [(ngModel)]="query"
          (ngModelChange)="onQueryChange($event)"
          placeholder="Search anime, genres…"
          class="w-full bg-(--color-surface-700) text-white placeholder-(--color-text-muted) rounded pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-(--color-primary) transition"
        />
      </div>

      @if (loading()) {
        <div class="flex flex-wrap gap-4">
          @for (s of skeletons; track $index) {
            <app-skeleton-card />
          }
        </div>
      } @else if (results().length > 0) {
        <div class="flex flex-wrap gap-4">
          @for (anime of results(); track anime.id) {
            <app-anime-card [anime]="anime" (clicked)="goToDetail($event)" />
          }
        </div>
      } @else if (query.length > 0) {
        <p class="text-(--color-text-muted) text-sm">No results for "{{ query }}"</p>
      } @else {
        <p class="text-(--color-text-muted) text-sm">Type something to search…</p>
      }
    </div>
  `,
})
export class SearchPageComponent {
  private api = inject(AnimeApiService);
  private router = inject(Router);

  // Subject-based pipeline handles debounce and cancels stale requests automatically.
  // switchMap ensures only the latest search request is kept alive.
  private search$ = new Subject<string>();

  query = '';
  results = signal<Anime[]>([]);
  loading = signal(false);
  skeletons = Array(6);

  constructor() {
    this.search$.pipe(
      debounceTime(300),        // Wait 300ms after the user stops typing before firing
      distinctUntilChanged(),   // Skip request if query didn't change (e.g. backspace then retype)
      switchMap((q) => {
        this.loading.set(true);
        return this.api.search(q);
      })
    ).subscribe((res) => {
      this.results.set(res.data);
      this.loading.set(false);
    });
  }

  onQueryChange(q: string): void {
    if (q.trim().length === 0) {
      this.results.set([]);
      return;
    }
    this.search$.next(q.trim());
  }

  goToDetail(anime: Anime): void {
    this.router.navigate(['/anime', anime.id]);
  }
}

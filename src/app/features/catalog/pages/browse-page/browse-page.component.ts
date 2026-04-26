import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, switchMap } from 'rxjs';
import { HorizontalRailComponent } from '@shared/ui/horizontal-rail/horizontal-rail.component';
import { AnimeCardComponent } from '@shared/ui/anime-card/anime-card.component';
import { SkeletonCardComponent } from '@shared/ui/skeleton-card/skeleton-card.component';
import { AnimeApiService } from '@data/animecat-api/anime-api.service';
import { Anime } from '@domain/models/anime.model';
import { FilterPanelComponent, AnimeFilters, EMPTY_FILTERS } from '@features/catalog/components/filter-panel/filter-panel.component';

@Component({
  selector: 'app-browse-page',
  imports: [FormsModule, HorizontalRailComponent, AnimeCardComponent, SkeletonCardComponent, FilterPanelComponent],
  templateUrl: './browse-page.component.html',
})
export class BrowsePageComponent implements OnInit {
  private api = inject(AnimeApiService);
  private router = inject(Router);
  private search$ = new Subject<string>();

  query = '';
  // rawResults: unfiltered API response (search or full catalog)
  private rawResults: Anime[] = [];
  results = signal<Anime[]>([]);
  searching = signal(false);

  filterOpen = signal(false);
  activeFilters = signal<AnimeFilters>({ ...EMPTY_FILTERS });

  trending: Anime[] = [];
  popular: Anime[] = [];
  topRated: Anime[] = [];
  loading = true;
  skeletons = Array(8);

  // Show results grid when there's a query OR active filters
  get showResults(): boolean {
    return this.query.trim().length > 0 || this.hasActiveFilters;
  }

  get hasActiveFilters(): boolean {
    const f = this.activeFilters();
    return f.genres.length > 0 || f.formats.length > 0 || f.statuses.length > 0 || f.minScore !== null;
  }

  ngOnInit(): void {
    this.api.getTrending().subscribe((data) => { this.trending = data; this.loading = false; });
    this.api.getPopular().subscribe((data) => { this.popular = data; });
    this.api.getTopRated().subscribe((data) => { this.topRated = data; });

    // Debounced search pipeline — cancels stale requests with switchMap
    this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) => {
        this.searching.set(true);
        return this.api.search(q);
      })
    ).subscribe((res) => {
      this.rawResults = res.data;
      this.results.set(this.applyFilters(res.data, this.activeFilters()));
      this.searching.set(false);
    });
  }

  onQueryChange(q: string): void {
    if (q.trim().length === 0) {
      this.rawResults = [];
      // If filters are still active, reload the full catalog filtered
      if (this.hasActiveFilters) {
        this.loadFilteredCatalog(this.activeFilters());
      } else {
        this.results.set([]);
      }
      return;
    }
    this.search$.next(q.trim());
  }

  onFiltersApplied(filters: AnimeFilters): void {
    this.activeFilters.set(filters);

    if (this.query.trim().length > 0) {
      // Re-filter existing search results
      this.results.set(this.applyFilters(this.rawResults, filters));
    } else {
      // No query — browse the full catalog with filters
      this.loadFilteredCatalog(filters);
    }
  }

  private loadFilteredCatalog(filters: AnimeFilters): void {
    const isActive = filters.genres.length > 0 || filters.formats.length > 0
      || filters.statuses.length > 0 || filters.minScore !== null;

    if (!isActive) {
      this.results.set([]);
      return;
    }

    this.searching.set(true);
    this.api.getAll().subscribe((all) => {
      this.rawResults = all;
      this.results.set(this.applyFilters(all, filters));
      this.searching.set(false);
    });
  }

  private applyFilters(anime: Anime[], filters: AnimeFilters): Anime[] {
    return anime.filter((a) => {
      if (filters.genres.length > 0 && !filters.genres.some((g) => a.genres.includes(g))) return false;
      if (filters.formats.length > 0 && !filters.formats.includes(a.format)) return false;
      if (filters.statuses.length > 0 && !filters.statuses.includes(a.status)) return false;
      if (filters.minScore !== null && (a.score ?? 0) < filters.minScore) return false;
      return true;
    });
  }

  goToDetail(anime: Anime): void {
    this.router.navigate(['/anime', anime.id]);
  }
}

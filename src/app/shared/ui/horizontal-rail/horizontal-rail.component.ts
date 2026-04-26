import { Component, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Anime } from '@domain/models/anime.model';
import { AnimeCardComponent } from '@shared/ui/anime-card/anime-card.component';
import { SkeletonCardComponent } from '@shared/ui/skeleton-card/skeleton-card.component';

@Component({
  selector: 'app-horizontal-rail',
  imports: [AnimeCardComponent, SkeletonCardComponent],
  templateUrl: './horizontal-rail.component.html',
})
export class HorizontalRailComponent {
  title = input.required<string>();
  items = input<Anime[]>([]);
  isLoading = input(false);

  protected skeletons = Array(6);

  constructor(private router: Router) {}

  protected onAnimeClick(anime: Anime): void {
    this.router.navigate(['/anime', anime.id]);
  }
}
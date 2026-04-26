import { Component, input } from '@angular/core';
import { Anime } from '@domain/models/anime.model';
import { AnimeStatus } from '@domain/models/enums/anime-status.enum';

@Component({
  selector: 'app-anime-hero',
  templateUrl: './anime-hero.component.html',
})
export class AnimeHeroComponent {
  anime = input.required<Anime>();

  protected onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  protected onCoverError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://placehold.co/200x280/1f1f1f/737373?text=No+Image';
  }

  // Crunchyroll-style score: convert 0–100 scale to single decimal (e.g. 91 → "9.1")
  protected get displayScore(): string {
    return this.anime().score != null ? (this.anime().score! / 10).toFixed(1) : 'N/A';
  }

  protected get statusLabel(): string {
    const labels: Record<AnimeStatus, string> = {
      [AnimeStatus.Releasing]:       'Airing',
      [AnimeStatus.Finished]:        'Finished',
      [AnimeStatus.NotYetReleased]:  'Coming Soon',
      [AnimeStatus.Hiatus]:          'On Hiatus',
      [AnimeStatus.Cancelled]:       'Cancelled',
    };
    return labels[this.anime().status] ?? this.anime().status;
  }

  // Returns Tailwind classes for the status badge background and text color.
  protected get statusClasses(): string {
    const map: Record<AnimeStatus, string> = {
      [AnimeStatus.Releasing]:      'bg-green-500/20 text-green-400',
      [AnimeStatus.Finished]:       'bg-blue-500/20 text-blue-400',
      [AnimeStatus.NotYetReleased]: 'bg-violet-500/20 text-violet-400',
      [AnimeStatus.Hiatus]:         'bg-orange-500/20 text-orange-400',
      [AnimeStatus.Cancelled]:      'bg-red-500/20 text-red-400',
    };
    return map[this.anime().status] ?? 'bg-white/10 text-text-secondary';
  }
}

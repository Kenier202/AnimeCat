import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Anime } from '@domain/models/anime.model';

@Component({
  selector: 'app-anime-card',
  imports: [NgClass],
  templateUrl: './anime-card.component.html',
})
export class AnimeCardComponent {
  anime = input.required<Anime>();
  clicked = output<Anime>();

  protected get scoreColor(): string {
    const score = this.anime().score ?? 0;
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  }

  protected get scoreLabel(): string {
    const score = this.anime().score;
    return score != null ? `${score}%` : 'N/A';
  }

  protected onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/200x280/1f1f1f/737373?text=No+Image';
  }
}
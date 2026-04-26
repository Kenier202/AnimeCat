import { Component, input } from '@angular/core';
import { Episode } from '@domain/models/episode.model';

@Component({
  selector: 'app-episodes-list',
  templateUrl: './episodes-list.component.html',
})
export class EpisodesListComponent {
  episodes = input.required<Episode[]>();

  protected formatDuration(minutes: number | null): string {
    if (!minutes) return '';
    return minutes >= 60
      ? `${Math.floor(minutes / 60)}h ${minutes % 60}m`
      : `${minutes}m`;
  }

  protected formatDate(iso: string | null): string {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  protected onThumbError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://placehold.co/320x180/1f1f1f/404040?text=No+Preview';
  }
}

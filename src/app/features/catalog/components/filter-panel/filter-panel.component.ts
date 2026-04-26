import { Component, input, output, signal, computed, OnChanges } from '@angular/core';
import { AnimeFormat } from '@domain/models/enums/anime-format.enum';
import { AnimeStatus } from '@domain/models/enums/anime-status.enum';

export interface AnimeFilters {
  genres: string[];
  formats: AnimeFormat[];
  statuses: AnimeStatus[];
  minScore: number | null;
}

export const EMPTY_FILTERS: AnimeFilters = {
  genres: [],
  formats: [],
  statuses: [],
  minScore: null,
};

@Component({
  selector: 'app-filter-panel',
  templateUrl: './filter-panel.component.html',
})
export class FilterPanelComponent implements OnChanges {
  isOpen = input.required<boolean>();
  currentFilters = input<AnimeFilters>(EMPTY_FILTERS);

  closed = output<void>();
  applied = output<AnimeFilters>();

  // Draft state — only applied when the user clicks "Aplicar"
  protected draft = signal<AnimeFilters>({ ...EMPTY_FILTERS });

  protected activeCount = computed(() => {
    const f = this.draft();
    return f.genres.length + f.formats.length + f.statuses.length + (f.minScore ? 1 : 0);
  });

  protected readonly genreOptions = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
    'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Slice of Life',
    'Supernatural', 'Thriller', 'Historical', 'Military', 'Sports',
  ];

  protected readonly formatOptions: { label: string; value: AnimeFormat }[] = [
    { label: 'Serie TV', value: AnimeFormat.TV },
    { label: 'Película', value: AnimeFormat.Movie },
    { label: 'OVA', value: AnimeFormat.OVA },
    { label: 'ONA', value: AnimeFormat.ONA },
    { label: 'Especial', value: AnimeFormat.Special },
  ];

  protected readonly statusOptions: { label: string; value: AnimeStatus }[] = [
    { label: 'En emisión', value: AnimeStatus.Releasing },
    { label: 'Finalizado', value: AnimeStatus.Finished },
    { label: 'Próximamente', value: AnimeStatus.NotYetReleased },
    { label: 'En pausa', value: AnimeStatus.Hiatus },
    { label: 'Cancelado', value: AnimeStatus.Cancelled },
  ];

  protected readonly scoreOptions = [
    { label: '6+ ★', value: 60 },
    { label: '7+ ★', value: 70 },
    { label: '8+ ★', value: 80 },
    { label: '9+ ★', value: 90 },
  ];

  // Sync draft with current filters each time the panel opens
  ngOnChanges(): void {
    if (this.isOpen()) {
      this.draft.set({ ...this.currentFilters() });
    }
  }

  protected toggleGenre(genre: string): void {
    this.draft.update((f) => ({
      ...f,
      genres: f.genres.includes(genre)
        ? f.genres.filter((g) => g !== genre)
        : [...f.genres, genre],
    }));
  }

  protected toggleFormat(format: AnimeFormat): void {
    this.draft.update((f) => ({
      ...f,
      formats: f.formats.includes(format)
        ? f.formats.filter((v) => v !== format)
        : [...f.formats, format],
    }));
  }

  protected toggleStatus(status: AnimeStatus): void {
    this.draft.update((f) => ({
      ...f,
      statuses: f.statuses.includes(status)
        ? f.statuses.filter((s) => s !== status)
        : [...f.statuses, status],
    }));
  }

  protected setScore(score: number): void {
    this.draft.update((f) => ({
      ...f,
      minScore: f.minScore === score ? null : score,
    }));
  }

  protected apply(): void {
    this.applied.emit(this.draft());
    this.closed.emit();
  }

  protected clear(): void {
    this.draft.set({ ...EMPTY_FILTERS });
  }
}

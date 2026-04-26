import { Component } from '@angular/core';

// Animated placeholder shown while anime data is loading.
// Dimensions match AnimeCardComponent exactly so the layout doesn't shift when real cards arrive.
@Component({
  selector: 'app-skeleton-card',
  template: `
    <div class="shrink-0 w-36 sm:w-44 animate-pulse">
      <div class="aspect-2/3 rounded-(--radius-card) bg-(--color-surface-700)"></div>
      <div class="mt-2 space-y-1.5">
        <div class="h-3 bg-(--color-surface-700) rounded w-full"></div>
        <div class="h-3 bg-(--color-surface-700) rounded w-2/3"></div>
      </div>
    </div>
  `,
})
export class SkeletonCardComponent {}

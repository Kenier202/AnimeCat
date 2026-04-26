import { Routes } from '@angular/router';

export const ANIME_DETAIL_ROUTES: Routes = [
  {
    path: 'anime/:id',
    loadComponent: () =>
      import('./pages/detail-page/detail-page.component').then((m) => m.DetailPageComponent),
  },
];

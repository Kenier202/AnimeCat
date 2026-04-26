import { Routes } from '@angular/router';

// Home feature routes. loadComponent ensures the HomePageComponent bundle
// is only downloaded when the user lands on "/", keeping the initial load small.
export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home-page/home-page.component').then((m) => m.HomePageComponent),
  },
];

import { Routes } from '@angular/router';

// Catalog feature routes. Both pages are lazy-loaded so their bundles
// are only fetched when the user navigates to /browse or /search.
export const CATALOG_ROUTES: Routes = [
  {
    path: 'browse',
    loadComponent: () =>
      import('./pages/browse-page/browse-page.component').then((m) => m.BrowsePageComponent),
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search-page/search-page.component').then((m) => m.SearchPageComponent),
  },
];

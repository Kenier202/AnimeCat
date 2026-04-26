import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('@features/home/home.routes').then((m) => m.HOME_ROUTES),
      },
      {
        path: '',
        loadChildren: () =>
          import('@features/catalog/catalog.routes').then((m) => m.CATALOG_ROUTES),
      },
      {
        path: '',
        loadChildren: () =>
          import('@features/anime-detail/anime-detail.routes').then((m) => m.ANIME_DETAIL_ROUTES),
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];

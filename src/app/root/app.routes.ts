import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'example',
  },
  {
    path: 'example',
    loadChildren: () => import('../features/example/routes/example.routes'),
  },
  {
    path: '**',
    redirectTo: 'example',
  },
];

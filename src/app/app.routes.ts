import { Routes } from '@angular/router';
import { authGuard } from '@core/auth/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadChildren: () => import('@features/auth/auth.routes').then(m => m.authRoutes),
  },
  {
    path: 'dashboard',
    canMatch: [authGuard],
    loadChildren: () => import('@features/dashboard/dashboard.routes').then(m => m.dashboardRoutes),
  },
  {
    path: '**',
    loadComponent: () => import('@features/not-found/not-found.component').then(m => m.NotFoundComponent),
    title: '404 – Not Found',
  },
];

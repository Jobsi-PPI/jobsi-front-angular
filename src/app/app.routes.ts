import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth' },
  {
    path: 'auth',
    title: 'Jobsi | Iniciar sesión',
    loadComponent: () => import('./pages/auth/auth').then((m) => m.Auth),
  },
  {
    path: 'home',
    title: 'Jobsi | Explorar Jobs',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'my-jobs',
    title: 'Jobsi | Mis Jobs',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/my-jobs/my-jobs').then((m) => m.MyJobs),
  },
  {
    path: 'applications',
    title: 'Jobsi | Postulaciones recibidas',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/applications/applications').then((m) => m.Applications),
  },
  {
    path: 'profile',
    title: 'Jobsi | Mi Perfil',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
  },
  { path: '**', redirectTo: 'auth' },
];

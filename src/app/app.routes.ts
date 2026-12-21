import type { Routes } from '@angular/router'
import { authGuard } from '@/app/core/guards/auth-guard'

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login'),
  },
  {
    path: 'C',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/C/c.routes'),
  },
  {
    path: 'H28/2/yearEndMeeting',
    loadComponent: () => import('./pages/H28/2/year-end-meeting/year-end-meeting'),
  },
  {
    path: '**',
    redirectTo: '',
  },
]

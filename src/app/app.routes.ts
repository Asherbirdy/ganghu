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
    loadComponent: () => import('@/app/shared/components/layout/main-layout/main-layout'),
    children: [
      {
        path: 'list',
        loadComponent: () => import('./pages/C/list/list'),
      },
      {
        path: 'user',
        loadComponent: () => import('./pages/C/user/user'),
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'list',
      },
    ],
  },
  {
    path: 'H28',
    children: [
      {
        path: '2/yearEndMeeting',
        loadComponent: () => import('./pages/H28/2/year-end-meeting/year-end-meeting'),
      },
      {
        path: '2/gangHuMeeting',
        loadComponent: () => import('./pages/H28/2/gang-hu-meeting/gang-hu-meeting'),
      },
      {
        path: '2/gangHuMeeting-info',
        loadComponent: () => import('./pages/H28/2/gang-hu-meeting-info/gang-hu-meeting-info'),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
]

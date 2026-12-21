import type { Routes } from '@angular/router'

export default [
  {
    path: 'user',
    loadComponent: () => import('./user/user'),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'user',
  },
] satisfies Routes

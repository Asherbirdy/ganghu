import type { Routes } from '@angular/router'

export default [
  {
    path: '2/yearEndMeeting',
    loadComponent: () => import('./2/year-end-meeting/year-end-meeting'),
  },
  {
    path: '2/gangHuMeeting',
    loadComponent: () => import('./2/gang-hu-meeting/gang-hu-meeting'),
  },
  {
    path: '2/gangHuMeeting-info',
    loadComponent: () => import('./2/gang-hu-meeting-info/gang-hu-meeting-info'),
  },
] satisfies Routes

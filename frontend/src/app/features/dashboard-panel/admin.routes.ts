import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin-layout.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('../dashboard-panel/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
      path: 'users',
      loadComponent: () =>
        import('./users/users.component').then(m => m.UsersComponent)
      }
    ]
  }
];





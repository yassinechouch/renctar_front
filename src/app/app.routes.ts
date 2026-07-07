import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./landing/landing.routes').then((m) => m.LANDING_ROUTES),
  },

  {
    path: 'auth',
    loadChildren: () =>
      import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },

//   {
//     path: 'admin',
//     loadChildren: () =>
//       import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
//   },

  {
    path: 'agence',
    loadChildren: () =>
      import('./agence/agence.routes').then((m) => m.PARTNER_ROUTES),
  },

//   {
//     path: 'client',
//     loadChildren: () =>
//       import('./client/client.routes').then((m) => m.CLIENT_ROUTES),
//   },

  {
    path: '**',
    redirectTo: '',
  },
];

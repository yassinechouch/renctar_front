import { Routes } from '@angular/router';


export const PARTNER_ROUTES: Routes = [
  {
    path: '',
    // canActivate: [AuthGuard, PartnerGuard],
    loadComponent: () => import('./partner-layout/partner-layout.component').then(m => m.PartnerLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('../agence/dashbord-overview/dashbord-overview.component').then(m => m.DashbordOverviewComponent)
      },
      {
        path: 'vehicules',
        loadComponent: () => import('../agence/véhicule/list-vehicule/list-vehicule.component').then(m => m.ListVehiculeComponent)
      },
      
    ]
  }
];
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterClientComponent } from './register-client/register-client.component';
import { RegisterAgenceComponent } from './register-agence/register-agence.component';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register-client',
    component: RegisterClientComponent,
  },
  {
    path: 'register-agence',
    component: RegisterAgenceComponent,
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
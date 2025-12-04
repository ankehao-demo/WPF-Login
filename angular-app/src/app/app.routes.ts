import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { AccountInfo } from './components/account-info/account-info';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'account-info', component: AccountInfo }
];

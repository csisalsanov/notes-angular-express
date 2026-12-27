import { Routes } from '@angular/router';
import { Login } from './features/auth/feature/login/login.component';
import { AppShell } from './layouts/app-shell/app-shell.component';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'main', component: AppShell },
  { path: '**', redirectTo: '' },
];

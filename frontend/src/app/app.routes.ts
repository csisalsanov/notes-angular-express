import { Routes } from '@angular/router';
import {Login} from './features/login/login';
import {Main} from './features/main/main';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'main', component: Main },
  { path: '**', redirectTo: '' },
];

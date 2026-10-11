import { Routes } from '@angular/router';
import { NotesList } from './features/notes/notes-list/notes-list';

export const routes: Routes = [
  { path: '', component: NotesList },
  { path: '**', redirectTo: '' },
];

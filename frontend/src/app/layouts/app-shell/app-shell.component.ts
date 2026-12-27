import { Component } from '@angular/core';
import { NotesList } from '../../features/notes/feature/notes-list/notes-list.component';
import { Sidebar } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  imports: [Sidebar, NotesList],
  templateUrl: './app-shell.template.html',
  styleUrl: './app-shell.component.scss',
})
export class AppShell {}

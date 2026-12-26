import { Component } from '@angular/core';
import { Navigation } from '../navigation/navigation';
import { NotesList } from '../notes/notes-list/notes-list';

@Component({
  selector: 'app-main',
  imports: [Navigation, NotesList],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {}

import { Component } from '@angular/core';
import {Navigation} from '../navigation/navigation';
import {NotesList} from '../notes/notes-list/notes-list';
import {AddPostDialogComponent} from '../add-post-dialog/add-post-dialog';

@Component({
  selector: 'app-main',
  imports: [
    Navigation,
    NotesList,
    AddPostDialogComponent
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
  standalone: true
})
export class Main {

}

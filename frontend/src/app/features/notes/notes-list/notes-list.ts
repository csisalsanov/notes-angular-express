import {Component, inject, signal, OnInit, effect, computed} from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NotesService } from '../../../core/services/notes.service';
import { Note, ApiResponse } from '../../../core/models/note.model';
import { environment } from '../../../../environments/environment';
import {PostsStore} from '../../../store/posts/posts.store';

@Component({
  selector: 'app-notes-list',
  imports: [DatePipe],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss',
})
export class NotesList implements OnInit {
  private readonly notesService = inject(NotesService);
  private readonly http = inject(HttpClient);
  private readonly store = inject(PostsStore);

  notes = signal<Note[]>([]);
  loading = computed(() => this.store.isLoading());
  error = signal<string | null>(null);
  healthStatus = signal<string | null>(null);

  constructor() {
    effect(() => {
      this.notes.set(this.store.items())
    });
  }

  ngOnInit(): void {
    this.loadPosts();
    this.checkHealth();
  }

  loadPosts(): void {
    this.store.loadPosts();
  }

  deletePost(id: number): void {
    this.store.deletePost(id);
  }

  /** Quick check that Angular can reach the backend */
  private checkHealth(): void {
    this.http
      .get<ApiResponse<{ status: string }>>(`${environment.apiUrl}/health`)
      .subscribe({
        next: (res) => this.healthStatus.set(res.data?.status ?? 'unknown'),
        error: () => this.healthStatus.set('offline'),
      });
  }
}

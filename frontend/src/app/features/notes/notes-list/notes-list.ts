import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NotesService } from '../../../core/services/notes.service';
import { Note, ApiResponse } from '../../../core/models/note.model';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-notes-list',
  imports: [DatePipe],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss',
})
export class NotesList implements OnInit {
  private readonly notesService = inject(NotesService);
  private readonly http = inject(HttpClient);

  notes = signal<Note[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  healthStatus = signal<string | null>(null);

  ngOnInit(): void {
    this.loadNotes();
    this.checkHealth();
  }

  loadNotes(): void {
    this.loading.set(true);
    this.error.set(null);

    this.notesService.getAll().subscribe({
      next: (notes) => {
        this.notes.set(notes);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load notes. Is the backend running on port 3000?');
        this.loading.set(false);
        console.error(err);
      },
    });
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

import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../../../core/models/note.model';
import { environment } from '../../../../environments/environment';
import { PostsStore } from '../../../store/posts/posts.store';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationModal } from '../../../shared/confirmation-modal/confirmation-modal';

@Component({
  selector: 'app-notes-list',
  imports: [DatePipe, NgClass],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss',
  providers: [DialogService],
})
export class NotesList implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly store = inject(PostsStore);
  private readonly dialogService = inject(DialogService);

  readonly notes = this.store.items;
  readonly loading = this.store.isLoading;
  readonly healthStatus = signal<string | null>(null);
  private dialogRef: DynamicDialogRef | null = null;

  ngOnInit(): void {
    this.store.loadPosts();
    this.checkHealth();
  }

  addToFavourites(id: string): void {
    this.store.toggleFavourite(id);
  }

  deletePost(id: string): void {
    this.dialogRef = this.dialogService.open(ConfirmationModal, {
      header: 'Delete note',
      width: '24rem',
      modal: true,
      closable: true,
    });

    this.dialogRef?.onClose.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.store.deletePost(id);
      }
    });
  }

  private checkHealth(): void {
    this.http
      .get<ApiResponse<{ status: string }>>(`${environment.apiUrl}/health`)
      .subscribe({
        next: (res) => this.healthStatus.set(res.data?.status ?? 'unknown'),
        error: () => this.healthStatus.set('offline'),
      });
  }
}

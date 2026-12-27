import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmationModal } from '../../../../shared/confirmation-modal/confirmation-modal.component';
import { HealthBadge } from '../../../../shared/health-badge/health-badge.component';
import { PostsStore } from '../../data-access/posts.store';

@Component({
  selector: 'app-notes-list',
  imports: [DatePipe, NgClass, HealthBadge],
  templateUrl: './notes-list.template.html',
  styleUrl: './notes-list.component.scss',
  providers: [DialogService],
})
export class NotesList implements OnInit {
  private readonly store = inject(PostsStore);
  private readonly dialogService = inject(DialogService);

  readonly notes = this.store.items;
  readonly loading = this.store.isLoading;
  private dialogRef: DynamicDialogRef | null = null;

  ngOnInit(): void {
    this.store.loadPosts();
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
}

import { Component, inject } from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-confirmation-modal',
  templateUrl: './confirmation-modal.template.html',
  styleUrl: './confirmation-modal.component.scss',
})
export class ConfirmationModal {
  private readonly ref = inject(DynamicDialogRef);

  onCancel(): void {
    this.ref.close(false);
  }

  onConfirm(): void {
    this.ref.close(true);
  }
}

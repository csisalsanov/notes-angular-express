import { Component, inject } from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { TranslocoPipe } from '@jsverse/transloco';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-confirmation-modal',
  imports: [TranslocoPipe, ButtonModule],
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

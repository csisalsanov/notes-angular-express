import { Component, inject, model } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { PostsStore } from '../../data-access/posts.store';

@Component({
  selector: 'app-add-post-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, DialogModule, ButtonModule, InputTextModule, TranslocoPipe],
  providers: [provideTranslocoScope('NOTES')],
  templateUrl: './add-post-dialog.template.html',
  styleUrls: ['./add-post-dialog.component.scss'],
})
export class AddPostDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(PostsStore);

  readonly visible = model<boolean>(false);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    content: ['', [Validators.required, Validators.maxLength(1000)]],
  });

  close(): void {
    this.visible.set(false);
  }

  resetForm(): void {
    this.form.reset();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, content } = this.form.getRawValue();
    this.store.createPost({ title: title.trim(), content: content.trim() });
    this.close();
  }
}

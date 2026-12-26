import { Component, inject, model } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PostsStore } from '../../store/posts/posts.store';

@Component({
  selector: 'app-add-post-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, DialogModule, ButtonModule, InputTextModule],
  templateUrl: './add-post-dialog.component.html',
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
    this.store.setIsModalVisible(false);
  }

  resetForm(): void {
    this.form.reset();
    this.store.setIsModalVisible(false);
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

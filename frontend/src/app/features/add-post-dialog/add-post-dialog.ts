import {Component, computed, signal, model, output, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import {PostsStore} from '../../store/posts/posts.store';


export interface PostData {
  title: string;
  content: string;
}

@Component({
  selector: 'app-add-post-dialog',
  standalone: true,
  imports: [
    FormsModule,
    DialogModule,
    ButtonModule,
    InputTextModule,
  ],
  templateUrl: './add-post-dialog.component.html',
  styleUrls: ['./add-post-dialog.component.scss']
})
export class AddPostDialogComponent {
  readonly store = inject(PostsStore);
  // Двусторонний сигнал видимости (управляется как изнутри, так и снаружи)
  visible = model<boolean>(false);

  // Выходной сигнал для передачи данных созданного поста в родительский компонент
  postCreated = output<PostData>();

  // Внутренние сигналы формы
  title = signal<string>('');
  content = signal<string>('');

  // Валидация полей
  isFormInvalid = computed(() => {
    return this.title().trim().length < 3 || this.content().trim().length === 0;
  });

  close() {
    this.store.setIsModalVisible(false);
    this.visible.set(false);
  }

  // Сброс полей при закрытии (триггерится событием p-dialog onHide)
  resetForm() {
    this.title.set('');
    this.content.set('');
    this.store.setIsModalVisible(false);
  }

  submit(): void {
    if (!this.isFormInvalid()) {
      this.store.createPost({
        title: this.title().trim(),
        content: this.content().trim()
      })
      this.close();
    }
  }
}

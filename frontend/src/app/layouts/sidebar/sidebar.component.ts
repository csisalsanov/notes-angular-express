import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../features/auth/data-access/auth.service';
import { AddPostDialogComponent } from '../../features/notes/ui/add-post-dialog/add-post-dialog.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.template.html',
  styleUrl: './sidebar.component.scss',
  imports: [AddPostDialogComponent],
})
export class Sidebar {
  readonly auth = inject(AuthService);
  readonly isModalVisible = signal(false);

  addPost(): void {
    this.isModalVisible.set(true);
  }

  logout(): void {
    this.auth.logout();
  }
}

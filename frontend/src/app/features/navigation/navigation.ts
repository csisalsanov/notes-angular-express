import { Component, inject, signal } from '@angular/core';
import { AddPostDialogComponent } from '../add-post-dialog/add-post-dialog';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  imports: [AddPostDialogComponent],
})
export class Navigation {
  readonly auth = inject(AuthService);
  readonly isModalVisible = signal(false);

  addPost(): void {
    this.isModalVisible.set(true);
  }

  logout(): void {
    this.auth.logout();
  }
}

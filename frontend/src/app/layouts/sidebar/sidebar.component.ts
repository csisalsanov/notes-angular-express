import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { AuthService } from '../../features/auth/data-access/auth.service';
import { AddPostDialogComponent } from '../../features/notes/ui/add-post-dialog/add-post-dialog.component';
import { LanguageSwitcher } from '../../shared/language-switcher/language-switcher.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.template.html',
  styleUrl: './sidebar.component.scss',
  imports: [AddPostDialogComponent, LanguageSwitcher, TranslocoPipe],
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

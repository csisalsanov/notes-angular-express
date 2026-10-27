import {Component, computed, effect, inject} from '@angular/core';
import {AddPostDialogComponent} from '../add-post-dialog/add-post-dialog';
import {PostsStore} from '../../store/posts/posts.store';
import {AuthService} from '../../core/auth/auth.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  imports: [
    AddPostDialogComponent
  ]
})
export class Navigation {
  readonly store = inject(PostsStore);
  readonly auth = inject(AuthService);


  addPost() {
    this.store.setIsModalVisible(true);
  }

  logout() {
    this.auth.logout();
  }
}

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { PostsStore } from '../../data-access/posts.store';

@Component({
  selector: 'app-post-search',
  standalone: true,
  imports: [FormsModule, InputTextModule, IconFieldModule, InputIconModule, TranslocoPipe],
  providers: [provideTranslocoScope('NOTES')],
  templateUrl: './post-search.template.html',
  styleUrl: './post-search.component.scss',
})
export class PostSearchComponent {
  readonly store = inject(PostsStore);
}

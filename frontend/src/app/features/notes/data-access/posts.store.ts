import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { NotesService } from './notes.service';
import { Note } from './note.model';

export interface Post {
  title: string;
  content: string;
}

export interface PostsState {
  items: Note[];
  isLoading: boolean;
  searchQuery: string;
}

const initialState: PostsState = {
  items: [],
  isLoading: false,
  searchQuery: '',
};

export const PostsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    notesCount: computed(() => store.items().length),
    filteredItems: computed(() => {
      const query = store.searchQuery().trim().toLowerCase();
      if (!query) {
        return store.items();
      }

      return store.items().filter((note) => note.title.toLowerCase().includes(query));
    }),
  })),
  withMethods((store) => {
    const notesService = inject(NotesService);

    return {
      loadPosts(): void {
        patchState(store, { isLoading: true });
        notesService.getAll().subscribe((posts) => {
          patchState(store, { items: posts, isLoading: false });
        });
      },

      setLoading(isLoading: boolean): void {
        patchState(store, { isLoading });
      },

      setSearchQuery(searchQuery: string): void {
        patchState(store, { searchQuery });
      },

      createPost(post: Post): void {
        notesService.create(post).subscribe((newPost) => {
          patchState(store, { items: [newPost, ...store.items()] });
        });
      },

      deletePost(id: string): void {
        notesService.delete(id).subscribe(() => {
          patchState(store, { items: store.items().filter((note) => note.id !== id) });
        });
      },

      toggleFavourite(id: string): void {
        const current = store.items().find((note) => note.id === id);
        if (!current) {
          return;
        }

        notesService.toggleFavourite(id, !current.favourite).subscribe((updated) => {
          patchState(store, {
            items: store.items().map((note) => (note.id === id ? updated : note)),
          });
        });
      },
    };
  })
);

import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';
import {computed, inject} from '@angular/core';
import {NotesService} from '../../core/services/notes.service';
import {Note} from '../../core/models/note.model';

// 1. Определяем интерфейс сущности и состояния
export interface Post {
  title: string;
  content: string;
}

export interface PostsState {
  items: Note[];
  isLoading: boolean;
  isModalVisible: boolean;
}

// 2. Начальное состояние
const initialState: PostsState = {
  items: [],
  isLoading: false,
  isModalVisible: false
};

// 3. Создаем Signal Store
export const PostsStore = signalStore(
  { providedIn: 'root' }, // Стор доступен глобально как синглтон

  // Инициализация состояния (автоматически создает сигналы store.items и store.isLoading)
  withState(initialState),

  // Вычисляемые свойства (Селекторы на базе Сигналов)
  withComputed((store) => ({
    notesCount: computed(() => store.items().length),
  })),

  // Методы для изменения состояния
  withMethods((store) => {
    const notesService = inject(NotesService);

    const loadPosts = (): void => {
      patchState(store, { isLoading: true });
      notesService.getAll().subscribe((posts: Note[]) => {
        patchState(store, { items: posts, isLoading: false });
      });
    };

    return {
      loadPosts,

      setIsModalVisible: (isModalVisible: boolean) => {
        patchState(store, { isModalVisible });
      },

      setLoading(isLoading: boolean): void {
        patchState(store, { isLoading });
      },

      createPost(post: Post): void {
        notesService.create(post).subscribe((newPost) => {
          patchState(store, {
                items: [...store.items(), newPost]
              });

          loadPosts()
        });
      },

      deletePost(id: number): void {
        notesService.delete(id).subscribe(() => {
          patchState(store, {
            items: store.items().filter(note => +note.id !== id)
          });
        });
      }
    }

    // addPost(title: string): void {
    //   const newPost: Post = { id: Date.now(), title };
    //   patchState(store, {
    //     items: [...store.items(), newPost]
    //   });
    // },
  })
);

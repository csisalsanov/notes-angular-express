import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { PostsStore } from './posts.store';
import { NotesService } from './notes.service';
import { Note } from './note.model';

const notes: Note[] = [
  {
    id: 'note-1',
    title: 'Angular basics',
    content: 'Signals and components',
    createdAt: '2026-01-01T00:00:00.000Z',
    favourite: false,
  },
  {
    id: 'note-2',
    title: 'Node.js tips',
    content: 'Express middleware',
    createdAt: '2026-01-02T00:00:00.000Z',
    favourite: false,
  },
];

describe('PostsStore', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: NotesService,
          useValue: { getAll: jest.fn(() => of(notes)) },
        },
      ],
    });
  });

  it('returns all items when the search query is empty', () => {
    const store = TestBed.inject(PostsStore);
    store.loadPosts();

    expect(store.filteredItems()).toEqual(notes);
  });

  it('filters items by title case-insensitively and trims whitespace', () => {
    const store = TestBed.inject(PostsStore);
    store.loadPosts();

    store.setSearchQuery('  ANGULAR  ');

    expect(store.filteredItems()).toEqual([notes[0]]);
  });

  it('returns an empty list when no title matches the search query', () => {
    const store = TestBed.inject(PostsStore);
    store.loadPosts();

    store.setSearchQuery('non-existent');

    expect(store.filteredItems()).toEqual([]);
  });
});

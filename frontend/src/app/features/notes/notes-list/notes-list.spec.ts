import { signal } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { MockBuilder, MockInstance, MockRender, ngMocks } from 'ng-mocks';
import { NotesList } from './notes-list';
import { PostsStore } from '../../../store/posts/posts.store';
import { DialogService } from 'primeng/dynamicdialog';
import { ConfirmationModal } from '../../../shared/confirmation-modal/confirmation-modal';
import { Note } from '../../../core/models/note.model';

const note: Note = {
  id: 'note-1',
  title: 'First note',
  content: 'Hello from the sample app',
  createdAt: '2026-01-01T00:00:00.000Z',
  favourite: false,
};

describe('NotesList', () => {
  const store = {
    items: signal<Note[]>([note]),
    isLoading: signal(false),
    loadPosts: jest.fn(),
    toggleFavourite: jest.fn(),
    deletePost: jest.fn(),
    setIsModalVisible: jest.fn(),
    setLoading: jest.fn(),
    createPost: jest.fn(),
    notesCount: signal(1),
  };
  const dialogService = { open: jest.fn() };
  const http = {
    get: jest.fn(() => of({ success: true, data: { status: 'ok' } })),
  };

  MockInstance.scope();

  beforeEach(async () => {
    jest.clearAllMocks();
    MockInstance(PostsStore, () => store);
    MockInstance(DialogService, () => dialogService);
    await MockBuilder(NotesList)
      .keep(DatePipe, NgClass)
      .mock(ConfirmationModal)
      .provide({ provide: HttpClient, useValue: http });

    MockRender(NotesList);
  });

  it('renders notes and health status', () => {
    const component = ngMocks.findInstance(NotesList);
    expect(component.healthStatus()).toBe('ok');
    expect(ngMocks.formatText(ngMocks.find('h2'))).toContain('First note');
    expect(store.loadPosts).toHaveBeenCalled();
    expect(http.get).toHaveBeenCalledWith('http://localhost:3000/api/health');
  });

  it('toggles favourites using the note id', () => {
    const component = ngMocks.findInstance(NotesList);
    component.addToFavourites(note.id);
    expect(store.toggleFavourite).toHaveBeenCalledWith('note-1');
  });

  it('deletes a note only after confirmation', () => {
    const onClose = { subscribe: jest.fn() };
    dialogService.open.mockReturnValue({ onClose });

    const component = ngMocks.findInstance(NotesList);
    component.deletePost(note.id);

    expect(dialogService.open).toHaveBeenCalledWith(
      ConfirmationModal,
      expect.objectContaining({ modal: true })
    );
    expect(store.deletePost).not.toHaveBeenCalled();

    const callback = onClose.subscribe.mock.calls[0][0] as (confirmed: boolean) => void;
    callback(false);
    expect(store.deletePost).not.toHaveBeenCalled();

    callback(true);
    expect(store.deletePost).toHaveBeenCalledWith('note-1');
  });
});

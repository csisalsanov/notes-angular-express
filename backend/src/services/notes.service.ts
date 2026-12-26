import { CreateNoteDto, Note, UpdateNoteDto } from '../types/note.types';
import * as notesStore from '../data/notes.store';

export const listNotes = (userId: string): Promise<Note[]> =>
  notesStore.getAllNotes(userId);

export const createNote = (dto: CreateNoteDto, userId: string): Promise<Note> =>
  notesStore.createNote({
    title: dto.title,
    content: dto.content ?? '',
    userId,
  });

export const updateNote = (note: Note, dto: UpdateNoteDto): Promise<Note | undefined> =>
  notesStore.updateNoteById(note.id, {
    title: dto.title?.trim() ?? note.title,
    content: dto.content !== undefined ? dto.content.trim() : note.content,
  });

export const deleteNote = (note: Note): Promise<void> =>
  notesStore.deleteNoteById(note.id);

export const setFavourite = (
  note: Note,
  favourite: boolean
): Promise<Note | undefined> =>
  notesStore.setFavouriteById(note.id, favourite);

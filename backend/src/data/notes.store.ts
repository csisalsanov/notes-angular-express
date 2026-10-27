import { Note } from '../types/note.types';

/** In-memory store — replace with MongoDB on a later stage */
export const notes: Note[] = [];

let nextId = 3;

export function generateId(): string {
  return String(nextId++);
}

export const generateUserId = (id: string): string => Date.now().toString();

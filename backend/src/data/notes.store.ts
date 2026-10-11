import { Note } from '../types/note.types';

/** In-memory store — replace with MongoDB on a later stage */
export const notes: Note[] = [
  {
    id: '1',
    title: 'Welcome!',
    content: 'This is your first note. Edit or delete it from Angular.',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Node.js practice',
    content: 'Try adding a new note via POST /api/notes',
    createdAt: new Date().toISOString(),
  },
];

let nextId = 3;

export function generateId(): string {
  return String(nextId++);
}

import crypto from 'crypto';
import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { pool } from './db';
import { Note, UpdateNoteDto } from '../types/note.types';

interface NoteDbRow extends RowDataPacket {
  id: string;
  title: string;
  content: string;
  created_at: string;
  user_id: string;
  favourite: boolean;
}

function mapNote(row: NoteDbRow): Note {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    createdAt: new Date(row.created_at).toISOString(),
    userId: row.user_id,
    favourite: Boolean(row.favourite),
  };
}

export async function getAllNotes(userId: string): Promise<Note[]> {
  const [rows] = await pool.execute<NoteDbRow[]>(
    `SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC`,
    [userId]
  );
  return rows.map(mapNote);
}

export async function createNote(note: {
  title: string;
  content: string;
  userId: string;
}): Promise<Note> {
  const id = crypto.randomUUID();
  await pool.execute<ResultSetHeader>(
    `INSERT INTO notes (id, title, content, user_id, favourite) VALUES (?, ?, ?, ?, ?)`,
    [id, note.title, note.content, note.userId, false]
  );
  return {
    id,
    title: note.title,
    content: note.content,
    createdAt: new Date().toISOString(),
    userId: note.userId,
    favourite: false,
  };
}

export async function getNoteById(noteId: string): Promise<Note | undefined> {
  const [rows] = await pool.execute<NoteDbRow[]>(
    `SELECT * FROM notes WHERE id = ?`,
    [noteId]
  );
  return rows[0] ? mapNote(rows[0]) : undefined;
}

export async function updateNoteById(
  noteId: string,
  dto: UpdateNoteDto
): Promise<Note | undefined> {
  const fields: string[] = [];
  const values: string[] = [];

  if (dto.title !== undefined) {
    fields.push('title = ?');
    values.push(dto.title);
  }
  if (dto.content !== undefined) {
    fields.push('content = ?');
    values.push(dto.content);
  }

  if (fields.length === 0) {
    return getNoteById(noteId);
  }

  values.push(noteId);
  await pool.execute<ResultSetHeader>(
    `UPDATE notes SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
  return getNoteById(noteId);
}

export async function deleteNoteById(noteId: string): Promise<void> {
  await pool.execute<ResultSetHeader>(`DELETE FROM notes WHERE id = ?`, [noteId]);
}

export async function setFavouriteById(
  noteId: string,
  favourite: boolean
): Promise<Note | undefined> {
  await pool.execute<ResultSetHeader>(
    `UPDATE notes SET favourite = ? WHERE id = ?`,
    [favourite, noteId]
  );
  return getNoteById(noteId);
}

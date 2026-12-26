import jwt from 'jsonwebtoken';
import request from 'supertest';
import app from '../app';
import { config } from '../config';
import * as notesStore from '../data/notes.store';
import { Note } from '../types/note.types';

jest.mock('../data/notes.store');

const mockedStore = jest.mocked(notesStore);

const userId = 'user-1';
const token = jwt.sign({ userId, username: 'shamil' }, config.jwtSecret, { expiresIn: '15m' });

const note: Note = {
  id: 'note-1',
  title: 'First note',
  content: 'Hello',
  createdAt: '2026-01-01T00:00:00.000Z',
  userId,
  favourite: false,
};

describe('API smoke and notes routes', () => {
  it('returns 200 on /api/health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('ok');
  });

  it('rejects unauthenticated requests to /api/notes', async () => {
    const res = await request(app).get('/api/notes');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('lists notes for the authenticated user', async () => {
    mockedStore.getAllNotes.mockResolvedValue([note]);

    const res = await request(app)
      .get('/api/notes')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([note]);
    expect(mockedStore.getAllNotes).toHaveBeenCalledWith(userId);
  });

  it('validates the title when creating a note', async () => {
    const res = await request(app)
      .post('/api/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: '   ', content: 'body' });

    expect(res.status).toBe(400);
    expect(mockedStore.createNote).not.toHaveBeenCalled();
  });

  it('creates a note for the authenticated user', async () => {
    mockedStore.createNote.mockResolvedValue(note);

    const res = await request(app)
      .post('/api/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'First note', content: 'Hello' });

    expect(res.status).toBe(201);
    expect(res.body.data).toEqual(note);
    expect(mockedStore.createNote).toHaveBeenCalledWith({
      title: 'First note',
      content: 'Hello',
      userId,
    });
  });

  it('returns 404 for a note owned by another user', async () => {
    mockedStore.getNoteById.mockResolvedValue({ ...note, userId: 'user-2' });

    const res = await request(app)
      .get(`/api/notes/${note.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });

  it('updates the favourite flag', async () => {
    mockedStore.getNoteById.mockResolvedValue(note);
    mockedStore.setFavouriteById.mockResolvedValue({ ...note, favourite: true });

    const res = await request(app)
      .patch(`/api/notes/${note.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ favourite: true });

    expect(res.status).toBe(200);
    expect(res.body.data.favourite).toBe(true);
    expect(mockedStore.setFavouriteById).toHaveBeenCalledWith(note.id, true);
  });

  it('rejects a non-boolean favourite flag', async () => {
    mockedStore.getNoteById.mockResolvedValue(note);

    const res = await request(app)
      .patch(`/api/notes/${note.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ favourite: 'yes' });

    expect(res.status).toBe(400);
    expect(mockedStore.setFavouriteById).not.toHaveBeenCalled();
  });
});

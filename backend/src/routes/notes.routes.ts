import { Router, Request, Response } from 'express';
import { notes, generateId } from '../data/notes.store';
import { CreateNoteDto, UpdateNoteDto } from '../types/note.types';
import {AuthenticatedRequest} from "../middleware/auth.middleware";

const router = Router();

/** GET /api/notes — list all notes */
router.get('/', (_req: AuthenticatedRequest, res: Response) => {
  const userId = _req.user?.userId;
  const userNotes = notes.filter((n) => n.userId === userId);
  res.json({ success: true, data: userNotes });
});

/** GET /api/notes/:id — get one note */
router.get('/:id', (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const note = notes.find((n) => n.id === req.params.id);

  if (!note || note.userId !== userId) {
    res.status(404).json({ success: false, message: 'Заметка не найдена' });
    return;
  }

  res.json({ success: true, data: note });
});

/** POST /api/notes — create note */
router.post('/', (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const body = req.body as CreateNoteDto;

  if (!body.title?.trim()) {
    res.status(400).json({ success: false, message: 'Title is required' });
    return;
  }

  const note = {
    id: generateId(),
    userId: userId!,
    title: body.title.trim(),
    content: body.content?.trim() ?? '',
    createdAt: new Date().toISOString(),
  };

  notes.push(note);
  res.status(201).json({ success: true, data: note });
});

/** PUT /api/notes/:id — update note */
router.put('/:id', (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1 ||  notes[index].userId !== userId) {
    res.status(404).json({ success: false, message: 'Note not found' });
    return;
  }

  const body = req.body as UpdateNoteDto;
  const current = notes[index];

  notes[index] = {
    ...current,
    title: body.title?.trim() ?? current.title,
    content: body.content !== undefined ? body.content.trim() : current.content,
  };

  res.json({ success: true, data: notes[index] });
});

/** DELETE /api/notes/:id — delete note */
router.delete('/:id', (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.userId;
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1 ||  notes[index].userId !== userId) {
    res.status(404).json({ success: false, message: 'Note not found' });
    return;
  }

  const [deleted] = notes.splice(index, 1);
  res.json({ success: true, data: deleted });
});

export default router;

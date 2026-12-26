import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { CreateNoteDto, UpdateNoteDto } from '../types/note.types';
import * as notesService from '../services/notes.service';

export const getNotes = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const notes = await notesService.listNotes(req.user!.userId);
  res.json({ success: true, data: notes });
};

export const createNote = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const dto = req.body as CreateNoteDto;
  const title = dto.title?.trim();

  if (!title) {
    res.status(400).json({ success: false, message: 'Title is required' });
    return;
  }

  const note = await notesService.createNote({ title, content: dto.content ?? '' }, req.user!.userId);
  res.status(201).json({ success: true, data: note });
};

export const getNote = (req: AuthenticatedRequest, res: Response): void => {
  res.json({ success: true, data: req.note });
};

export const updateNote = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const updated = await notesService.updateNote(req.note!, req.body as UpdateNoteDto);
  res.json({ success: true, data: updated });
};

export const deleteNote = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  await notesService.deleteNote(req.note!);
  res.json({ success: true });
};

export const setFavourite = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { favourite } = req.body as { favourite?: unknown };

  if (typeof favourite !== 'boolean') {
    res.status(400).json({ success: false, message: 'Field "favourite" must be a boolean' });
    return;
  }

  const updated = await notesService.setFavourite(req.note!, favourite);
  res.json({ success: true, data: updated });
};

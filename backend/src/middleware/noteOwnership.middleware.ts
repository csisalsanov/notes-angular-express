import { RequestHandler } from 'express';
import { AuthenticatedRequest } from './auth.middleware';
import { getNoteById } from '../data/notes.store';

export const checkNoteOwnership: RequestHandler = async (req, res, next) => {
  const authReq = req as AuthenticatedRequest;
  const userId = authReq.user!.userId;
  const noteId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  try {
    const note = await getNoteById(noteId);

    if (!note || note.userId !== userId) {
      res.status(404).json({ success: false, message: 'Note not found' });
      return;
    }

    authReq.note = note;
    next();
  } catch (err) {
    next(err);
  }
};

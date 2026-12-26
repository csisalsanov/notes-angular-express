import { Router } from 'express';
import { checkNoteOwnership } from '../middleware/noteOwnership.middleware';
import { asyncHandler } from '../middleware';
import * as notesController from '../controllers/notes.controller';

const router = Router();

router.get('/', asyncHandler(notesController.getNotes));
router.post('/', asyncHandler(notesController.createNote));
router.get('/:id', checkNoteOwnership, notesController.getNote);
router.put('/:id', checkNoteOwnership, asyncHandler(notesController.updateNote));
router.delete('/:id', checkNoteOwnership, asyncHandler(notesController.deleteNote));
router.patch('/:id', checkNoteOwnership, asyncHandler(notesController.setFavourite));

export default router;

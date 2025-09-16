import express from 'express';
import { addNote, getNotes, updateNote, deleteNote, getNoteById } from './note.controller.js';
import verifyToken from '../../middleware/verifyToken.js';

const router = express.Router();


router.use(verifyToken);

// Note routes
router.post('/', addNote);
router.get('/', getNotes);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

export const noteRouter = router; 
const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

// Protect all Notes API routes using JWT authentication.
router.use(authMiddleware);

// Create a new note.
router.post('/', createNote);

// Retrieve all notes belonging to the authenticated user.
router.get('/', getAllNotes);

// Retrieve a specific note by its ID.
router.get('/:id', getNoteById);

// Update an existing note.
router.put('/:id', updateNote);

// Delete a note.
router.delete('/:id', deleteNote);

module.exports = router;
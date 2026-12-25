const express = require('express');

const router = express.Router();

console.log("AUTH MIDDLEWARE FILE LOADE");

// Import middleware
const authMiddleware = require('../middleware/authMiddleware');

// Import controllers
const {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

// Protect all Notes API routes
router.use(authMiddleware);

// Create a new note
router.post('/', createNote);

// Get all notes
router.get('/', getAllNotes);

// Get a note by ID
router.get('/:id', getNoteById);

// Update a note
router.put('/:id', updateNote);

// Delete a note
router.delete('/:id', deleteNote);

module.exports = router;
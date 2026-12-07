const express = require('express');

const router = express.Router();

const { createNote, getAllNotes, getNoteById } = require('../controllers/noteController');

//Route for creating a new note

router.post('/', createNote);

router.get('/', getAllNotes);

router.get('/:id', getNoteById);

module.exports = router;
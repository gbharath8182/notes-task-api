const express = require('express');

const router = express.Router();


const { createNote, getAllNotes, getNoteById, updateNote } = require('../controllers/noteController');

//Route for creating a new note

router.post('/', createNote);

router.get('/', getAllNotes);

router.get('/:id', getNoteById);

router.put('/:id', updateNote);

router.put('/:id', updateNote); 

module.exports = router;
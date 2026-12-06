const express = require('express');

const router = express.Router();

const { createNote } = require('../controllers/noteController');

// Route for creating a new note

router.post('/', createNote);

module.exports = router;
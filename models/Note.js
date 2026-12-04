
const mongoose = require('mongoose');

// 1. Define Schema
const noteSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    dueDate: {
        type: Date,
        required: false
    },

    completed: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

// 2. Create Model
const Note = mongoose.model('Note', noteSchema);

// 3. Export Model
module.exports = Note;
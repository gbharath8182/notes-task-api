const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [3, 'Title must contain at least 3 characters'],
        maxlength: [100, 'Title cannot exceed 100 characters']
    },

    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [3, 'Description must contain at least 3 characters'],
        maxlength: [500, 'Description cannot exceed 500 characters']
    },

    dueDate: {
        type: Date,
        required: false
    },

    completed: {
        type: Boolean,
        default: false
    },

    user: {
        // Associate each note with the user who created it.
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    // Automatically maintain createdAt and updatedAt fields.
    timestamps: true
});

// Create the Note model using the note schema.
const Note = mongoose.model('Note', noteSchema);

module.exports = Note;
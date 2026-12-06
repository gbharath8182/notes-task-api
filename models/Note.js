
const mongoose = require('mongoose');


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


const Note = mongoose.model('Note', noteSchema);


module.exports = Note;
const Note = require('../models/Note');
const createNote = async (req, res) => {
     
    try{
     //Create a Mongoose document created in moongose but not yet saved to the database

    const { title, description, completed } = req.body;

        // Validate data types
        if (typeof title !== 'string' || typeof description !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Title and description must be strings'
            });
        }

        // Validate empty values
        if (title.trim() === '' || description.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Title and description cannot be empty'
            });
        }

        // Validate completed
        if (completed !== undefined && typeof completed !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'Completed must be a boolean'
            });
        }

    const newNote = new Note({
    title,
    description,
    completed
    });

//saves the document to the database and returns a promise that resolves to the saved document. The await keyword is used to wait for the promise to resolve before proceeding with the next line of code. This ensures that the note is saved to the database before any further actions are taken.
const savedNote = await newNote.save();

res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: savedNote
});

}  catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'An error occurred while creating the note'
        });
    }

};

module.exports = { createNote };
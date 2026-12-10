const mongoose = require('mongoose');
const Note = require('../models/Note');

const createNote = async (req, res) => {
     
    try{
    //Create a Mongoose document created in moongose but not yet saved to the database

    const { title, description, completed, dueDate } = req.body;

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

        // Validate dueDate
        if (dueDate !== undefined && dueDate !== null) {
          const date = new Date(dueDate);

        if (isNaN(date.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid due date'
        });
    }
}

    const newNote = new Note({
    title,
    description,
    completed,
    dueDate
    });

//saves the document to the database and returns a promise that resolves to the saved document. The await keyword is used to wait for the promise to resolve before proceeding with the next line of code. This ensures that the note is saved to the database before any further actions are taken.
const savedNote = await newNote.save();

res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: savedNote
});

}  
    catch (error) {

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal Server Error'
        });
    }

};

//GET all notes
const getAllNotes = async (req, res) => {
    try {

        // 1. Retrieve all notes
        const notes = await Note.find();

        // 2. Send successful response
        res.status(200).json({
             success: true,
             message: 'Notes retrieved successfully',
             data: notes
        })

    } catch (error) {

        // 3. Handle errors
        res.status(500).json({
            success: false,
            message: error.message || 'An error occurred while retrieving notes'
        });
    }
};

//Get a note by ID
const getNoteById = async (req, res) => {
   try {
   
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

    const note = await Note.findById(id);

    if (!note) {
       return res.status(404).json({
            success: false,
            message: 'Note not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Note retrieved successfully',
        data: note
    });

} catch (error) {
    res.status(500).json({
        success: false,
        message: error.message || 'An error occurred while retrieving the note'
    });
  }

}


//update a note by ID
const updateNote = async (req,res) => {
    try{

        console.log("UPDATE NOTE CONTROLLER EXECUTED");
        
        // 1. Get note ID from URL
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
            success: false,
            message: 'Invalid note ID'
          });
     }
        
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
            success: false,
            message: 'Please provide at least one field to update'
            });
        }

        
        // 2. Get updated data from request body
        const { title, description, completed } = req.body;

        if (title !== undefined) {

    if (typeof title !== 'string') {
        return res.status(400).json({
            success: false,
            message: 'Title must be a string'
        });
    }

    if (title.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Title cannot be empty'
        });
    }
}
    if (description !== undefined) {
    if (typeof description !== 'string') {
        return res.status(400).json({
            success: false,
            message: 'Description must be a string'
        });
    }
}

if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Completed must be a boolean'
        });
    }
}
        
        // 3. Find and update the note
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            {
                title,
                description,
                completed
            },
            {
                new : true,
                runValidators: true
            }
        );

         // 4. Check whether note exists
        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

         // 5. Send response
         res.status(200).json({
            success : true,
            message : 'Note updated successfully',
            data : updatedNote
         });
    }

    catch (error) {

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    return res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
}
}

//delete a note by ID
const deleteNote = async (req,res) => {
    try {
       const { id } = req.params;

       if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
        success: false,
        message: 'Invalid note ID'
       });
    }

       const deletedNote = await Note.findByIdAndDelete(id);

       if (!deletedNote) {
           res.status(404).json ({
                success : false,
                message : 'Note not found'
           });
       }
      
       res.status(200).json({
            success : true,
            message : 'Note deleted successfully',
            data : deletedNote
       });
    }
     catch (error) {
        res.status(500).json({
            success : false,
            message : error.message || 'An error occurred while deleting the note'
        });
    }
}
module.exports = { createNote, getAllNotes, getNoteById, updateNote, deleteNote };
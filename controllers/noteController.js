const mongoose = require('mongoose');
const Note = require('../models/Note');
const buildNoteFilter = require("../utils/noteFilters");

const allowedFields = [
    'title',
    'description',
    'dueDate',
    'completed'
];

const createNote = async (req, res) => {

     
    try{
    //Create a Mongoose document created in moongose but not yet saved to the database
    const body = req.body || {};
    const { title, description, completed, dueDate } = body;

    const unknownFields = Object.keys(body).filter(
    field => !allowedFields.includes(field)
);

if (unknownFields.length > 0) {
    return res.status(400).json({
        success: false,
        message: 'Unknown fields provided',
        fields: unknownFields
    });
}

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


const getAllNotes = async (req, res) => {
    try {

        // 1. Build filter from query parameters
        const filter = buildNoteFilter(req.query);

        // 2. Sorting
        const sortBy = req.query.sortBy || 'createdAt';

        const allowedSortFields = ['title', 'createdAt', 'updatedAt'];

        if (!allowedSortFields.includes(sortBy)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid sort field'
            });
        }

        const orderValue = req.query.order || 'desc';

        if (!['asc', 'desc'].includes(orderValue)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid sorting order. Use asc or desc'
            });
        }

        const order = orderValue === 'asc' ? 1 : -1;

        const sortOption = {
            [sortBy]: order
        };

        // 3. Pagination
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid pagination parameters. Page must be >= 1 and limit must be between 1 and 100'
            });
        }

        // 4. Calculate skip
        const skip = (page - 1) * limit;

        // 5. Get total matching notes
        const totalNotes = await Note.countDocuments(filter);

        // 6. Retrieve filtered, sorted and paginated notes
        const notes = await Note.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        // 7. Calculate total pages
        const totalPages = Math.ceil(totalNotes / limit);

        // 8. Send response
        return res.status(200).json({
            success: true,
            message: notes.length > 0
                ? 'Notes retrieved successfully'
                : 'No notes found',
            pagination: {
                totalNotes,
                totalPages,
                currentPage: page,
                limit,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            },
            count: notes.length,
            data: notes
        });

    } catch (error) {

        console.error('Get all notes error:', error);

        if (
            error.message.startsWith('Invalid completed value') ||
            error.message === 'Title filter cannot be empty'
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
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

    return res.status(200).json({
        success: true,
        message: 'Note retrieved successfully',
        data: note
    });

} catch (error) {
    console.error('Get note by ID error:', error);

    return res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
}

}


//update a note by ID
const updateNote = async (req,res) => {
    
    
    try{

        const body = req.body || {};

        const unknownFields = Object.keys(body).filter(
    field => !allowedFields.includes(field)
);

if (unknownFields.length > 0) {
    return res.status(400).json({
        success: false,
        message: 'Unknown fields provided',
        fields: unknownFields
    });
}
        
        // 1. Get note ID from URL
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
            success: false,
            message: 'Invalid note ID'
          });
     }
        
        if (Object.keys(body).length === 0) {
            return res.status(400).json({
            success: false,
            message: 'Please provide at least one field to update'
            });
        }

        
        // 2. Get updated data from request body
        const { title, description, completed, dueDate } = body;

        if (dueDate !== undefined && dueDate !== null) {
    const date = new Date(dueDate);

    if (isNaN(date.getTime())) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid due date'
        });
    }
}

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

    if (description.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Description cannot be empty'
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
                completed,
                dueDate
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
        return res.status(200).json({
            success : true,
            message : 'Note updated successfully',
            data : updatedNote
         });
    }

    catch (error) {

    console.error('Update note error:', error);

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
           return res.status(404).json ({
                success : false,
                message : 'Note not found'
           });
       }
      
       return res.status(200).json({
            success : true,
            message : 'Note deleted successfully',
            data : deletedNote
       });
    }
     catch (error) {
    console.error('Delete note error:', error);

    return res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
}
};
module.exports = { createNote, getAllNotes, getNoteById, updateNote, deleteNote };

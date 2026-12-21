const mongoose = require('mongoose');
const Note = require('../models/Note');
const buildNoteFilter = require('../utils/noteFilters');

const allowedFields = [
    'title',
    'description',
    'dueDate',
    'completed'
];


// CREATE NOTE


const createNote = async (req, res) => {
    try {
        const body = req.body || {};

        const { title, description, completed, dueDate } = body;

        // Check for unknown fields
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

        // Validate title and description
        if (typeof title !== 'string' || typeof description !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Title and description must be strings'
            });
        }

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

        // Create note with authenticated user's ID
        const newNote = new Note({
            title,
            description,
            completed,
            dueDate,
            user: req.user.id
        });

        const savedNote = await newNote.save();

        return res.status(201).json({
            success: true,
            message: 'Note created successfully',
            data: savedNote
        });

    } catch (error) {
        console.error('Create note error:', error);

        if (error.name === 'ValidationError') {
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


// GET ALL NOTES


const getAllNotes = async (req, res) => {
    try {

        // Build filter from query parameters
        const queryFilter = buildNoteFilter(req.query);

        // Restrict results to authenticated user
        const filter = {
            ...queryFilter,
            user: req.user.id
        };

        // Sorting
        const sortBy = req.query.sortBy || 'createdAt';

        const allowedSortFields = [
            'title',
            'createdAt',
            'updatedAt'
        ];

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

        // Pagination
        const page = req.query.page === undefined
            ? 1
            : Number(req.query.page);

        const limit = req.query.limit === undefined
            ? 10
            : Number(req.query.limit);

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

        // Calculate skip
        const skip = (page - 1) * limit;

        // Count only this user's matching notes
        const totalNotes = await Note.countDocuments(filter);

        // Retrieve filtered, sorted and paginated notes
        const notes = await Note.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        // Calculate total pages
        const totalPages = Math.ceil(totalNotes / limit);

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
            error.message?.startsWith('Invalid completed value') ||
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


// GET NOTE BY ID
const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate note ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        // Find note belonging to authenticated user
        const note = await Note.findOne({
            _id: id,
            user: req.user.id
        });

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
};



// UPDATE NOTE

const updateNote = async (req, res) => {
    try {
        const body = req.body || {};

        const { id } = req.params;

        // Check for unknown fields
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

        // Validate note ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        // Check empty request body
        if (Object.keys(body).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least one field to update'
            });
        }

        const { title, description, completed, dueDate } = body;

        // Validate title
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

        // Validate description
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

        // Build update object using only provided fields
        const updateData = {};

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updateData[field] = body[field];
            }
        }

        // Update only if the note belongs to authenticated user
        const updatedNote = await Note.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Note updated successfully',
            data: updatedNote
        });

    } catch (error) {
        console.error('Update note error:', error);

        if (error.name === 'ValidationError') {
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


// DELETE NOTE

const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate note ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid note ID'
            });
        }

        // Delete only if the note belongs to authenticated user
        const deletedNote = await Note.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Note deleted successfully',
            data: deletedNote
        });

    } catch (error) {
        console.error('Delete note error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};


module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 30
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },

        password: {
            type: String,
            required: true,
            minlength: 8
        }
    },
    {
        // Automatically maintain createdAt and updatedAt fields.
        timestamps: true
    }
);

// Create the User model using the user schema.
const User = mongoose.model('User', userSchema);

module.exports = User;
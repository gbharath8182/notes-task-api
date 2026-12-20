const User = require('../models/User');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');


// Register User
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Please provide username, email and password'
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Check whether user already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = await User.create({
            username,
            email: normalizedEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'User registered successfully',
            userId: user._id
        });

    } catch (error) {

        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        console.error('Registration error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Reject unexpected fields
        const allowedFields = ['email', 'password'];

        const extraFields = Object.keys(req.body).filter(
       field => !allowedFields.includes(field)
        );

        if (extraFields.length > 0) {
            return res.status(400).json({
                message: 'Unexpected fields are not allowed',
                fields: extraFields
         });
        }

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Please provide email and password'
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Find user by email
        const user = await User.findOne({
            email: normalizedEmail
        });

        // Check whether user exists
        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = generateToken(user._id);

        // Send response
        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {

        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


// Export controllers
module.exports = {
    registerUser,
    loginUser
};
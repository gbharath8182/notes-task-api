const User = require('../models/User');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');

// Register a new user.
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body || {};

        // Validate required fields and their data types.
        if (
            typeof username !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Please provide valid username, email and password'
            });
        }

        // Validate the original password before hashing.
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters'
            });
        }

        // Normalize email.
        const normalizedEmail = email.trim().toLowerCase();

        // Check whether the user already exists.
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        // Hash the password before storing it.
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user.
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

        // Handle duplicate email errors.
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


// Authenticate an existing user.
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        // Reject unexpected fields.
        const allowedFields = ['email', 'password'];

        const extraFields = Object.keys(req.body || {}).filter(
            field => !allowedFields.includes(field)
        );

        if (extraFields.length > 0) {
            return res.status(400).json({
                message: 'Unexpected fields are not allowed',
                fields: extraFields
            });
        }

        // Validate required fields and their data types.
        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Please provide valid email and password'
            });
        }

        // Normalize email.
        const normalizedEmail = email.trim().toLowerCase();

        // Find the user by email.
        const user = await User.findOne({
            email: normalizedEmail
        });

        // Check whether the user exists.
        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Compare the entered password with the stored hash.
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Generate a JWT token.
        const token = generateToken(user);

        // Return the token and safe user information.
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


// Export authentication controllers.
module.exports = {
    registerUser,
    loginUser
};
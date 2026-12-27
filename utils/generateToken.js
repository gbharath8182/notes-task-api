const jwt = require('jsonwebtoken');

// Generate a JWT for the authenticated user.
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
};

module.exports = generateToken;
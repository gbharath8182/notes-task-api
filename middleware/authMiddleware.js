const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        // Extract the authorization header from the request.
        const authHeader = req.headers.authorization;

        // Ensure the request contains a Bearer token.
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access denied. No token provided.'
            });
        }

        // Extract the JWT from the authorization header.
        const token = authHeader.split(' ')[1];

        // Check whether the JWT secret is configured.
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing');

            return res.status(500).json({
                message: 'Internal server error'
            });
        }

        // Verify the token using the configured JWT secret.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach authenticated user information to the request.
        req.user = decoded;

        // Pass control to the next middleware or controller.
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

module.exports = authMiddleware;
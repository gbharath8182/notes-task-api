console.log("AUTH MIDDLEWARE FILE LOADED");

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

     console.log('AUTH MIDDLEWARE EXECUTED');

    try {
        // 1. Get token from request headers
        const authHeader = req.headers.authorization;

        // 2. Check whether token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access denied. No token provided.'
            });
        }

        // 3. Extract token
        const token = authHeader.split(' ')[1];

        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing');

            return res.status(500).json({
                message: 'Internal server error'
    });
}

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log('Decoded JWT:', decoded);

        // 5. Attach decoded user information to request
        req.user = decoded;


        console.log('Authenticated user:', req.user);

        // 6. Move to the next middleware or controller
        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Invalid or expired token'
        });

    }
};

module.exports = authMiddleware;
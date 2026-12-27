const errorMiddleware = (err, req, res, next) => {

    // Log the error stack for debugging.
    console.error(err.stack);

    let statusCode = err.statusCode || 500;

    // Return 400 for Mongoose schema validation errors.
    if (err.name === 'ValidationError') {
        statusCode = 400;
    }

    // Send a consistent JSON error response.
    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal server error'
    });
};

module.exports = errorMiddleware;
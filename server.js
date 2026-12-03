const express = require('express');
require('dotenv').config();

const connectDB = require('./config/database');

const app = express();

// Middleware
app.use(express.json());

// Health check API
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running successfully'
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
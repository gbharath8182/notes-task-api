require('dotenv').config();

const express = require('express');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const connectDB = require('./config/database');

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Register API routes.
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Health check endpoint to verify server availability.
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Notes Task API is running successfully',
        timestamp: new Date()
    });
});

// Handle requests to undefined routes.
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Centralized error handler for API errors.
app.use(errorMiddleware);

// Connect to MongoDB before starting the server.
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
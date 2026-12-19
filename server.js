require('dotenv').config();

const express = require('express');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');

const connectDB = require('./config/database');

const app = express();

// Middleware
app.use(express.json());

// Notes API routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Health check API
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Notes Task API is running successfully',
        timestamp: new Date()
    });
});

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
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
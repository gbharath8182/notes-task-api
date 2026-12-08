const express = require('express');
const noteRoutes = require('./routes/noteRoutes');

require('dotenv').config();

const connectDB = require('./config/database');

const app = express();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("URL:", req.originalUrl);
    next();
});

// Notes API routes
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
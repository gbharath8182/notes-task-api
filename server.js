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
        message: 'Notes Task API is running successfully',
        timestamp: new Date()
    });
});

app.post('/notes',(req,res)=>{
    
    const data= req.body;

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
        success: false,
        message: 'Request body must be a valid JSON object'
    });
}

    if (!data.title || !data.title.trim()){
        return res.status(400).json({
            success: false,
            message: 'Title is required'
        })
    }

    if (!data.description || !data.description.trim()){
        return res.status(400).json({
            success: false,
            message: 'Description is required'
        })
    }

    if (data.completed !== undefined && typeof data.completed !== 'boolean') {
        return res.status(400).json({
            success: false, 
            message: 'Completed must be a boolean value'
        })
}           

    console.log("POST API EXECUTED");
  
    res.status(201).json({
        success: true,
        message: 'Input validated successfully',
        receivedData: data
        
    })
    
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
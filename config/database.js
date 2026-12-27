const mongoose = require('mongoose');

if (process.platform === 'win32' && process.env.NODE_ENV !== 'production') {
    require('dns').setServers(['8.8.8.8', '1.1.1.1']);
}

const connectDB = async () => {
    try {
        console.log('Attempting MongoDB connection...');

        // Establish connection with MongoDB using the URI from environment variables.
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000
        });

        console.log('MongoDB connected successfully');

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        throw error;
    }
};

module.exports = connectDB;
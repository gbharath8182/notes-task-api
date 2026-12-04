require('dotenv').config();

const mongoose = require('mongoose');
const Note = require('./models/Note');

const testModel = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const note = new Note({
            title: 'Learn Mongoose',
            description: 'Understand Schema and Model'
        });

        console.log('Generated ID:', note._id);
        console.log('Completed:', note.completed);

        await note.validate();

        console.log('Model validation successful!');

        await note.save();

        console.log('Note saved successfully!');
        console.log(note);

        // Remove the temporary test document
        await Note.deleteOne({ _id: note._id });

        console.log('Test document deleted');

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

testModel();
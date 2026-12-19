const express = require('express');

const router = express.Router();

const authController = require('../controllers/authController');

console.log('Controller object:', authController);
console.log('Controller path:', require.resolve('../controllers/authController'));

// Route for user registration
router.post('/register', authController.registerUser);

// Route for user login
router.post('/login', authController.loginUser);

module.exports = router;
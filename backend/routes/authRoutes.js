const express = require('express');
const router = express.Router();
// Destructuring the functions from the controller
const { registerUser, loginUser } = require('../controllers/authController');

// Define the routes
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
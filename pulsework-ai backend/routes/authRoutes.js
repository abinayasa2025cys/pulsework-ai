const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Registration route
router.post('/register', registerUser);

// Login route
router.post('/login', loginUser);

router.get('/profile', protect, getProfile);

router.put('/profile', protect, updateProfile);

module.exports = router;
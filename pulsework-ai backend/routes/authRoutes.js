const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    uploadProfileImage,
    deleteProfileImage,
    logoutUser
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Handle Multer upload errors
const handleProfileUpload = (req, res, next) => {
    upload.single('profileImage')(req, res, (error) => {

        if (error) {
            if (error.code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({
                    success: false,
                    message: 'Image size must not exceed 2 MB'
                });
            }

            if (error.code === 'INVALID_FILE_TYPE') {
                return res.status(400).json({
                    success: false,
                    message: 'Only JPG, JPEG, PNG and WEBP images are allowed'
                });
            }

            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next();
    });
};

// Authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Profile routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);

// Profile image upload and delete
router.post(
    '/profile/upload',
    protect,
    handleProfileUpload,
    uploadProfileImage
);

router.delete(
    '/profile/delete-image',
    protect,
    deleteProfileImage
);

module.exports = router;
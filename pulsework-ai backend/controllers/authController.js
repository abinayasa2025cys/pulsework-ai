const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cloudinary = require('../config/cloudinary');
const { Readable } = require('stream');

// ===============================
// USER REGISTRATION
// ===============================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Hash password using bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// USER LOGIN + JWT COOKIE
// ===============================
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        // Store JWT in HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        // Send login response without exposing token
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// GET LOGGED-IN USER PROFILE
// ===============================
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// UPDATE USER PROFILE
// ===============================
const updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        if (email && email !== user.email) {
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already in use'
                });
            }

            user.email = email;
        }

        if (name) {
            user.name = name;
        }

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ===============================
// UPLOAD PROFILE IMAGE TO CLOUDINARY
// ===============================
const uploadProfileImage = async (req, res) => {
    let uploadedImage;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an image to upload'
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Upload image buffer to Cloudinary
        uploadedImage = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: 'pulsework_profiles',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) {
                        return reject(error);
                    }

                    resolve(result);
                }
            );

            Readable.from(req.file.buffer).pipe(uploadStream);
        });

        const previousPublicId = user.profileImage?.public_id;

        // Save new image details in MongoDB
        user.profileImage = {
            secure_url: uploadedImage.secure_url,
            public_id: uploadedImage.public_id
        };

        try {
            await user.save();
        } catch (databaseError) {

            // Delete newly uploaded image if database save fails
            await cloudinary.uploader.destroy(
                uploadedImage.public_id
            ).catch((cleanupError) => {
                console.error(
                    'Cloudinary cleanup failed:',
                    cleanupError.message
                );
            });

            throw databaseError;
        }

        // Delete previous image after successful update
        if (previousPublicId) {
            try {
                await cloudinary.uploader.destroy(previousPublicId);
            } catch (deleteError) {
                console.error(
                    'Previous image deletion failed:',
                    deleteError.message
                );
            }
        }

        res.status(200).json({
            success: true,
            message: 'Profile image uploaded successfully',
            profileImage: user.profileImage
        });

    } catch (error) {
        console.error('Profile image upload error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Profile image upload failed',
            error: error.message
        });
    }
};


// ===============================
// DELETE PROFILE IMAGE
// ===============================
const deleteProfileImage = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const publicId = user.profileImage?.public_id;

        if (!publicId) {
            return res.status(404).json({
                success: false,
                message: 'No profile image found'
            });
        }

        // Delete image from Cloudinary
        const result = await cloudinary.uploader.destroy(publicId);

        if (
            result.result !== 'ok' &&
            result.result !== 'not found'
        ) {
            return res.status(502).json({
                success: false,
                message: 'Could not delete image from Cloudinary'
            });
        }

        // Clear image details in MongoDB
        user.profileImage = {
            secure_url: '',
            public_id: ''
        };

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Profile image deleted successfully'
        });

    } catch (error) {
        console.error('Profile image deletion error:', error.message);

        res.status(500).json({
            success: false,
            message: 'Profile image deletion failed',
            error: error.message
        });
    }
};
// User Logout
const logoutUser = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    });
};


module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    uploadProfileImage,
    deleteProfileImage,
    logoutUser
};
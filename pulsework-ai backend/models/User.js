const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        default: 'user'
    },

    // Cloudinary Profile Image Details
    profileImage: {
        secure_url: {
            type: String,
            default: ''
        },

        public_id: {
            type: String,
            default: ''
        }
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
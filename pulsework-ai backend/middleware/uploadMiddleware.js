const multer = require('multer');
const path = require('path');

// Allowed file types and their MIME types
const allowedTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp'
};

// Configure Multer
const upload = multer({

    // Store uploaded files in memory
    storage: multer.memoryStorage(),

    // Maximum file size: 2 MB
    limits: {
        fileSize: 2 * 1024 * 1024
    },

    // Validate file type
    fileFilter: (req, file, cb) => {

        const extension = path.extname(file.originalname).toLowerCase();
        const mimeType = file.mimetype.toLowerCase();

        if (
            allowedTypes[extension] &&
            allowedTypes[extension] === mimeType
        ) {
            cb(null, true);
        } else {
            const error = new Error(
                'Only JPG, JPEG, PNG and WEBP images are allowed'
            );

            error.code = 'INVALID_FILE_TYPE';

            cb(error, false);
        }
    }
});

module.exports = upload;
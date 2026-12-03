const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(
            "mongodb+srv://abinayasa2025cys_db_user:61sG93xlvZHiGmUV@cluster0.4g4klxr.mongodb.net"
        );
        console.log(`MongoDB Connected: ${conn.connection.db.databaseName}`);
    } catch (error) {
        console.error(`Error:`,error);
        throw error;
    }
};

module.exports = connectDB;
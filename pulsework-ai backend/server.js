const cookieParser = require('cookie-parser');
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const corsConfig = require('./config/corsConfig');
const helmetConfig = require('./config/helmetConfig');
const connectDB = require('./config/dbConfig');

const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const taskRoutes = require('./routes/taskRoutes');
const testRoutes = require('./routes/testRoutes');

const { protect } = require('./middleware/authMiddleware');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors(corsConfig));
app.use(helmetConfig);
app.use(express.json());
app.use(cookieParser());

// Welcome route
app.get('/', (req, res) => {
    res.send('Welcome to PULSEWORK_AI Backend!');
});

// Public API routes
app.use('/api/test', testRoutes);
app.use('/api/auth', authRoutes);

// Protected API routes
app.use('/api/employees', protect, employeeRoutes);
app.use('/api/tasks', protect, taskRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);

    // Connect to MongoDB
    connectDB().catch((error) => {
        console.error('MongoDB connection failed:', error.message);
    });
});
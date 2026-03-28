// Load environment variables from .env file
require('dotenv').config({ path: './.env' });

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

// Initialize the Express application
const app = express();

// Middleware to parse incoming JSON data
app.use(express.json());

// Middleware to enable Cross-Origin Resource Sharing
app.use(cors());

// Connect to MongoDB
connectDB();

// Setup routes
// All routes defined in taskRoutes will be prefixed with '/api/tasks'
app.use('/api/tasks', taskRoutes);

// Define the port to run the server on
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

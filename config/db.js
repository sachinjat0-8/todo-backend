const mongoose = require('mongoose');

// Function to connect to MongoDB
// It uses async/await because connecting to the database takes time (asynchronous operation)
const connectDB = async () => {
  try {
    // Attempt to connect using the URI from the environment variables
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If there is an error (e.g., wrong password, no internet), log it and exit
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure code
  }
};

module.exports = connectDB;

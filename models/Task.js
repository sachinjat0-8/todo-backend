const mongoose = require('mongoose');

// Define the schema for a Task
// A schema dictates the structure of the documents in our MongoDB collection
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'], // Validation: must not be empty
    trim: true, // Automatically removes leading/trailing spaces
  },
  description: {
    type: String,
    trim: true,
  },
  completed: {
    type: Boolean,
    default: false, // Default value is false when a new task is created
  },
  createdAt: {
    type: Date,
    default: Date.now, // Default to the current date and time
  }
});

// Create the model from the schema and export it
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;

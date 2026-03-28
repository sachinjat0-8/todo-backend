const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  markTaskComplete
} = require('../controllers/taskController');

// Route for creating a task and getting all tasks
router.route('/')
  .post(createTask)
  .get(getTasks);

// Route for updating and deleting a specific task by ID
router.route('/:id')
  .put(updateTask)
  .delete(deleteTask);

// Route specifically for marking a task as complete
router.route('/:id/complete')
  .patch(markTaskComplete);

module.exports = router;

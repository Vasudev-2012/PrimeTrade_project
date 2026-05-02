const express = require('express');
const router = express.Router();
const { getTasks, createTask, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

// Sabhi routes ko protect karne ke liye
router.route('/')
  .get(protect, getTasks)
  .post(protect, createTask);

router.route('/:id')
  .delete(protect, deleteTask);

module.exports = router;
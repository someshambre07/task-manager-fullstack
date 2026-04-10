const store = require('../store/tasks');

const getAllTasks = (req, res) => {
  const { status } = req.query;
  let tasks = store.getAll();

  if (status === 'completed') {
    tasks = tasks.filter(t => t.completed === true);
  } else if (status === 'incomplete') {
    tasks = tasks.filter(t => t.completed === false);
  }

  res.json({ tasks, count: tasks.length });
};

const createTask = (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string.' });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ error: 'Title must not exceed 200 characters.' });
  }

  const task = store.create(title);
  res.status(201).json({ task });
};

const updateTask = (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  if (completed === undefined && title === undefined) {
    return res.status(400).json({ error: 'At least one field (completed or title) must be provided.' });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be a boolean.' });
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'title must be a non-empty string.' });
    }
    if (title.trim().length > 200) {
      return res.status(400).json({ error: 'Title must not exceed 200 characters.' });
    }
  }

  const updates = {};
  if (completed !== undefined) updates.completed = completed;
  if (title !== undefined) updates.title = title.trim();

  const task = store.update(id, updates);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  res.json({ task });
};

const deleteTask = (req, res) => {
  const { id } = req.params;
  const deleted = store.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  res.json({ message: 'Task deleted successfully.', id });
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };

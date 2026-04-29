const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Add task
app.post('/tasks', (req, res) => {
  const task = req.body;
  tasks.push(task);
  res.json({ message: 'Task added', task });
});

// Delete all tasks
app.delete('/tasks', (req, res) => {
  tasks = [];
  res.json({ message: 'All tasks cleared' });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5500');
});
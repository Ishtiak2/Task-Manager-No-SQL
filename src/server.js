const express = require('express');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/tasks', taskRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Task Manager API is running',
    version: '1.0.0',
    endpoints: {
      'GET    /api/tasks':             'List all tasks (supports ?status=&sort=&search=)',
      'POST   /api/tasks':             'Create a new task',
      'GET    /api/tasks/:id':         'Get a single task by ID',
      'PUT    /api/tasks/:id':         'Update a task (full update)',
      'PATCH  /api/tasks/:id':         'Patch a task (partial update)',
      'DELETE /api/tasks/:id':         'Delete a task',
      'PATCH  /api/tasks/:id/status':  'Change task status',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`✅  Task Manager API running at http://localhost:${PORT}`);
});

module.exports = app;

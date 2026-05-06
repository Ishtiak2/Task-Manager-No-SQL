const express = require('express');
const router = express.Router();
const { TaskStore, VALID_STATUSES } = require('../store');
const { validateCreate, validateUpdate, validateStatus } = require('../middleware/validate');


router.get('/', (req, res) => {
  let result = TaskStore.getAll();

  const { status, search, sort, order } = req.query;
  if (status) {
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status filter. Use one of: ${VALID_STATUSES.join(', ')}.`,
      });
    }
    result = result.filter((t) => t.status === status);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
    );
  }

  const sortField = ['createdAt', 'updatedAt', 'title', 'status'].includes(sort)
    ? sort
    : 'createdAt';
  const sortOrder = order === 'desc' ? -1 : 1;

  result.sort((a, b) => {
    if (a[sortField] < b[sortField]) return -1 * sortOrder;
    if (a[sortField] > b[sortField]) return 1 * sortOrder;
    return 0;
  });

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

router.get('/:id', (req, res) => {
  const task = TaskStore.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found.' });
  }
  res.json({ success: true, data: task });
});

router.post('/', validateCreate, (req, res) => {
  const { title, description, status } = req.body;
  const task = TaskStore.create({ title, description, status });
  res.status(201).json({ success: true, message: 'Task created.', data: task });
});


router.put('/:id', validateUpdate, (req, res) => {
  const task = TaskStore.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found.' });
  }

  const { title, description, status } = req.body;
  const updated = TaskStore.update(req.params.id, {
    title:       title       !== undefined ? title.trim()       : task.title,
    description: description !== undefined ? (description ? description.trim() : null) : task.description,
    status:      status      !== undefined ? status             : task.status,
  });

  res.json({ success: true, message: 'Task updated.', data: updated });
});

router.patch('/:id', validateUpdate, (req, res) => {
  const task = TaskStore.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found.' });
  }

  const fields = {};
  if (req.body.title       !== undefined) fields.title       = req.body.title.trim();
  if (req.body.description !== undefined) fields.description = req.body.description ? req.body.description.trim() : null;
  if (req.body.status      !== undefined) fields.status      = req.body.status;

  const updated = TaskStore.update(req.params.id, fields);
  res.json({ success: true, message: 'Task patched.', data: updated });
});

router.patch('/:id/status', validateStatus, (req, res) => {
  const task = TaskStore.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found.' });
  }

  const updated = TaskStore.update(req.params.id, { status: req.body.status });
  res.json({ success: true, message: 'Task status updated.', data: updated });
});

router.delete('/:id', (req, res) => {
  const deleted = TaskStore.delete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Task not found.' });
  }
  res.json({ success: true, message: 'Task deleted.', data: deleted });
});

module.exports = router;

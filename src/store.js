const { v4: uuidv4 } = require('uuid');

const VALID_STATUSES = ['To Do', 'In Progress', 'Completed'];

let tasks = [
  {
    id: uuidv4(),
    title: 'Set up project structure',
    description: 'Initialise Node.js project with Express and folder layout.',
    status: 'Completed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Implement CRUD routes',
    description: 'Create, Read, Update and Delete routes for tasks.',
    status: 'In Progress',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Write README documentation',
    description: null,
    status: 'To Do',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const TaskStore = {
  getAll() {
    return [...tasks];
  },

  getById(id) {
    return tasks.find((t) => t.id === id) || null;
  },

  create({ title, description = null, status = 'To Do' }) {
    const task = {
      id: uuidv4(),
      title: title.trim(),
      description: description ? description.trim() : null,
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
  },

  update(id, fields) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    tasks[idx] = {
      ...tasks[idx],
      ...fields,
      id,                              // protect id
      updatedAt: new Date().toISOString(),
    };
    return tasks[idx];
  },

  delete(id) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    const [deleted] = tasks.splice(idx, 1);
    return deleted;
  },
};

module.exports = { TaskStore, VALID_STATUSES };

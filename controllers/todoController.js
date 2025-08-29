const Todo = require("../models/Todo");

// Create new
const createTodo = async (req, res) => {
  try {
    if (!req.session.todos) {
      req.session.todos = [];
    }
    const todo = {
      id: Date.now().toString(),
      title: req.body.title,
      completed: req.body.completed || false,
    };
    req.session.todos.push(todo);
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET All
const getTodos = (req, res) => {
  if (!req.session.todos) req.session.todos = [];
  res.json(req.session.todos);
};

// GET One
const getTodo = (req, res) => {
  const todo = (req.session.todos || []).find((t) => t.id === req.params.id);
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
};

// Update
const updateTodo = (req, res) => {
  let todos = req.session.todos || [];
  const idx = todos.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Todo not found" });

  todos[idx] = { ...todos[idx], ...req.body };
  req.session.todos = todos;
  res.json(todos[idx]);
};

// Delete
const deleteTodo = (req, res) => {
  let todos = req.session.todos || [];
  const idx = todos.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Todo not found" });

  const deleted = todos.splice(idx, 1);
  req.session.todos = todos;
  res.json({ message: "Todo deleted", deleted });
};

module.exports = { createTodo, getTodos, getTodo, updateTodo, deleteTodo };

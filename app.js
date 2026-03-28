require("dotenv").config();
const express = require("express");
const app = express();

// Body Parsing Middleware
app.use(express.json());

// In-memory storage (Standardized with numeric IDs)
let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build Todo API', completed: false },
];

// =====================
// CREATE (POST)
// =====================
app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ message: "Task is required" });
  }

  const newTodo = {
    // Generates a new ID based on the last item, or starts at 1
    id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
    task,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo); 
});

// =====================
// READ ALL (GET)
// =====================
app.get("/todos", (req, res) => {
  res.status(200).json(todos); 
});

// =====================
// READ ONE (GET by ID)
// =====================
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.json(todo);
});

// =====================
// UPDATE (PATCH)
// =====================
app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    
    // Object.assign merges the updates from req.body into the existing todo
    Object.assign(todo, req.body); 
    res.status(200).json(todo);
});

// =====================
// DELETE (DELETE)
// =====================
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  
  // Non-destructive removal using filter
  todos = todos.filter(t => t.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(204).send(); // Standard status for successful deletion with no body
});

// =====================
// BONUS: ACTIVE TODOS
// =====================
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.json(activeTodos);
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});

// =====================
// SERVER START
// =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
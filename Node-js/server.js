const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let todos = [];

// Healthcheck point
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// ✅ READ all todos
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// ✅ CREATE a new todo
app.post("/api/todos", (req, res) => {
  const todo = { id: Date.now(), text: req.body.text, completed: false };
  todos.push(todo);
  res.json(todo);
});

// ✅ UPDATE a todo
app.put("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const { text, completed } = req.body;

  todos = todos.map((todo) =>
    todo.id == id ? { ...todo, text: text ?? todo.text, completed: completed ?? todo.completed } : todo
  );

  res.json(todos.find((t) => t.id == id));
});

// ✅ DELETE a todo
app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  todos = todos.filter((todo) => todo.id != id);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));

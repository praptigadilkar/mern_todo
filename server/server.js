const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 5000;
const DB_FILE = path.join(__dirname, "db.json");

app.use(cors());
app.use(bodyParser.json());

// Read tasks
app.get("/api/todos", (req, res) => {
  const todos = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  res.json(todos);
});

// Add task
app.post("/api/todos", (req, res) => {
  const todos = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  const newTodo = { id: Date.now(), text: req.body.text };
  todos.push(newTodo);
  fs.writeFileSync(DB_FILE, JSON.stringify(todos, null, 2));
  res.json(newTodo);
});

// Delete task
app.delete("/api/todos/:id", (req, res) => {
  let todos = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  todos = todos.filter((todo) => todo.id != req.params.id);
  fs.writeFileSync(DB_FILE, JSON.stringify(todos, null, 2));
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

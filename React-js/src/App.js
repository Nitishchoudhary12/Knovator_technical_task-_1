import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoTable from "./components/TodoTable";

function App() {
  const [todos, setTodos] = useState([]);

  // Fetch all the existing todos
  useEffect(() => {
    fetch("http://localhost:5000/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // Add new todo
  const addTodo = (task) => {
    fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: task }),
    })
      .then((res) => res.json())
      .then((newTodo) => setTodos([...todos, newTodo]));
  };

  const toggleTodo = (id, completed) => {
    fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
      });
  };

  // Update todo element
  const updateTodo = (id, newText) => {
    if (!newText) return;
    fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
      });
  };

  // Delete to do element
  const deleteTodo = (id) => {
    fetch(`http://localhost:5000/api/todos/${id}`, { method: "DELETE" }).then(() => {
      setTodos(todos.filter((t) => t.id !== id));
    });
  };

  return (
    <div style={{ margin: "30px auto", width: "700px", textAlign: "center" }}>
      <h1>Todo App (React + Node.js)</h1>
      <TodoForm onAdd={addTodo} />
      <TodoTable
        todos={todos}
        onToggle={toggleTodo}
        onUpdate={updateTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;

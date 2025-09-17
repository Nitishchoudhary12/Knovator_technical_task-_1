import React from "react";

function TodoTable({ todos, onToggle, onUpdate, onDelete }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        border: "1px solid #ccc",
      }}
    >
      <thead>
        <tr style={{ background: "#f4f4f4" }}>
          <th style={{ border: "1px solid #ccc", padding: "10px" }}>Task</th>
          <th style={{ border: "1px solid #ccc", padding: "10px" }}>Status</th>
          <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo) => (
          <tr key={todo.id}>
            <td
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </td>
            <td
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                color: todo.completed ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {todo.completed ? "Completed" : "Pending"}
            </td>
            <td style={{ border: "1px solid #ccc", padding: "10px" }}>
              <button
                onClick={() => onToggle(todo.id, todo.completed)}
                style={{ marginRight: "10px" }}
              >
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() =>
                  onUpdate(todo.id, prompt("Edit task:", todo.text))
                }
                style={{ marginRight: "10px" }}
              >
                ✏️ Edit
              </button>
              <button onClick={() => onDelete(todo.id)}>❌ Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TodoTable;

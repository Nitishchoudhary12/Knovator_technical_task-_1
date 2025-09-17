import React, { useState } from "react";

function TodoForm({ onAdd }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    onAdd(task);
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task..."
        style={{ padding: "10px", width: "70%" }}
      />
      <button type="submit" style={{ padding: "10px", marginLeft: "10px" }}>
        Add
      </button>
    </form>
  );
}

export default TodoForm;

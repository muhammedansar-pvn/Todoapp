import React, { useState, useRef, useEffect } from "react";

const ToDoList = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return; // prevent empty todo

    if (editId !== null) {
      // Update existing todo
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: task } : todo
        )
      );
      setEditId(null);
    } else {
      // Add new todo
      const newTodo = {
        id: Date.now(),
        text: task,
      };
      setTodos([...todos, newTodo]);
    }

    setTask("");
    inputRef.current.focus();
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (todo) => {
    setTask(todo.text);
    setEditId(todo.id);
    inputRef.current.focus();
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Todo App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          ref={inputRef}
          value={task}
          placeholder="Enter task..."
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "8px", width: "70%" }}
        />

        <button type="submit" style={{ padding: "8px" }}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            {todo.text}
            <button
              onClick={() => handleEdit(todo)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(todo.id)}
              style={{ marginLeft: "5px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;

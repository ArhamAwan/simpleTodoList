import React, { createContext, useContext, useState } from "react";

const TodoContext = createContext();

function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed }]);
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, removeTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

function TodoInput() {
  const { addTodo } = useContext(TodoContext);
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    addTodo(value);
    setValue("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <input
        className="input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Add a task"
      />
      <button className="button" type="submit">
        Add
      </button>
    </form>
  );
}

function TodoList() {
  const { todos, removeTodo } = useContext(TodoContext);

  if (!todos.length) {
    return <p className="empty">No tasks yet</p>;
  }

  return (
    <ul className="list">
      {todos.map((todo) => (
        <li key={todo.id} className="list-item">
          <span>{todo.text}</span>
          <button className="delete" onClick={() => removeTodo(todo.id)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <div className="page">
      <div className="container">
        <h1 className="title">Todo List</h1>
        <TodoProvider>
          <TodoInput />
          <TodoList />
        </TodoProvider>
      </div>
    </div>
  );
}

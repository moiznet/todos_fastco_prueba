import { useState, useEffect } from "react";
import * as api from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilters from "./components/TodoFilters";
import Message from "./components/Message";
import "./css/App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    loadTodos();
  }, [status, search]);

  async function loadTodos() {
    try {
      const data = await api.getTodos(status, search);
      setTodos(data);
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  function showMessage(text, type) {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => setMessage(""), 3000);
  }

  async function handleSave(title, description) {
    try {
      if (editingTodo) {
        await api.updateTodo(editingTodo.id, { title, description });
        showMessage("Tarea actualizada", "success");
        setEditingTodo(null);
      } else {
        await api.createTodo(title, description);
        showMessage("Tarea creada", "success");
      }
      loadTodos();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  async function handleToggleComplete(todo) {
    try {
      await api.updateTodo(todo.id, { completed: todo.completed !== 1 });
      loadTodos();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  async function handleDelete(todo) {
    const confirmar = window.confirm(`¿Eliminar la tarea "${todo.title}"?`);
    if (!confirmar) return;

    try {
      await api.deleteTodo(todo.id);
      showMessage("Tarea eliminada", "success");
      loadTodos();
    } catch (error) {
      showMessage(error.message, "error");
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mis Tareas</h1>
      </header>

      <Message text={message} type={messageType} />

      <section className="card">
        <h2>{editingTodo ? "Editar tarea" : "Nueva tarea"}</h2>
        <TodoForm
          todoToEdit={editingTodo}
          onSave={handleSave}
          onCancelEdit={() => setEditingTodo(null)}
        />
      </section>

      <section className="card">
        <TodoFilters
          status={status}
          onStatusChange={setStatus}
          search={search}
          onSearchChange={setSearch}
        />

        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onEdit={setEditingTodo}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}

export default App;

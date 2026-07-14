const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ruta simple para chequear que el server está arriba
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "API funcionando" });
});

// GET /api/todos -> lista todas las tareas
app.get("/api/todos", (req, res) => {
  try {
    const { status, search } = req.query;

    let query = "SELECT * FROM todos WHERE 1=1";
    const params = [];

    if (status === "pending") {
      query += " AND completed = 0";
    } else if (status === "completed") {
      query += " AND completed = 1";
    }

    if (search) {
      query += " AND title LIKE ?";
      params.push(`%${search}%`);
    }

    query += " ORDER BY created_at DESC";

    const todos = db.prepare(query).all(...params);
    res.json({ success: true, data: todos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error al obtener las tareas" });
  }
});

// GET /api/todos/:id -> obtiene una tarea por id
app.get("/api/todos/:id", (req, res) => {
  try {
    const { id } = req.params;
    const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

    if (!todo) {
      return res.status(404).json({ success: false, error: "Tarea no encontrada" });
    }

    res.json({ success: true, data: todo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error al obtener la tarea" });
  }
});

// POST /api/todos -> crea una nueva tarea
app.post("/api/todos", (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, error: "El título es obligatorio" });
    }

    const result = db
      .prepare(
        "INSERT INTO todos (title, description, completed, created_at, updated_at) VALUES (?, ?, 0, datetime('now'), datetime('now'))"
      )
      .run(title.trim(), description || null);

    const newTodo = db.prepare("SELECT * FROM todos WHERE id = ?").get(result.lastInsertRowid);

    res.status(201).json({ success: true, data: newTodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error al crear la tarea" });
  }
});

// PUT /api/todos/:id -> actualiza una tarea (título, descripción y/o estado)
app.put("/api/todos/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
    if (!todo) {
      return res.status(404).json({ success: false, error: "Tarea no encontrada" });
    }

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ success: false, error: "El título no puede estar vacío" });
    }

    const newTitle = title !== undefined ? title.trim() : todo.title;
    const newDescription = description !== undefined ? description : todo.description;
    const newCompleted = completed !== undefined ? (completed ? 1 : 0) : todo.completed;

    db.prepare(
      "UPDATE todos SET title = ?, description = ?, completed = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(newTitle, newDescription, newCompleted, id);

    const updatedTodo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
    res.json({ success: true, data: updatedTodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error al actualizar la tarea" });
  }
});

// DELETE /api/todos/:id -> elimina una tarea
app.delete("/api/todos/:id", (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare("DELETE FROM todos WHERE id = ?").run(id);

    if (result.changes === 0) {
      return res.status(404).json({ success: false, error: "Tarea no encontrada" });
    }

    res.json({ success: true, data: null });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Error al eliminar la tarea" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

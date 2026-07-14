import { useState, useEffect } from "react";

function TodoForm({ todoToEdit, onSave, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (todoToEdit) {
      setTitle(todoToEdit.title);
      setDescription(todoToEdit.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [todoToEdit]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError("El título es obligatorio");
      return;
    }

    onSave(title.trim(), description.trim());
    setTitle("");
    setDescription("");
    setError("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Título *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Comprar el pan"
        />
        {error && <span className="error-text">{error}</span>}
      </div>

      <div className="form-group">
        <label>Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detalle opcional"
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {todoToEdit ? "Guardar cambios" : "Agregar tarea"}
        </button>
        {todoToEdit && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;

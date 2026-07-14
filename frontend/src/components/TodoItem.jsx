function TodoItem({ todo, onToggleComplete, onEdit, onDelete }) {
  const isCompleted = todo.completed === 1;

  return (
    <li className={`todo-item ${isCompleted ? "todo-item--completed" : ""}`}>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => onToggleComplete(todo)}
      />

      <div className="todo-content">
        <p className="todo-title">{todo.title}</p>
        {todo.description && <p className="todo-description">{todo.description}</p>}
        <span className={`badge ${isCompleted ? "badge--completed" : "badge--pending"}`}>
          {isCompleted ? "Completada" : "Pendiente"}
        </span>
      </div>

      <div className="todo-actions">
        <button className="btn btn-small" onClick={() => onEdit(todo)}>
          Editar
        </button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(todo)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default TodoItem;

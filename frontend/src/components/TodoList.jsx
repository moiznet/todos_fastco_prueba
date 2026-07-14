import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleComplete, onEdit, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty-state">No hay tareas para mostrar.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;

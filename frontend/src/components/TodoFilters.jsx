function TodoFilters({ status, onStatusChange, search, onSearchChange }) {
  return (
    <div className="todo-filters">
      <div className="filter-buttons">
        <button
          className={`btn btn-filter ${status === "all" ? "btn-filter--active" : ""}`}
          onClick={() => onStatusChange("all")}
        >
          Todas
        </button>
        <button
          className={`btn btn-filter ${status === "pending" ? "btn-filter--active" : ""}`}
          onClick={() => onStatusChange("pending")}
        >
          Pendientes
        </button>
        <button
          className={`btn btn-filter ${status === "completed" ? "btn-filter--active" : ""}`}
          onClick={() => onStatusChange("completed")}
        >
          Completadas
        </button>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Buscar por título..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default TodoFilters;

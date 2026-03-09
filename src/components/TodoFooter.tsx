import { useTodo } from "../contexts/TodoContext";
import { useFilter, type FilterType } from "../contexts/FilterContext";

export const TodoFooter = () => {
  const { todos, dispatch } = useTodo();
  const { filter, setFilter } = useFilter();

  if (todos.length === 0) return null;

  const completedCount = todos.filter(t => t.completed).length;
  const activeCount = todos.length - completedCount;

  const filters: FilterType[] = ["all", "active", "completed"];

  return (
    <div className="todo-footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> item{activeCount !== 1 ? "s" : ""} left
      </span>

      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          className="clear-completed"
          onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
        >
          Clear completed
        </button>
      )}
    </div>
  );
};
import { useState } from "react";
import { useFilter, type FilterType } from "../contexts/FilterContext";
import { useTodo, type Todo } from "../contexts/TodoContext";
import { TodoInput } from "./TodoInput";


const TodoItem = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const saveEdit = () => {
    const value = text.trim();
    if (!value) return;

    dispatch({ type: "EDIT", payload: { id: todo.id, text: value } });
    setIsEditing(false);
  };

  const startEditing = () => {
    setText(todo.text);
    setIsEditing(true);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
      />

      {isEditing ? (
        <input
          autoFocus
          className="todo-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") setIsEditing(false);
          }}
        />
      ) : (
        <span className="todo-text" onDoubleClick={startEditing}>
          {todo.text}
        </span>
      )}

      
        <button onClick={startEditing}>✏️</button>
        <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })}>
          🗑️
        </button>
  
    </li>
  );
};

export const TodoApp = () => {
  const { todos, dispatch } = useTodo();
  const { filter, setFilter } = useFilter();

  const filters: FilterType[] = ["all", "active", "completed"];

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <>
      <header>
        <h1>Todos</h1>
      </header>

      <TodoInput />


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


      <ul className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        ) : (
          <li className="empty-state">
            {todos.length === 0
              ? "No todos yet! Add one above."
              : `No ${filter} todos found.`}
          </li>
        )}
      </ul>

      {todos.length > 0 && (
        <footer className="todo-footer">
          <span className="todo-count">{activeCount} items left</span>

          {completedCount > 0 && (
            <button
              className="clear-completed"
              onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
            >
              Clear completed ({completedCount})
            </button>
          )}
        </footer>
      )}
    </>
  );
};
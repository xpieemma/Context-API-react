
import { useFilter } from "../contexts/FilterContext";
import { useTodo } from "../contexts/TodoContext";
import { TodoItem } from "./TodoItem";

export const TodoList = () => {
  const { todos } = useTodo();
  const { filter } = useFilter();

  // Filter logic applied before rendering
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // "all"
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <p>
          {todos.length === 0 
            ? "No todos yet! Add one above." 
            : `No ${filter} todos found.`}
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};
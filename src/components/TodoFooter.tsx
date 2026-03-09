
import { useTodo } from "../contexts/TodoContext";
import { useFilter } from '../contexts/FilterContext';

export const TodoFooter = () => {
  const { todos, dispatch } = useTodo();
  const { filter, setFilter } = useFilter();
  
  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  if (todos.length === 0) return null;

  return (
    <div className="todo-footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> item{activeCount !== 1 ? 's' : ''} left
      </span>
      
      <div className="filters">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={filter === 'active' ? 'active' : ''} 
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''} 
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {completedCount > 0 && (
        <button 
          className="clear-completed"
          onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}
        >
          Clear completed
        </button>
      )}
    </div>
  );
};
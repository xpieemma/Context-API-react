import { useState } from 'react';
import { useFilter, type FilterType } from '../contexts/FilterContext';
import { useTheme } from '../contexts/ThemeContext';
import { useTodo, type Todo } from '../contexts/TodoContext';
import { TodoInput } from './TodoInput';


const TodoItem = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    dispatch({ type: 'EDIT', payload: { id: todo.id, text } });
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <input type="checkbox" checked={todo.completed} onChange={() => dispatch({ type: 'TOGGLE', payload: todo.id })} />
      {isEditing ? (
        <input autoFocus value={text} onChange={e => setText(e.target.value)} onBlur={handleSave} onKeyDown={e => e.key === 'Enter' && handleSave()} />
      ) : (
        <span onDoubleClick={() => setIsEditing(true)} className={todo.completed ? 'completed' : ''}>{todo.text}</span>
      )}
      <button onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}>×</button>
    </li>
  );
};

export const TodoApp = () => {
  const { todos, dispatch } = useTodo();
  const { filter, setFilter } = useFilter();
  const { theme, toggleTheme } = useTheme();
  const [input, setInput] = useState('');

  const filteredTodos = todos.filter(t => filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed);
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Todos</h1>
        <button onClick={toggleTheme}>{theme === 'light' ? '🌙 Dark' : '☀️ Light'}</button>
      </header>
      
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      <form onSubmit={e => { e.preventDefault();
         // eslint-disable-next-line @typescript-eslint/no-unused-expressions
         input.trim() && dispatch({ type: 'ADD', payload: input }); setInput(''); }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="What needs to be done?" />
        <button type="submit">Add</button>
      </form>

      <TodoInput />

      <div className="filters">
        {filters.map(f => (
          <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul>{filteredTodos.map(todo => <TodoItem key={todo.id} todo={todo} />)}</ul>

      {todos.length > 0 && (
        <footer>
          <span>{todos.filter(t => !t.completed).length} items left</span>
          <button onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>Clear completed</button>
        </footer>
      )}
    </div>
  );
};
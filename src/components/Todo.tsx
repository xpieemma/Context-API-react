import { useState } from "react";
import { useTodo, type Todo } from "../contexts/TodoContext";

// 1. Added 'export' so it can be imported elsewhere
export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
   
    dispatch({ type: 'EDIT', paylod: { id: todo.id, text } });
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      <input 
        type="checkbox" 
        checked={todo.completed} 
        
        onChange={() => dispatch({ type: 'TOGGLE', paylod: todo.id })} 
      />
      
      {isEditing ? (
        <input 
          type="text" 
          autoFocus  
          value={text} 
          onChange={e => setText(e.target.value)} 
          onBlur={handleSave} 
          onKeyDown={e => e.key === 'Enter' && handleSave()} 
        />
      ) : (
        <span 
          onDoubleClick={() => setIsEditing(true)} 
          className={todo.completed ? 'completed' : ''}
        >
          {todo.text}
        </span>
      )}
      
      
      <button onClick={() => dispatch({ type: 'DELETE', paylod: todo.id })}>X</button>
    </li>
  );
};
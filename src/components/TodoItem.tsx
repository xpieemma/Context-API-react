import { useState } from "react";
import { useTodo, type Todo } from "../contexts/TodoContext";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  // Grab dispatch from our context (No 'as any' needed!)
  const { dispatch } = useTodo(); 
  
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim()) {
      //  Dispatch the EDIT action
      dispatch({ type: "EDIT", payload: { id: todo.id, text: newText } });
      setIsEditing(false);
    }
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            // Dispatch the TOGGLE action
            onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
          />
          {/*  Use the CSS class we set up instead of inline styles */}
          <span className={todo.completed ? "completed" : ""}>
            {todo.text}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          
          {/* Dispatch the DELETE action */}
          <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })}>Delete</button> 
        </>
      )}
    </li>
  );
};
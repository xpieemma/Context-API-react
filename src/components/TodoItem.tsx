import { useState } from "react";
import { useTodo, type Todo } from "../contexts/TodoContext";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { dispatch } = useTodo(); 
  
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    if (newText.trim()) {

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
       
            onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
          />
  
          <span className={todo.completed ? "completed" : ""}>
            {todo.text}
          </span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          
         
          <button onClick={() => dispatch({ type: "DELETE", payload: todo.id })}>Delete</button> 
        </>
      )}
    </li>
  );
};
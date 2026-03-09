import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

export const TodoInput = () => {
  const [text, setText] = useState("");

  const { dispatch } = useTodo();


  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) =>  {
    e.preventDefault();
    if (text.trim()) {
   
      dispatch({ type: "ADD", payload: text });
      setText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape') {
      setText('');
      e.currentTarget.blur(); 
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new todo..."
      />
      <button type="submit">Add</button>
    </form>
  );
};
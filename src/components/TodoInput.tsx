import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

export const TodoInput = () => {
  const [text, setText] = useState("");

  const { dispatch } = useTodo();


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) {
   
      dispatch({ type: "ADD", paylod: text });
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
      />
      <button type="submit">Add</button>
    </form>
  );
};
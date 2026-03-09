
import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

export const TodoInput = () => {
  const [text, setText] = useState("");
  const { dispatch } = useTodo();

  const submitTodo = () => {
    const value = text.trim();
    if (!value) return;

    dispatch({ type: "ADD", payload: value });
    setText("");
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitTodo();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitTodo();
    }

    if (e.key === "Escape") {
      setText("");
      e.currentTarget.blur();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        placeholder="Add a new todo..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" disabled={!text.trim()}>
        Add
      </button>
    </form>
  );
};
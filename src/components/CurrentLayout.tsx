import { useEffect, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

import { TodoInput } from "./TodoInput";
import { TodoList } from "./TodoList";
import { FilterButtons } from "./FilterButtons";
import { TodoFooter } from "./TodoFooter";

export const CurrentLayout = () => {
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, []);

  if (isLoading) {
    return (
      <div className="app-container loading">
        <div className="loader">Loading todos...</div>
      </div>
    );
  }

  return (
    <div className={`app-container ${theme}`}>
      <header>
        <h1>My Tasks</h1>
      </header>

      <main>
        <TodoInput />
        <FilterButtons />
        <TodoList />
        <TodoFooter />
      </main>
    </div>
  );
};
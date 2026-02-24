import { createContext, useContext, useState } from "react";



export interface Todo {
    id: string| number;
    text: string;
    completed: boolean;
}

interface TodoContextType {
    todos : Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: string| number) => void;
    editTodo: (id: string|number, newText: string) => void;
    clearCompleted: () => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

// --- 2. CREATE THE PROVIDER ---
export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  // State to hold our list of todos
  const [todos, setTodos] = useState<Todo[]>([]);

  // Action: Add a new task
  const addTodo = (text: string) => {
    // Date.now() is a super easy way to generate a unique number for the ID
    const newTodo: Todo = { id: Date.now(), text, completed: false };
    
    // Spread the old array (...todos) and add the new item at the end
    setTodos([...todos, newTodo]);
  };

  // Action: Toggle completed status
  const toggleTodo = (id: string | number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

 
  const editTodo = (id: string | number, newText: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };


  const clearCompleted = () => {

    setTodos(todos.filter((todo) => !todo.completed));
  };


  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, editTodo, clearCompleted }}>
      {children}
    </TodoContext.Provider>
  );
};

// CREATE THE HOOK ---
// eslint-disable-next-line react-refresh/only-export-components
export const useTodo = () => {
  const context = useContext(TodoContext);
  
  // A safety check: if we try to use this hook outside the Provider, yell at us
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  
  return context;
};
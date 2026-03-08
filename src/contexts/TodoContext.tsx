import { createContext, useContext, useReducer} from "react";

export interface Todo {
  id: string | number;
  text: string;
  completed: boolean;
}

interface TodoContextType {
  todos: Todo[];
  dispatch : React.Dispatch<TodoAction>;
}
 

// interface TodoContextType {
//     todos : Todo[];
//     addTodo: (text: string) => void;
//     toggleTodo: (id: string| number) => void;
//     editTodo: (id: string|number, newText: string) => void;
//     clearCompleted: () => void;
// }

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export type TodoAction =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: string | number }
  | { type: "DELETE"; payload: number | string }
  | { type: "CLEAR_COMPLETED" }
  | { type: "EDIT"; payload: { id: string | number; text: string } };

function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );
    case "EDIT":
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo,
      );
    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);
    case "CLEAR_COMPLETED":
      return state.filter((todo) => !todo.completed);
    default:
      return state;
  }
}

// // CREATE THE PROVIDER ---
// export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
//   // State to hold our list of todos
//   const [todos, setTodos] = useState<Todo[]>([]);

//   // Action: Add a new task
//   const addTodo = (text: string) => {
//     // Date.now() is a super easy way to generate a unique number for the ID
//     const newTodo: Todo = { id: Date.now(), text, completed: false };

//     // Spread the old array (...todos) and add the new item at the end
//     setTodos([...todos, newTodo]);
//   };

//   // Action: Toggle completed status
//   const toggleTodo = (id: string | number) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, completed: !todo.completed } : todo
//       )
//     );
//   };

//   const editTodo = (id: string | number, newText: string) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, text: newText } : todo
//       )
//     );
//   };

//   const clearCompleted = () => {

//     setTodos(todos.filter((todo) => !todo.completed));
//   };

//   return (
//     <TodoContext.Provider value={{ todos, addTodo, toggleTodo, editTodo, clearCompleted }}>
//       {children}
//     </TodoContext.Provider>
//   );
// };

export const TodoProvider = ({children}: {children: React.ReactNode}) => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  return (
        <TodoContext.Provider value={{ todos, dispatch }}>
          {children}
       </TodoContext.Provider>
      );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTodo = () => {
  const context = useContext(TodoContext);

  // A safety check: if we try to use this hook outside the Provider, yell at us
  if (!context) {
    throw new Error("useTodo must be used within a TodoProvider");
  }

  return context;
};

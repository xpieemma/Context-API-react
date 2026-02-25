import './App.css';
import { FilterProvider } from './contexts/FilterContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';


import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { FilterButtons } from './components/FilterButtons';
import { ThemeToggleButton } from './components/ThemeToggleButton';


const TodoAppLayout = () => {
  return (
    <div className="app-container">
      <header>
        <h1>My Tasks</h1>
        <ThemeToggleButton />
      </header>
      
      <main>
        <TodoInput />
        <FilterButtons />
        <TodoList />
      </main>
    </div>
  );
};


function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <FilterProvider>
          <TodoAppLayout />
        </FilterProvider>
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
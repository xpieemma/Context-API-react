import './App.css';
import { FilterProvider } from './contexts/FilterContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { FilterButtons } from './components/FilterButtons';
import { ThemeToggleButton } from './components/ThemeToggleButton';
import { useEffect, useState } from 'react';
import { TodoFooter } from './components/TodoFooter';


const TodoAppLayout = () => {
  const {theme} = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const temps = setTimeout (() => {
      setIsLoading(false);
    }, 1000); 
    return () => clearTimeout(temps);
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
        <ThemeToggleButton />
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
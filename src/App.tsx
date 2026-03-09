import './App.css';
import { FilterProvider } from './contexts/FilterContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';
import { ThemeToggleButton } from './components/ThemeToggleButton';
import { useState } from 'react';
import { TodoApp } from './components/TodoApp';
import { CurrentLayout } from './components/CurrentLayout';
//import { useTheme } from './contexts/ThemeContext';
// import { TodoInput } from './components/TodoInput';
// import { TodoList } from './components/TodoList';
// import { FilterButtons } from './components/FilterButtons';
// import { ThemeToggleButton } from './components/ThemeToggleButton';
// import { useEffect, useState } from 'react';
// import { TodoFooter } from './components/TodoFooter';


// const TodoAppLayout = () => {
//   const {theme} = useTheme();
//   const [isLoading, setIsLoading] = useState(true);
//   useEffect(() => {
//     const temps = setTimeout (() => {
//       setIsLoading(false);
//     }, 1000); 
//     return () => clearTimeout(temps);
//   }, []); 
  
//     if (isLoading) {
//       return (
//         <div className="app-container loading">
//           <div className="loader">Loading todos...</div>
//         </div>
//       );
//     }
  
//   return (
//     <div className={`app-container ${theme}`}>
//       <header>
//         <h1>My Tasks</h1>
//         <ThemeToggleButton />
//       </header>
      
//       <main>
//         <TodoInput />
//         <FilterButtons />
//         <TodoList />
//         <TodoFooter />
//       </main>
//     </div>
//   );
// };


function AppContent() {
  const [showTodoApp, setShowTodoApp] = useState(true);
  const { theme } = useTheme();
  return (
          <div className={`app ${theme}`}>
          <div style={{ position: 'fixed', top: '10px', right: '10px', zIndex: 1000 }}>
            <button 
              onClick={() => setShowTodoApp(!showTodoApp)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#646cff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Switch to {showTodoApp ? 'Another Layout' : 'Todos'}
            </button>
          </div>
          
         

          <div style={{ position: 'fixed', top: '10px', left: '10px', zIndex: 1000 }}>
            
      <ThemeToggleButton />
          </div>
          {showTodoApp ? <TodoApp /> : <CurrentLayout />}
          </div>
          );
}
          
          
function App() {
            return (
        
              <ThemeProvider>
                <TodoProvider>
                <FilterProvider>
                  <AppContent />
        </FilterProvider>
      </TodoProvider>
    </ThemeProvider>
    
  );
}

export default App;
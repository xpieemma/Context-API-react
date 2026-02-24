
import './App.css'
import { FilterProvider } from './contexts/FilterContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { TodoProvider } from './contexts/TodoContext'

function App() {


  return (
    <> 
   <ThemeProvider>
      <TodoProvider>
        <FilterProvider>
          <TodoApp />
        </FilterProvider>
      </TodoProvider>
    </ThemeProvider>
    </>
  )
}

export default App

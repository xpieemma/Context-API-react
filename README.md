
# Todo Application with Context API

A feature-rich Todo application built with React and TypeScript, demonstrating advanced state management using Context API with multiple contexts for todos, filters, and theme switching.

## 📋 Features

### Core Todo Managemen

- ✅ Add new todos with a simple input form
- ✅ Toggle completion status of todos
- ✅ Edit existing todos (double-click or edit button)
- ✅ Delete individual todos
- ✅ Clear all completed todos at once
- ✅ Persistent storage using localStorage

### Filtering System

- 🔍 View all todos
- ✅ Filter active (incomplete) todos
- ✅ Filter completed todos
- 🔄 Real-time filter updates

### Theme Support

- 🌓 Light and dark theme modes
- 🔄 Theme toggle button
- 💾 Theme preference persisted in localStorage
- 🎨 Smooth transitions between themes

### Technical Highlights

- ⚛️ React 19 with TypeScript
- 🔧 Context API for state management
- 📦 Custom hooks for localStorage persistence
- ⚡ Performance optimized with useMemo and useCallback
- 🎯 Type-safe context consumption

## 🛠️ Installation

1. Clone the repository:

```bash
git clone https://github.com/xpieemma/Context-API-react.git
cd Todo-Application-React
Install dependencies:

bash
npm install
Start the development server:

bash
npm run dev
Open http://localhost:5173 to view it in the browser.

📁 Project Structure
text
todo-application-react/
├── src/
│   ├── components/
│   │   ├── FilterButtons.tsx    # Filter controls
│   │   ├── ThemeToggleButton.tsx # Theme switcher
│   │   ├── TodoInput.tsx        # Add new todos
│   │   ├── TodoItem.tsx         # Individual todo item
│   │   ├── TodoList.tsx         # Todo list container
│   │   └── TodoApp.tsx          # Main app component
│   ├── contexts/
│   │   ├── FilterContext.tsx    # Filter state management
│   │   ├── ThemeContext.tsx     # Theme state management
│   │   ├── TodoContext.tsx      # Todo state management (useReducer)
│   │   └── hooks/
│   │       └── useLocalStorage.ts # Custom persistence hooks
│   ├── App.tsx                   # Root component with providers
│   ├── App.css                    # Styles with theme support
│   ├── main.tsx                   # Entry point
│   └── vite-env.d.ts              # Vite type declarations
├── public/
│   └── vite.svg                    # App icon
├── index.html                      # HTML template
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
├── vite.config.ts                  # Vite configuration
└── README.md                       # This file
🎯 Context API Implementation
TodoContext (useReducer)
Manages the todo list with complex state transitions:

typescript
type TodoAction =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: string | number }
  | { type: "DELETE"; payload: number | string }
  | { type: "CLEAR_COMPLETED" }
  | { type: "EDIT"; payload: { id: string | number; text: string } };
FilterContext (useState)
Simple state management for visibility filters:

typescript
type FilterType = 'all' | 'active' | 'completed';
ThemeContext (useState)
Theme management with localStorage persistence:

typescript
type Theme = 'light' | 'dark';
💾 Persistence Layer
Custom hooks for localStorage integration:

useLocalStorageState: Simple state persistence

useLocalStorageReducer: Reducer state with persistence

Both todos and theme preferences are automatically saved to and restored from localStorage.

🎨 Theme System
The application supports light and dark themes with CSS variables:

css
.app.light {
  --bg-primary: #ffffff;
  --text-primary: #213547;
  --border-color: #ddd;
}

.app.dark {
  --bg-primary: #242424;
  --text-primary: rgba(255, 255, 255, 0.87);
  --border-color: #444;
}
⚡ Performance Optimizations
useMemo for context values to prevent unnecessary re-renders

useCallback for stable function references

Proper dependency arrays in useEffect hooks

Memoized filter computations

🧪 Testing
Run the test suite:

bash
npm test
📦 Build for Production
bash
npm run build
The build artifacts will be stored in the dist/ directory.

🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add some amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
React Team for the amazing Context API

Vite for the blazing fast build tool

TypeScript for type safety

📞 Contact
 - **E. Pierre**
- GitHub - [xpieemma](https://github.com/xpieemma) 
- LinkedIn - [E. Pierre](https://www.linkedin.com/in/epierr14)

Project Link: https://github.com/xpieemma/todo-application-react

📊 Lab Requirements Checklist
Requirement	Status	Notes
Three Independent Contexts	✅	Todo, Filter, Theme
Todo CRUD Operations	✅	Add, toggle, edit, delete, clear
Filter Functionality	✅	All, active, completed
Theme Switching	✅	Light/dark with toggle
localStorage Persistence	✅	Todos and theme saved
useReducer for Complex State	✅	TodoContext uses reducer
useMemo/useCallback Optimizations	✅	Context values memorized
TypeScript Types	✅	Full type safety
Provider Nesting	✅	Proper provider hierarchy
🎓 Learning Outcomes
This project demonstrates:

Designing multiple, independent React contexts

Implementing context providers with complex state

Consuming context values with useContext hook

Managing state with useReducer

Adding persistence with localStorage

Performance optimization with memoization

TypeScript integration with Context API
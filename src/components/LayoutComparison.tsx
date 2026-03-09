// import { useState } from 'react';
// import { useTheme } from '../contexts/ThemeContext';
// import { CurrentLayout } from './CurrentLayout';
// import { TodoApp } from './TodoApp';

// export const LayoutComparison = () => {
//   const [activeLayout, setActiveLayout] = useState<'current' | 'alternative'>('current');
//   const { theme } = useTheme();

//   return (
//     <div className={`app ${theme}`}>
//       <header>
//         <h1>Todo App - Layout Comparison</h1>
//         <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
//           <button 
//             onClick={() => setActiveLayout('current')}
//             className={activeLayout === 'current' ? 'active' : ''}
//           >
//             Current Layout (app-container)
//           </button>
//           <button 
//             onClick={() => setActiveLayout('alternative')}
//             className={activeLayout === 'alternative' ? 'active' : ''}
//           >
//             Alternative Layout (TodoApp)
//           </button>
//         </div>
//       </header>

//       <main style={{ marginTop: '2rem' }}>
//         {activeLayout === 'current' ? (
//           <div className="layout-wrapper">
//             <h2>Current Layout (using app-container)</h2>
//             <CurrentLayout />
//           </div>
//         ) : (
//           <div className="layout-wrapper">
//             <h2>Alternative Layout (using TodoApp)</h2>
//             <TodoApp />
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };
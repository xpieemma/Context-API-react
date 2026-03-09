import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggleButton: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}
    style={{
      padding: '0.5rem 1rem',
      backgroundColor: 'var(--button-bg)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-color)',
      borderRadius: '4px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
      Toggle to
      <span>{theme === 'light' ? '🌙' : '☀️'}</span>
      <span>{theme === 'light' ? 'Dark Mode' : 'Light'}</span>
    </button>
  );
};
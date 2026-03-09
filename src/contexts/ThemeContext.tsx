import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Theme = 'light' | 'dark';
type ThemeContextType = {theme: Theme; toggleTheme: () => void};

const ThemeContext = createContext<ThemeContextType | null> (null);

export const ThemeProvider = ({children}: {children: ReactNode}) => {

    const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light');

    useEffect (()=> localStorage.setItem('theme', theme), [theme]);

    const val = useMemo(()=> ({
        theme,
        toggleTheme: () => setTheme (prev => prev === 'light' ? 'dark' : 'light')
    }), [theme]);

    useEffect(() => {
        document.body.className = theme;
      }, [theme]);
    return <ThemeContext.Provider value ={val}>{children} </ThemeContext.Provider>
};

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext)!;
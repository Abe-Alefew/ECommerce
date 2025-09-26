import React, { createContext, useState, useEffect, useContext } from 'react';
import type { ReactNode } from 'react';

// type

interface ThemeContextType {
    theme: string;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType| undefined>(undefined);

const themeRender = ()=> {
    if(typeof window !== 'undefined'){
        const storedTheme = localStorage.getItem('theme');
        return storedTheme || 'light'
    }
    return 'light';
}

export const ThemeProvider:React.FC<{children: ReactNode}> = ({children}) =>{
    const [theme,setTheme]= useState(themeRender);

    useEffect(() => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  localStorage.setItem('theme', theme);
}, [theme]);


    const toggleTheme = ()=>{
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
    }

    const value = {theme, toggleTheme};
    return(
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    )
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
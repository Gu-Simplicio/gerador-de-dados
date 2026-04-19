import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "../context/ThemeContext";

// o de dados que ThemeProvider vai receber
interface ThemeProviderProps{
    children: ReactNode
}
function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>( () => {
        return (localStorage.getItem('tema-gerador') as Theme) || 'light';
    } );

    useEffect(() => {
        // aplica o tema no <html> e salva no localStorage
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('tema-gerador', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            { children }
        </ThemeContext.Provider>
    )
}


export default ThemeProvider;
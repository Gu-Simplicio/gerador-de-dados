import { createContext } from "react";

// tipagem dos temas disponíveis
export type Theme = 'light' | 'dark';

// interface do tema
interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

// cria um themeContext
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
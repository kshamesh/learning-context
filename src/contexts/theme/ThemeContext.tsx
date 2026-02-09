import { createContext, useState } from "react";
import type { ReactNode } from "react";

// Step 1: Define what our context will contain
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// Step 2: Create the context with undefined as default
// This helps TypeScript understand the structure
export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined,
);

// Step 3: Create a Provider component that provides the context
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value: ThemeContextType = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

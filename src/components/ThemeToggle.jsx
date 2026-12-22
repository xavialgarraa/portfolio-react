import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "../lib/utils";

export const ThemeToggle = ({ className = "", showLabel = false, onClickOutside }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const isDark = storedTheme ? storedTheme === "dark" : true; // dark por defecto
    setIsDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? "light" : "dark";
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    setIsDarkMode(!isDarkMode);
    window.dispatchEvent(new Event("storage"));
    onClickOutside?.(); // opcional: cerrar menú si se pasa como prop
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 rounded-sm text-foreground/80 transition-colors hover:text-primary focus:outline-none",
        className
      )}
      aria-label="Toggle Theme"
    >
      {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      {showLabel && <span className="ml-2">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>}
    </button>
  );
};

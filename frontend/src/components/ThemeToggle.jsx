import { Sun, Moon } from 'lucide-react';

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center justify-center w-10 h-10 rounded-lg text-primaria hover:bg-primaria/10 transition-colors cursor-pointer"
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  );
}
export default ThemeToggle;

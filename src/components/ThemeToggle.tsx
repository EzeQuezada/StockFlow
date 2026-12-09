import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../store/theme';

export default function ThemeToggle() {
  const theme = useTheme((state) => state.theme);
  const toggleTheme = useTheme((state) => state.toggleTheme);

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggleTheme}
      aria-label="Modo oscuro"
      aria-pressed={theme === 'dark'}
      title={
        theme === 'dark'
          ? 'Activar modo claro'
          : 'Activar modo oscuro'
      }
    >
      {theme === 'dark' ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}
    </button>
  );
}

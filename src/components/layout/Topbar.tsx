import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Bell, Calendar, ChevronRight, Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../stores/theme.store';

interface TopbarProps {
  title: string;
}

export function Topbar({ title }: TopbarProps) {
  const { isDark, toggleTheme } = useThemeStore();
  const today = format(new Date(), "d 'de' MMMM 'de' yyyy", { locale: es });

  return (
    <header className="bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border px-6 py-4 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-gray-500 dark:text-dark-textSecondary">Panel</span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
          <strong className="text-gray-900 dark:text-dark-text">{title}</strong>
        </div>
        <div className="flex items-center gap-4">
          {/* 🔥 Botón Dark/Light */}
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-dark-textSecondary dark:hover:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors"
            title={isDark ? 'Modo claro' : 'Modo oscuro'}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          <button className="relative p-2 text-gray-500 hover:text-gray-700 dark:text-dark-textSecondary dark:hover:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="flex items-center gap-2 text-gray-500 dark:text-dark-textSecondary">
            <Calendar className="w-5 h-5" />
            <span className="text-sm">{today}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
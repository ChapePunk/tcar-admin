import { 
  ChartLine, 
  Car, 
  MapPin, 
  Plus, 
  Wallet, 
  UserCheck, 
  Settings 
} from 'lucide-react';

interface SidebarProps {
  currentTab: number;
  onTabChange: (tab: number) => void;
  pendingVerifications: number;
}

const menuItems = [
  { tab: 0, icon: ChartLine, label: 'Dashboard' },
  { tab: 1, icon: Car, label: 'Conductores' },
  { tab: 2, icon: MapPin, label: 'Viajes' },
  { tab: 3, icon: Plus, label: 'Nuevo viaje' },
  { tab: 4, icon: Wallet, label: 'Control de saldos' },
  { tab: 5, icon: UserCheck, label: 'Verificaciones' },
  { tab: 6, icon: Settings, label: 'Configuración' },
];

export function Sidebar({ currentTab, onTabChange, pendingVerifications }: SidebarProps) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-white dark:bg-dark-surface border-r border-gray-200 dark:border-dark-border transition-colors">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-200 dark:border-dark-border">
        <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
          <span className="text-white font-bold text-xl">T</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-dark-text">TCAR</h1>
          <span className="text-xs text-gray-500 dark:text-dark-textSecondary">Control Center</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-gray-400 dark:text-dark-textSecondary uppercase tracking-wider px-3 py-2">
          Principal
        </div>
        {menuItems.slice(0, 4).map((item) => (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
              ${currentTab === item.tab 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-600 dark:text-dark-textSecondary hover:bg-gray-50 dark:hover:bg-dark-border'
              }
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}

        <div className="text-xs font-semibold text-gray-400 dark:text-dark-textSecondary uppercase tracking-wider px-3 py-2 mt-4">
          Administración
        </div>
        {menuItems.slice(4).map((item) => (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative
              ${currentTab === item.tab 
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                : 'text-gray-600 dark:text-dark-textSecondary hover:bg-gray-50 dark:hover:bg-dark-border'
              }
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
            {item.tab === 5 && pendingVerifications > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {pendingVerifications}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-dark-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-dark-border flex items-center justify-center">
            <span className="text-gray-600 dark:text-dark-textSecondary font-semibold">H</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900 dark:text-dark-text">Administrador</p>
            <p className="text-xs text-gray-500 dark:text-dark-textSecondary">Control total</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500" />
        </div>
      </div>
    </aside>
  );
}
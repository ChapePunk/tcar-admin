import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { DriversList } from './components/drivers/DriversList';
import { TripsList } from './components/trips/TripsList';
import { CreateTrip } from './components/trips/CreateTrip';
import { SaldosList } from './components/finances/SaldosList';
import { VerificationsList } from './components/verifications/VerificationsList';
import { ConfigScreen } from './components/config/ConfigScreen';
import { useThemeStore } from './stores/theme.store';
import { LoginScreen } from './components/auth/LoginScreen';

function App() {
  const [currentTab, setCurrentTab] = useState(0);
  const { isDark } = useThemeStore();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const renderContent = () => {
    switch (currentTab) {
      case 0:
        return <Dashboard />;
      case 1:
        return <DriversList />;
      case 2:
        return <TripsList />;
      case 3:
        return <CreateTrip />;
      case 4:
        return <SaldosList />;
      case 5:
        return <VerificationsList />;
      case 6:
        return <ConfigScreen />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 dark:text-dark-textSecondary">Próximamente...</p>
          </div>
        );
    }
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <Layout currentTab={currentTab} onTabChange={setCurrentTab}>
        {renderContent()}
      </Layout>
    </div>
  );
}

export default App;

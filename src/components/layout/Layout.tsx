import { ReactNode, useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useDriversStore } from '../../stores/drivers.store';

interface LayoutProps {
  children: ReactNode;
  currentTab: number;
  onTabChange: (tab: number) => void;
}

const tabTitles = [
  'Dashboard',
  'Conductores',
  'Viajes',
  'Nuevo viaje',
  'Control de saldos',
  'Verificaciones',
  'Configuración'
];

export function Layout({ children, currentTab, onTabChange }: LayoutProps) {
  const { pendingDrivers, subscribeToDrivers } = useDriversStore();

  useEffect(() => {
    const unsubscribe = subscribeToDrivers();
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        currentTab={currentTab} 
        onTabChange={onTabChange}
        pendingVerifications={pendingDrivers.length}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={tabTitles[currentTab]} />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
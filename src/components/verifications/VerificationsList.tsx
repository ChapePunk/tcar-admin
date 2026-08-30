import { useEffect, useState } from 'react';
import { useDriversStore } from '../../stores/drivers.store';
import { VerificationCard } from './VerificationCard';
import { UserCheck } from 'lucide-react';

export function VerificationsList() {
  const { pendingDrivers, subscribeToDrivers } = useDriversStore();

  useEffect(() => {
    const unsubscribe = subscribeToDrivers();
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Verificaciones</h1>
        <p className="text-gray-500">Conductores pendientes de aprobación.</p>
      </div>

      {/* Lista */}
      {pendingDrivers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <UserCheck className="w-16 h-16 mx-auto text-gray-300" />
          <p className="mt-4 text-gray-500">No hay conductores pendientes de verificación</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pendingDrivers.map((driver) => (
            <VerificationCard key={driver.id} driver={driver} />
          ))}
        </div>
      )}
    </div>
  );
}
import { useEffect } from 'react';
import { useDriversStore } from '../../stores/drivers.store';
import { useTripsStore } from '../../stores/trips.store';
import { 
  Car, 
  Route, 
  Wallet, 
  Users, 
  Plus,
  Clock,
  UserCheck
} from 'lucide-react';

export function Dashboard() {
  const { availableDrivers, pendingDrivers, totalDebt, subscribeToDrivers } = useDriversStore();
  const { activeTrips, subscribeToTrips } = useTripsStore();

  useEffect(() => {
    const unsubDrivers = subscribeToDrivers();
    const unsubTrips = subscribeToTrips();
    return () => {
      unsubDrivers();
      unsubTrips();
    };
  }, []);

  const stats = [
    {
      title: 'Conductores disponibles',
      value: availableDrivers.length,
      icon: Car,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      title: 'Viajes buscando conductor',
      value: activeTrips.length,
      icon: Route,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      title: 'Saldo pendiente',
      value: `$${totalDebt.toFixed(2)}`,
      icon: Wallet,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      title: 'Choferes por verificar',
      value: pendingDrivers.length,
      icon: UserCheck,
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Buenos días, Héctor 👋</h1>
          <p className="text-gray-500">Resumen general de TCAR.</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nuevo viaje
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">Viajes pendientes</h3>
            <span className="text-xs text-gray-400">Tiempo real</span>
          </div>
          {activeTrips.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Route className="w-12 h-12 mx-auto text-gray-300" />
              <p className="mt-2">No hay viajes pendientes.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeTrips.slice(0, 5).map((trip) => (
                <div key={trip.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{trip.usuarioNombre}</p>
                      <p className="text-sm text-gray-500">{trip.origen.direccion}</p>
                      <p className="text-sm text-gray-500">→ {trip.destino.direccion}</p>
                    </div>
                    <span className="font-bold text-green-600">${trip.tarifaEstimada.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">Conductores activos</h3>
            <span className="text-xs text-gray-400">Disponibles</span>
          </div>
          {availableDrivers.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Car className="w-12 h-12 mx-auto text-gray-300" />
              <p className="mt-2">No hay conductores disponibles.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {availableDrivers.slice(0, 5).map((driver) => (
                <div key={driver.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold">
                      {driver.nombre.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{driver.nombre}</p>
                      <p className="text-sm text-gray-500">{driver.vehiculoMarca} {driver.vehiculoModelo}</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    Disponible
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { useDriversStore } from '../../stores/drivers.store';
import { DriverCard } from './DriverCard';
import { Search, Car } from 'lucide-react'; // ✅ AÑADIR Car

export function DriversList() {
  const { drivers, availableDrivers, subscribeToDrivers } = useDriversStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'available' | 'blocked'>('all');

  useEffect(() => {
    const unsubscribe = subscribeToDrivers();
    return () => unsubscribe();
  }, []);

  // Filtrar conductores
  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch = driver.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          driver.telefono?.includes(searchTerm) ||
                          driver.vehiculoPlacas?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'available') {
      return matchesSearch && driver.disponible && !driver.bloqueadoPorSaldo;
    }
    if (filter === 'blocked') {
      return matchesSearch && driver.bloqueadoPorSaldo;
    }
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conductores</h1>
          <p className="text-gray-500">Conductores actualmente disponibles para realizar viajes.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {availableDrivers.length} disponibles de {drivers.length} total
          </span>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por nombre, teléfono o placas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all' 
                ? 'bg-primary-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilter('available')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'available' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Disponibles
          </button>
          <button
            onClick={() => setFilter('blocked')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'blocked' 
                ? 'bg-red-500 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Bloqueados
          </button>
        </div>
      </div>

      {/* Lista de conductores */}
      {filteredDrivers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Car className="w-16 h-16 mx-auto text-gray-300" />
          <p className="mt-4 text-gray-500">No se encontraron conductores</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDrivers.map((driver) => (
            <DriverCard key={driver.id} driver={driver} />
          ))}
        </div>
      )}
    </div>
  );
}
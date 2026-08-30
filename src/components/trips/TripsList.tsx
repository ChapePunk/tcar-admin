import { useEffect, useState } from 'react';
import { useTripsStore } from '../../stores/trips.store';
import { TripCard } from './TripCard';
import { Search, Route } from 'lucide-react';

export function TripsList() {
  const { activeTrips, subscribeToTrips } = useTripsStore();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToTrips();
    return () => unsubscribe();
  }, []);

  const filteredTrips = activeTrips.filter(trip => 
    trip.usuarioNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.destino.direccion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trip.origen.direccion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Viajes</h1>
          <p className="text-gray-500">Solicitudes que están buscando conductor.</p>
        </div>
        <span className="text-sm text-gray-500">
          {activeTrips.length} viajes disponibles
        </span>
      </div>

      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar por usuario, origen o destino..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Lista */}
      {filteredTrips.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Route className="w-16 h-16 mx-auto text-gray-300" />
          <p className="mt-4 text-gray-500">No hay viajes en búsqueda</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      )}
    </div>
  );
}
import { Trip } from '../../types/trip.types';
import { MapPin, Flag, User, DollarSign } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

interface TripCardProps {
  trip: Trip;
}

export function TripCard({ trip }: TripCardProps) {
  const openMaps = (lat: number, lon: number) => {
    window.open(`https://www.google.com/maps?q=${lat},${lon}`, '_blank');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      {/* Usuario */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
            {trip.usuarioNombre.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{trip.usuarioNombre}</h3>
            <span className="text-xs text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">
              Buscando conductor
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-green-600 font-bold">
          <DollarSign className="w-4 h-4" />
          {formatCurrency(trip.tarifaEstimada)}
        </div>
      </div>

      {/* Origen */}
      <div className="flex items-start gap-3 text-sm text-gray-600 mb-2">
        <MapPin className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-medium text-gray-500">Origen:</span>
          <span className="ml-1">{trip.origen.direccion}</span>
          <button
            onClick={() => openMaps(trip.origen.lat, trip.origen.lon)}
            className="ml-2 text-xs text-primary-500 hover:underline"
          >
            [Mapa]
          </button>
        </div>
      </div>

      {/* Destino */}
      <div className="flex items-start gap-3 text-sm text-gray-600">
        <Flag className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-medium text-gray-500">Destino:</span>
          <span className="ml-1">{trip.destino.direccion}</span>
          <button
            onClick={() => openMaps(trip.destino.lat, trip.destino.lon)}
            className="ml-2 text-xs text-primary-500 hover:underline"
          >
            [Mapa]
          </button>
        </div>
      </div>
    </div>
  );
}
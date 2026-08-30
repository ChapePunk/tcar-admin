import { Driver } from '../../types/driver.types';
import { MapPin, Phone, Car, CreditCard } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';

interface DriverCardProps {
  driver: Driver;
}

export function DriverCard({ driver }: DriverCardProps) {
  const isAvailable = driver.disponible && !driver.bloqueadoPorSaldo;
  const hasDebt = driver.saldoPendiente > 0;

  const openMaps = () => {
    if (driver.ubicacion) {
      window.open(
        `https://www.google.com/maps?q=${driver.ubicacion.latitude},${driver.ubicacion.longitude}`,
        '_blank'
      );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-xl">
            {driver.nombre.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{driver.nombre}</h3>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                isAvailable 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${
                  isAvailable ? 'bg-green-500' : 'bg-red-500'
                }`} />
                {isAvailable ? 'Disponible' : driver.bloqueadoPorSaldo ? 'Bloqueado' : 'No disponible'}
              </span>
            </div>
          </div>
        </div>
        {driver.ubicacion && (
          <button
            onClick={openMaps}
            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            title="Ver ubicación"
          >
            <MapPin className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Información */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{driver.telefono || 'Sin teléfono'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Car className="w-4 h-4 text-gray-400" />
          <span>
            {driver.vehiculoMarca} {driver.vehiculoModelo} • {driver.vehiculoPlacas || 'Sin placas'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CreditCard className="w-4 h-4 text-gray-400" />
          <span className={hasDebt ? 'text-yellow-600 font-medium' : 'text-gray-600'}>
            Saldo: {formatCurrency(driver.saldoPendiente)}
          </span>
        </div>
      </div>

      {/* Acciones */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
        {driver.bloqueadoPorSaldo ? (
          <button className="flex-1 px-3 py-2 text-sm font-medium text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors">
            Desbloquear
          </button>
        ) : (
          <button className="flex-1 px-3 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors">
            Bloquear
          </button>
        )}
        {driver.saldoPendiente > 0 && (
          <button className="flex-1 px-3 py-2 text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-lg transition-colors">
            Cobrar
          </button>
        )}
      </div>
    </div>
  );
}
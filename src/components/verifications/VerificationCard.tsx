import { useState } from 'react';
import { Driver } from '../../types/driver.types';
import { db } from '../../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { Image, Check, X, Phone, Car, IdCard, MapPin } from 'lucide-react';

interface VerificationCardProps {
  driver: Driver;
}

export function VerificationCard({ driver }: VerificationCardProps) {
  const [loading, setLoading] = useState(false);
  const [showPhotos, setShowPhotos] = useState(false);

  const handleAprobar = async () => {
    if (!confirm(`¿Aprobar a ${driver.nombre} ${driver.apellido || ''}?`)) return;

    setLoading(true);
    try {
      await updateDoc(doc(db, 'drivers', driver.id), {
        estatus: 'aprobado'
      });
      toast.success(`${driver.nombre} aprobado correctamente`);
    } catch (error) {
      console.error(error);
      toast.error('Error al aprobar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
            {driver.nombre.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{driver.nombre} {driver.apellido}</h3>
            <p className="text-sm text-gray-500">{driver.email}</p>
          </div>
        </div>
        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
          Pendiente
        </span>
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{driver.telefono || 'Sin teléfono'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <IdCard className="w-4 h-4 text-gray-400" />
          <span>Licencia: {driver.tipoLicencia || 'N/A'} · Edad: {driver.edad || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Car className="w-4 h-4 text-gray-400" />
          <span>{driver.vehiculoMarca} {driver.vehiculoModelo} ({driver.vehiculoAnio})</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span>Placas: {driver.vehiculoPlacas || 'N/A'}</span>
        </div>
      </div>

      {/* Botones */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
        <button
          onClick={() => setShowPhotos(!showPhotos)}
          className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
        >
          <Image className="w-4 h-4" />
          Ver fotos
        </button>
        <button
          onClick={handleAprobar}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Check className="w-4 h-4" />
              Aprobar
            </>
          )}
        </button>
      </div>

      {/* Fotos */}
      {showPhotos && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Foto de perfil</p>
              {driver.fotoUrl ? (
                <img
                  src={driver.fotoUrl}
                  alt="Perfil"
                  className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=Sin+foto';
                  }}
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                  Sin foto
                </div>
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Foto de licencia</p>
              {driver.fotoLicenciaUrl ? (
                <img
                  src={driver.fotoLicenciaUrl}
                  alt="Licencia"
                  className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=Sin+foto';
                  }}
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                  Sin foto
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
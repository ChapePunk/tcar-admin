import { useState } from 'react';
import { db } from '../../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'react-hot-toast';
import { Rocket, User, MapPin, DollarSign } from 'lucide-react';

export function CreateTrip() {
  const [userName, setUserName] = useState('Héctor');
  const [destino, setDestino] = useState('Avenida Central');
  const [tarifa, setTarifa] = useState(138.75);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userName.trim() || !destino.trim()) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'trips'), {
        usuarioNombre: userName.trim(),
        destino: {
          direccion: destino.trim(),
          lat: 20.402086,
          lon: -99.982918
        },
        origen: {
          direccion: 'Mi ubicación actual',
          lat: 20.4952212,
          lon: -100.0297002
        },
        estatus: 'buscando',
        tarifaEstimada: tarifa,
        userId: 'q6SIcepM7RN9zpdhRwYXkBOa8K72',
        creadoEn: serverTimestamp()
      });

      toast.success('Viaje creado correctamente');
      // Resetear formulario
      setUserName('Héctor');
      setDestino('Avenida Central');
      setTarifa(138.75);
    } catch (error) {
      console.error(error);
      toast.error('No fue posible crear el viaje');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Nuevo viaje</h1>
        <p className="text-gray-500">Crea manualmente una solicitud.</p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <User className="w-4 h-4 inline mr-1" />
            Nombre del usuario
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Nombre del usuario"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <DollarSign className="w-4 h-4 inline mr-1" />
            Tarifa estimada
          </label>
          <input
            type="number"
            step="0.01"
            value={tarifa}
            onChange={(e) => setTarifa(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <MapPin className="w-4 h-4 inline mr-1" />
            Destino
          </label>
          <input
            type="text"
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Dirección del destino"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <MapPin className="w-4 h-4 inline mr-1" />
            Origen
          </label>
          <input
            type="text"
            value="Mi ubicación actual"
            disabled
            className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              Crear viaje
            </>
          )}
        </button>
      </form>
    </div>
  );
}
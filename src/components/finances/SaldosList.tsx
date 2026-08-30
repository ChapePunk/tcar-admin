import { useEffect, useState } from 'react';
import { useDriversStore } from '../../stores/drivers.store';
import { formatCurrency } from '../../utils/helpers';
import { Wallet, Users, DollarSign, Lock, Unlock, HandCoins } from 'lucide-react';
import { db } from '../../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { toast } from 'react-hot-toast';

export function SaldosList() {
  const { drivers, totalDebt, subscribeToDrivers } = useDriversStore();
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToDrivers();
    return () => unsubscribe();
  }, []);

  const driversWithDebt = drivers.filter(d => d.saldoPendiente > 0);
  const sortedDrivers = [...driversWithDebt].sort((a, b) => b.saldoPendiente - a.saldoPendiente);

  const handleCobrar = async (driverId: string, nombre: string, saldo: number) => {
    if (!confirm(`¿Cobrar $${saldo.toFixed(2)} a ${nombre}?`)) return;

    setLoading(driverId);
    try {
      await updateDoc(doc(db, 'drivers', driverId), {
        saldoPendiente: 0,
        ultimaLiquidacion: new Date()
      });
      toast.success(`Se cobraron $${saldo.toFixed(2)} a ${nombre}`);
    } catch (error) {
      console.error(error);
      toast.error('Error al cobrar');
    } finally {
      setLoading(null);
    }
  };

  const handleBloquear = async (driverId: string, nombre: string, actualmenteBloqueado: boolean) => {
    const nuevoEstado = !actualmenteBloqueado;
    const mensaje = nuevoEstado ? `¿Bloquear a ${nombre}?` : `¿Desbloquear a ${nombre}?`;
    
    if (!confirm(mensaje)) return;

    setLoading(driverId);
    try {
      await updateDoc(doc(db, 'drivers', driverId), {
        bloqueadoPorSaldo: nuevoEstado
      });
      toast.success(nuevoEstado ? `${nombre} bloqueado` : `${nombre} desbloqueado`);
    } catch (error) {
      console.error(error);
      toast.error('Error al cambiar bloqueo');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Control de saldos</h1>
          <p className="text-gray-500">Todos los conductores y sus saldos pendientes.</p>
        </div>
      </div>

      {/* Total */}
      <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-200 rounded-xl">
            <Wallet className="w-6 h-6 text-yellow-700" />
          </div>
          <div>
            <p className="text-sm text-yellow-700 font-medium">Total pendiente de cobro</p>
            <h2 className="text-3xl font-bold text-yellow-800">{formatCurrency(totalDebt)}</h2>
          </div>
        </div>
      </div>

      {/* Lista */}
      {sortedDrivers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <Users className="w-16 h-16 mx-auto text-gray-300" />
          <p className="mt-4 text-gray-500">No hay conductores con saldo pendiente</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conductor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehículo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Saldo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sortedDrivers.map((driver) => (
                  <tr key={driver.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold text-sm">
                          {driver.nombre.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{driver.nombre}</p>
                          <p className="text-sm text-gray-500">{driver.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {driver.vehiculoMarca} {driver.vehiculoModelo}
                      <br />
                      <span className="text-xs text-gray-400">{driver.vehiculoPlacas}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-yellow-600">
                        {formatCurrency(driver.saldoPendiente)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {driver.bloqueadoPorSaldo ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                          <Lock className="w-3 h-3" />
                          Bloqueado
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          <Unlock className="w-3 h-3" />
                          Activo
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleCobrar(driver.id, driver.nombre, driver.saldoPendiente)}
                          disabled={loading === driver.id}
                          className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
                        >
                          {loading === driver.id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              <HandCoins className="w-3 h-3" />
                              Cobrar
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleBloquear(driver.id, driver.nombre, driver.bloqueadoPorSaldo)}
                          disabled={loading === driver.id}
                          className={`flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 ${
                            driver.bloqueadoPorSaldo
                              ? 'bg-gray-500 text-white hover:bg-gray-600'
                              : 'bg-red-500 text-white hover:bg-red-600'
                          }`}
                        >
                          {driver.bloqueadoPorSaldo ? (
                            <>
                              <Unlock className="w-3 h-3" />
                              Desbloquear
                            </>
                          ) : (
                            <>
                              <Lock className="w-3 h-3" />
                              Bloquear
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
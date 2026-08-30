import { useEffect, useState } from 'react';
import { useConfigStore } from '../../stores/config.store';
import { toast } from 'react-hot-toast';
import { Save, Settings, DollarSign, Clock, Percent, Coins } from 'lucide-react';

export function ConfigScreen() {
  const { config, loading, loadConfig, updateConfig } = useConfigStore();
  const [formData, setFormData] = useState({
    costoPorKm: 0,
    costoPorMinuto: 0,
    porcentajeRecargo: 0,
    tarifaBase: 0
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadConfig();
  }, []);

  useEffect(() => {
    if (config) {
      setFormData({
        costoPorKm: config.costoPorKm || 0,
        costoPorMinuto: config.costoPorMinuto || 0,
        porcentajeRecargo: config.porcentajeRecargo || 0,
        tarifaBase: config.tarifaBase || 0
      });
    }
  }, [config]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateConfig(formData);
      toast.success('Tarifas actualizadas correctamente');
    } catch (error) {
      console.error(error);
      toast.error('Error al guardar configuración');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500">Cargando configuración...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
        <p className="text-gray-500">Administra las tarifas del servicio.</p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-5">
        <div className="flex items-center gap-2 pb-4 border-b border-gray-200">
          <Settings className="w-5 h-5 text-primary-500" />
          <h2 className="text-lg font-semibold text-gray-900">Tarifas</h2>
          <span className="text-xs text-gray-400 ml-auto">Configuración general</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <DollarSign className="w-4 h-4 inline mr-1" />
              Costo por km
            </label>
            <input
              type="number"
              name="costoPorKm"
              value={formData.costoPorKm}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Clock className="w-4 h-4 inline mr-1" />
              Costo por minuto
            </label>
            <input
              type="number"
              name="costoPorMinuto"
              value={formData.costoPorMinuto}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Percent className="w-4 h-4 inline mr-1" />
              Porcentaje de recargo
            </label>
            <input
              type="number"
              name="porcentajeRecargo"
              value={formData.porcentajeRecargo}
              onChange={handleChange}
              step="0.01"
              min="0"
              max="100"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Coins className="w-4 h-4 inline mr-1" />
              Tarifa base
            </label>
            <input
              type="number"
              name="tarifaBase"
              value={formData.tarifaBase}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Save className="w-5 h-5" />
              Guardar cambios
            </>
          )}
        </button>
      </form>
    </div>
  );
}
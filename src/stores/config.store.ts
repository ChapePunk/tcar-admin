import { create } from 'zustand';
import { Config } from '../types/config.types';
import { db } from '../services/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

interface ConfigStore {
  config: Config | null;
  loading: boolean;
  loadConfig: () => Promise<void>;
  updateConfig: (newConfig: Config) => Promise<void>;
}

export const useConfigStore = create<ConfigStore>((set) => ({
  config: null,
  loading: true,
  loadConfig: async () => {
    try {
      const docRef = doc(db, 'config', 'tarifas');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        set({ config: docSnap.data() as Config, loading: false });
      } else {
        // Configuración por defecto
        const defaultConfig: Config = {
          costoPorKm: 6,
          costoPorMinuto: 1.5,
          porcentajeRecargo: 10,
          tarifaBase: 12
        };
        set({ config: defaultConfig, loading: false });
      }
    } catch (error) {
      console.error('Error loading config:', error);
      set({ loading: false });
    }
  },
  updateConfig: async (newConfig: Config) => {
    try {
      const docRef = doc(db, 'config', 'tarifas');
      await updateDoc(docRef, newConfig as any);
      set({ config: newConfig });
    } catch (error) {
      console.error('Error updating config:', error);
      throw error;
    }
  },
}));
import { create } from 'zustand';
import { Driver } from '../types/driver.types';
import { db } from '../services/firebase';
import { collection, onSnapshot } from 'firebase/firestore';

interface DriversStore {
  drivers: Driver[];
  availableDrivers: Driver[];
  pendingDrivers: Driver[];
  loading: boolean;
  totalDebt: number;
  setDrivers: (drivers: Driver[]) => void;
  subscribeToDrivers: () => () => void;
}

export const useDriversStore = create<DriversStore>((set) => ({
  drivers: [],
  availableDrivers: [],
  pendingDrivers: [],
  loading: true,
  totalDebt: 0,
  setDrivers: (drivers) => {
    const totalDebt = drivers.reduce((sum, d) => sum + (d.saldoPendiente || 0), 0);
    set({
      drivers,
      availableDrivers: drivers.filter(d => d.disponible && !d.bloqueadoPorSaldo),
      pendingDrivers: drivers.filter(d => d.estatus === 'pendiente_verificacion'),
      totalDebt,
      loading: false,
    });
  },
  subscribeToDrivers: () => {
    const unsubscribe = onSnapshot(collection(db, 'drivers'), (snapshot) => {
      const drivers = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Driver[];
      useDriversStore.getState().setDrivers(drivers);
    });
    return unsubscribe;
  },
}));
import { create } from 'zustand';
import { Trip } from '../types/trip.types';
import { db } from '../services/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';

interface TripsStore {
  trips: Trip[];
  activeTrips: Trip[];
  loading: boolean;
  setTrips: (trips: Trip[]) => void;
  subscribeToTrips: () => () => void;
}

export const useTripsStore = create<TripsStore>((set) => ({
  trips: [],
  activeTrips: [],
  loading: true,
  setTrips: (trips) => {
    set({
      trips,
      activeTrips: trips.filter(t => t.estatus === 'buscando'),
      loading: false,
    });
  },
  subscribeToTrips: () => {
    const q = query(
      collection(db, 'trips'),
      where('estatus', 'in', ['buscando', 'aceptado', 'en_curso'])
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const trips = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Trip[];
      useTripsStore.getState().setTrips(trips);
    });
    return unsubscribe;
  },
}));
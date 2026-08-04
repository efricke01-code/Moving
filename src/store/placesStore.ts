import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import type { Place } from '../types';

interface PlacesState {
  places: Place[];
  addPlace: (place: Omit<Place, 'id' | 'createdAt'>) => void;
  updatePlace: (id: string, place: Partial<Place>) => void;
  removePlace: (id: string) => void;
}

export const usePlacesStore = create<PlacesState>()(
  persist(
    (set) => ({
      places: [],
      addPlace: (place) =>
        set((state) => ({
          places: [
            ...state.places,
            { ...place, id: uuid(), createdAt: new Date().toISOString() },
          ],
        })),
      updatePlace: (id, updates) =>
        set((state) => ({
          places: state.places.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      removePlace: (id) =>
        set((state) => ({ places: state.places.filter((p) => p.id !== id) })),
    }),
    { name: 'moving-app-places' },
  ),
);

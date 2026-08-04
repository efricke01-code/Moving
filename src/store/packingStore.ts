import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import type { PackingBox } from '../types';

interface PackingState {
  boxes: PackingBox[];
  addBox: (box: Omit<PackingBox, 'id' | 'createdAt'>) => void;
  updateBox: (id: string, box: Partial<PackingBox>) => void;
  removeBox: (id: string) => void;
  togglePacked: (id: string) => void;
}

export const usePackingStore = create<PackingState>()(
  persist(
    (set) => ({
      boxes: [],
      addBox: (box) =>
        set((state) => ({
          boxes: [
            ...state.boxes,
            { ...box, id: uuid(), createdAt: new Date().toISOString() },
          ],
        })),
      updateBox: (id, updates) =>
        set((state) => ({
          boxes: state.boxes.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        })),
      removeBox: (id) =>
        set((state) => ({ boxes: state.boxes.filter((b) => b.id !== id) })),
      togglePacked: (id) =>
        set((state) => ({
          boxes: state.boxes.map((b) => (b.id === id ? { ...b, packed: !b.packed } : b)),
        })),
    }),
    { name: 'moving-app-packing' },
  ),
);

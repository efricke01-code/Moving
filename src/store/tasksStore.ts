import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import type { ForgottenTask } from '../types';
import { defaultForgottenTasks } from './defaultForgottenTasks';

interface TasksState {
  tasks: ForgottenTask[];
  addTask: (task: Omit<ForgottenTask, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, task: Partial<ForgottenTask>) => void;
  removeTask: (id: string) => void;
  toggleDone: (id: string) => void;
  resetDefaults: () => void;
}

function buildDefaults(): ForgottenTask[] {
  return defaultForgottenTasks.map((t) => ({
    id: uuid(),
    title: t.title,
    category: t.category,
    dueDate: null,
    done: false,
    notes: '',
    custom: false,
    createdAt: new Date().toISOString(),
  }));
}

export const useTasksStore = create<TasksState>()(
  persist(
    (set) => ({
      tasks: buildDefaults(),
      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            { ...task, id: uuid(), createdAt: new Date().toISOString() },
          ],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),
      removeTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),
      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),
      resetDefaults: () =>
        set((state) => ({
          tasks: [...state.tasks.filter((t) => t.custom), ...buildDefaults()],
        })),
    }),
    { name: 'moving-app-tasks' },
  ),
);

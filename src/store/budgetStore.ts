import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import type { BudgetOption, BudgetExpense } from '../types';

interface BudgetState {
  options: BudgetOption[];
  expenses: BudgetExpense[];
  totalBudget: number;
  setTotalBudget: (amount: number) => void;
  addOption: (option: Omit<BudgetOption, 'id' | 'createdAt'>) => void;
  updateOption: (id: string, option: Partial<BudgetOption>) => void;
  removeOption: (id: string) => void;
  selectOption: (id: string) => void;
  addExpense: (expense: Omit<BudgetExpense, 'id' | 'createdAt'>) => void;
  updateExpense: (id: string, expense: Partial<BudgetExpense>) => void;
  removeExpense: (id: string) => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      options: [],
      expenses: [],
      totalBudget: 0,
      setTotalBudget: (amount) => set({ totalBudget: amount }),
      addOption: (option) =>
        set((state) => ({
          options: [
            ...state.options,
            { ...option, id: uuid(), createdAt: new Date().toISOString() },
          ],
        })),
      updateOption: (id, updates) =>
        set((state) => ({
          options: state.options.map((o) => (o.id === id ? { ...o, ...updates } : o)),
        })),
      removeOption: (id) =>
        set((state) => ({ options: state.options.filter((o) => o.id !== id) })),
      selectOption: (id) =>
        set((state) => ({
          options: state.options.map((o) => ({ ...o, selected: o.id === id })),
        })),
      addExpense: (expense) =>
        set((state) => ({
          expenses: [
            ...state.expenses,
            { ...expense, id: uuid(), createdAt: new Date().toISOString() },
          ],
        })),
      updateExpense: (id, updates) =>
        set((state) => ({
          expenses: state.expenses.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),
      removeExpense: (id) =>
        set((state) => ({ expenses: state.expenses.filter((e) => e.id !== id) })),
    }),
    { name: 'moving-app-budget' },
  ),
);

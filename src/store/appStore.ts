import { expenseService, exchangeService, incomeService } from '@lib/supabaseService';
import type { User } from '@supabase/supabase-js';
import { create } from 'zustand';
import type { Exchange, Expense, Income } from '../types';

interface AppState {
  expenses: Expense[];
  exchanges: Exchange[];
  incomes: Income[];
  activeTab: 'summary' | 'expenses' | 'exchanges' | 'incomes';
  user: User | null;
  loading: boolean;

  // Auth actions
  setUser: (user: User | null) => void;
  loadUserData: () => Promise<void>;

  // Expense actions
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;

  // Exchange actions
  addExchange: (exchange: Omit<Exchange, 'id'>) => Promise<void>;
  deleteExchange: (id: string) => Promise<void>;

  // Income actions
  addIncome: (income: Omit<Income, 'id'>) => Promise<void>;
  deleteIncome: (id: string) => Promise<void>;

  // Tab actions
  setActiveTab: (tab: 'summary' | 'expenses' | 'exchanges' | 'incomes') => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  expenses: [],
  exchanges: [],
  incomes: [],
  activeTab: 'summary',
  user: null,
  loading: false,

  setUser: (user) => set({ user }),

  loadUserData: async () => {
    const { user } = get();
    if (!user) {
      set({ expenses: [], exchanges: [], incomes: [] });
      return;
    }

    set({ loading: true });
    try {
      const [expenses, exchanges, incomes] = await Promise.all([
        expenseService.getAll(user.id),
        exchangeService.getAll(user.id),
        incomeService.getAll(user.id),
      ]);

      set({
        expenses,
        exchanges,
        incomes,
        loading: false,
      });
    } catch (error) {
      console.error('Error loading user data:', error);
      set({ loading: false });
    }
  },

  addExpense: async (expense: Omit<Expense, 'id'>) => {
    const { user } = get();
    if (!user) return;

    try {
      const data = await expenseService.add(user.id, expense);
      set((state) => ({
        expenses: [...state.expenses, data],
      }));
    } catch (error) {
      console.error('Error adding expense:', error);
      throw error;
    }
  },

  deleteExpense: async (id: string) => {
    const { user } = get();
    if (!user) return;

    try {
      await expenseService.delete(user.id, id);
      set((state) => ({
        expenses: state.expenses.filter((e) => e.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting expense:', error);
      throw error;
    }
  },

  addExchange: async (exchange: Omit<Exchange, 'id'>) => {
    const { user } = get();
    if (!user) return;

    try {
      const data = await exchangeService.add(user.id, exchange);
      set((state) => ({
        exchanges: [...state.exchanges, data],
      }));
    } catch (error) {
      console.error('Error adding exchange:', error);
      throw error;
    }
  },

  deleteExchange: async (id: string) => {
    const { user } = get();
    if (!user) return;

    try {
      await exchangeService.delete(user.id, id);
      set((state) => ({
        exchanges: state.exchanges.filter((e) => e.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting exchange:', error);
      throw error;
    }
  },

  addIncome: async (income: Omit<Income, 'id'>) => {
    const { user } = get();
    if (!user) return;

    try {
      const data = await incomeService.add(user.id, income);
      set((state) => ({
        incomes: [...state.incomes, data],
      }));
    } catch (error) {
      console.error('Error adding income:', error);
      throw error;
    }
  },

  deleteIncome: async (id: string) => {
    const { user } = get();
    if (!user) return;

    try {
      await incomeService.delete(user.id, id);
      set((state) => ({
        incomes: state.incomes.filter((i) => i.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting income:', error);
      throw error;
    }
  },

  setActiveTab: (tab) => set({ activeTab: tab }),
}));

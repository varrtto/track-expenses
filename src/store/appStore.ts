import { supabase } from '@lib/supabase';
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
      // Load expenses
      const { data: expensesData, error: expensesError } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (expensesError) throw expensesError;

      // Load exchanges
      const { data: exchangesData, error: exchangesError } = await supabase
        .from('exchanges')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (exchangesError) throw exchangesError;

      // Load incomes
      const { data: incomesData, error: incomesError } = await supabase
        .from('incomes')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (incomesError) throw incomesError;

      // Convert snake_case from database to camelCase for TypeScript interfaces
      const convertedExchanges = (exchangesData || []).map((ex: {
        id: string;
        date: string;
        from_amount: number;
        to_amount: number;
        rate: number;
        notes?: string | null;
      }) => ({
        id: ex.id,
        date: ex.date,
        fromAmount: ex.from_amount,
        toAmount: ex.to_amount,
        rate: ex.rate,
        notes: ex.notes || undefined,
      }));

      set({
        expenses: expensesData || [],
        exchanges: convertedExchanges,
        incomes: incomesData || [],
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
      const { data, error } = await supabase
        .from('expenses')
        .insert({
          ...expense,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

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
      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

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
      const { data, error } = await supabase
        .from('exchanges')
        .insert({
          date: exchange.date,
          from_amount: exchange.fromAmount,
          to_amount: exchange.toAmount,
          rate: exchange.rate,
          notes: exchange.notes,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      // Convert snake_case to camelCase
      const convertedExchange: Exchange = {
        id: data.id,
        date: data.date,
        fromAmount: data.from_amount,
        toAmount: data.to_amount,
        rate: data.rate,
        notes: data.notes || undefined,
      };

      set((state) => ({
        exchanges: [...state.exchanges, convertedExchange],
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
      const { error } = await supabase
        .from('exchanges')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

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
      const { data, error } = await supabase
        .from('incomes')
        .insert({
          ...income,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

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
      const { error } = await supabase
        .from('incomes')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;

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

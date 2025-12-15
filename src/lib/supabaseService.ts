import { supabase } from './supabase';
import type { Exchange, Expense, Income } from '@types';

// Auth service functions
export const authService = {
  signUp: async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    return { error };
  },

  signIn: async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  },

  signOut: async () => {
    await supabase.auth.signOut();
  },

  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  onAuthStateChange: (callback: (session: any) => void) => {
    return supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
  },
};

// Expense service functions
export const expenseService = {
  getAll: async (userId: string): Promise<Expense[]> => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  add: async (userId: string, expense: Omit<Expense, 'id'>): Promise<Expense> => {
    const { data, error } = await supabase
      .from('expenses')
      .insert({
        ...expense,
        user_id: userId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (userId: string, id: string): Promise<void> => {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;
  },
};

// Exchange service functions
export const exchangeService = {
  getAll: async (userId: string): Promise<Exchange[]> => {
    const { data, error } = await supabase
      .from('exchanges')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;

    // Convert snake_case to camelCase
    return (data || []).map((ex: {
      id: string;
      date: string;
      from_amount: number;
      to_amount: number;
      rate: number;
      notes?: string | null;
    }): Exchange => ({
      id: ex.id,
      date: ex.date,
      fromAmount: ex.from_amount,
      toAmount: ex.to_amount,
      rate: ex.rate,
      notes: ex.notes || undefined,
    }));
  },

  add: async (userId: string, exchange: Omit<Exchange, 'id'>): Promise<Exchange> => {
    const { data, error } = await supabase
      .from('exchanges')
      .insert({
        date: exchange.date,
        from_amount: exchange.fromAmount,
        to_amount: exchange.toAmount,
        rate: exchange.rate,
        notes: exchange.notes,
        user_id: userId,
      })
      .select()
      .single();

    if (error) throw error;

    // Convert snake_case to camelCase
    return {
      id: data.id,
      date: data.date,
      fromAmount: data.from_amount,
      toAmount: data.to_amount,
      rate: data.rate,
      notes: data.notes || undefined,
    };
  },

  delete: async (userId: string, id: string): Promise<void> => {
    const { error } = await supabase
      .from('exchanges')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;
  },
};

// Income service functions
export const incomeService = {
  getAll: async (userId: string): Promise<Income[]> => {
    const { data, error } = await supabase
      .from('incomes')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  add: async (userId: string, income: Omit<Income, 'id'>): Promise<Income> => {
    const { data, error } = await supabase
      .from('incomes')
      .insert({
        ...income,
        user_id: userId,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (userId: string, id: string): Promise<void> => {
    const { error } = await supabase
      .from('incomes')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) throw error;
  },
};


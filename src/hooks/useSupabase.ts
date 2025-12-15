import { authService, expenseService, exchangeService, incomeService } from '@lib/supabaseService';
import type { User, Session, AuthError } from '@supabase/supabase-js';
import { useEffect, useState, useCallback } from 'react';
import type { Exchange, Expense, Income } from '@types';

interface UseSupabaseReturn {
  // Auth state
  user: User | null;
  session: Session | null;
  loading: boolean;

  // Auth methods
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  getSession: () => Promise<Session | null>;

  // Expense methods
  getExpenses: (userId: string) => Promise<Expense[]>;
  addExpense: (userId: string, expense: Omit<Expense, 'id'>) => Promise<Expense>;
  deleteExpense: (userId: string, id: string) => Promise<void>;

  // Exchange methods
  getExchanges: (userId: string) => Promise<Exchange[]>;
  addExchange: (userId: string, exchange: Omit<Exchange, 'id'>) => Promise<Exchange>;
  deleteExchange: (userId: string, id: string) => Promise<void>;

  // Income methods
  getIncomes: (userId: string) => Promise<Income[]>;
  addIncome: (userId: string, income: Omit<Income, 'id'>) => Promise<Income>;
  deleteIncome: (userId: string, id: string) => Promise<void>;
}

export function useSupabase(): UseSupabaseReturn {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      try {
        const currentSession = await authService.getSession();
        if (mounted) {
          setSession(currentSession);
          setUser(currentSession?.user ?? null);
        }
      } catch (error) {
        console.error('Error getting session:', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = authService.onAuthStateChange((newSession) => {
      if (mounted) {
        setSession(newSession);
        setUser(newSession?.user ?? null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Auth methods
  const signUp = useCallback(async (email: string, password: string) => {
    return authService.signUp(email, password);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    return authService.signIn(email, password);
  }, []);

  const signOut = useCallback(async () => {
    await authService.signOut();
    setUser(null);
    setSession(null);
  }, []);

  const getSession = useCallback(async () => {
    return authService.getSession();
  }, []);

  // Expense methods
  const getExpenses = useCallback(async (userId: string): Promise<Expense[]> => {
    return expenseService.getAll(userId);
  }, []);

  const addExpense = useCallback(async (userId: string, expense: Omit<Expense, 'id'>): Promise<Expense> => {
    return expenseService.add(userId, expense);
  }, []);

  const deleteExpense = useCallback(async (userId: string, id: string): Promise<void> => {
    return expenseService.delete(userId, id);
  }, []);

  // Exchange methods
  const getExchanges = useCallback(async (userId: string): Promise<Exchange[]> => {
    return exchangeService.getAll(userId);
  }, []);

  const addExchange = useCallback(async (userId: string, exchange: Omit<Exchange, 'id'>): Promise<Exchange> => {
    return exchangeService.add(userId, exchange);
  }, []);

  const deleteExchange = useCallback(async (userId: string, id: string): Promise<void> => {
    return exchangeService.delete(userId, id);
  }, []);

  // Income methods
  const getIncomes = useCallback(async (userId: string): Promise<Income[]> => {
    return incomeService.getAll(userId);
  }, []);

  const addIncome = useCallback(async (userId: string, income: Omit<Income, 'id'>): Promise<Income> => {
    return incomeService.add(userId, income);
  }, []);

  const deleteIncome = useCallback(async (userId: string, id: string): Promise<void> => {
    return incomeService.delete(userId, id);
  }, []);

  return {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    getSession,
    getExpenses,
    addExpense,
    deleteExpense,
    getExchanges,
    addExchange,
    deleteExchange,
    getIncomes,
    addIncome,
    deleteIncome,
  };
}


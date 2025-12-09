import Auth from '@components/Auth';
import ExchangeForm from '@components/ExchangeForm';
import ExchangeList from '@components/ExchangeList';
import ExpenseForm from '@components/ExpenseForm';
import ExpenseList from '@components/ExpenseList';
import IncomeForm from '@components/IncomeForm';
import IncomeList from '@components/IncomeList';
import Navigation from '@components/Navigation';
import Summary from '@components/Summary';
import UserMenu from '@components/UserMenu/UserMenu';
import { supabase } from '@lib/supabase';
import { useAppStore } from '@store/appStore';
import type { Session } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import styles from './App.module.css';
import './styles/globals.css';

function App() {
  const activeTab = useAppStore((state) => state.activeTab);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);
  const loadUserData = useAppStore((state) => state.loadUserData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }: { data: { session: Session | null } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadUserData();
      }
    });

    return () => subscription.unsubscribe();
  }, [setUser, loadUserData]);

  useEffect(() => {
    if (user) {
      loadUserData();
    }
  }, [user, loadUserData]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="app">
        <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app">
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1>💰 Gestor de Gastos</h1>
            <p>Gestiona tus gastos, ingresos y cambios de moneda</p>
          </div>
        </header>
        <main className="main">
          <Auth />
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1>💰 Gestor de Gastos</h1>
          <p>Gestiona tus gastos, ingresos y cambios de moneda</p>
        </div>
        <UserMenu email={user.email ?? ''} onLogout={handleLogout} />
      </header>

      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="main">
        {activeTab === 'summary' && (
          <div className="tab-content">
            <Summary />
          </div>
        )}

        {activeTab === 'expenses' && (
          <div className="tab-content">
            <ExpenseForm />
            <ExpenseList />
          </div>
        )}

        {activeTab === 'exchanges' && (
          <div className="tab-content">
            <ExchangeForm />
            <ExchangeList />
          </div>
        )}

        {activeTab === 'incomes' && (
          <div className="tab-content">
            <IncomeForm />
            <IncomeList />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

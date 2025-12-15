import { Toast } from '@base-ui/react/toast';
import Auth from '@components/Auth';
import ExchangeForm from '@components/ExchangeForm';
import ExchangeList from '@components/ExchangeList';
import ExpenseForm from '@components/ExpenseForm';
import ExpenseList from '@components/ExpenseList';
import IncomeForm from '@components/IncomeForm';
import IncomeList from '@components/IncomeList';
import Navigation from '@components/Navigation';
import Spinner from '@components/Spinner';
import Summary from '@components/Summary';
import ToastContainer from '@components/ToastContainer/ToastContainer';
import UserMenu from '@components/UserMenu/UserMenu';
import { useSupabase } from '@hooks/useSupabase';
import { useAppStore } from '@store/appStore';
import { useEffect } from 'react';
import styles from './App.module.css';
import './styles/globals.css';

function App() {
  const activeTab = useAppStore((state) => state.activeTab);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const setUser = useAppStore((state) => state.setUser);
  const loadUserData = useAppStore((state) => state.loadUserData);
  const { user, loading, signOut } = useSupabase();

  useEffect(() => {
    setUser(user);
    if (user) {
      loadUserData();
    }
  }, [user, setUser, loadUserData]);

  const handleLogout = async () => {
    await signOut();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="app">
        <Spinner />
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
    <Toast.Provider timeout={3000} limit={3}>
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
      <ToastContainer />
    </Toast.Provider>
  );
}

export default App;

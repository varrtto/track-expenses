import * as Icons from 'tabler-icons-react';
import styles from './Navigation.module.css';

interface NavigationProps {
  activeTab: 'summary' | 'expenses' | 'exchanges' | 'incomes';
  onTabChange: (tab: 'summary' | 'expenses' | 'exchanges' | 'incomes') => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'summary' as const, label: 'Resumen', icon: Icons.ChartBar },
    { id: 'expenses' as const, label: 'Gastos', icon: Icons.ShoppingCart },
    { id: 'exchanges' as const, label: 'Cambios', icon: Icons.Wallet },
    { id: 'incomes' as const, label: 'Ingresos', icon: Icons.TrendingUp },
  ];

  return (
    <nav className={styles.nav}>
      {tabs.map(tab => {
        const IconComponent = tab.icon;
        return (
          <button
            key={tab.id}
            className={`${styles.btn} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <IconComponent size={20} style={{ marginRight: '0.5rem' }} />
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}

import { Tabs } from '@base-ui/react/tabs';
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
    <Tabs.Root value={activeTab} onValueChange={(newValue) => onTabChange(newValue as typeof activeTab)} className={styles.nav}>
      <Tabs.List className={styles.list}>
        {tabs.map(tab => {
          const IconComponent = tab.icon;
          return (
            <Tabs.Tab
              key={tab.id}
              value={tab.id}
              className={`${styles.btn} ${activeTab === tab.id ? styles.active : ''}`}
            >
              <IconComponent size={20} style={{ marginRight: '0.5rem' }} />
              {tab.label}
            </Tabs.Tab>
          );
        })}
        <Tabs.Indicator className={styles.indicator} />
      </Tabs.List>
    </Tabs.Root>
  );
}

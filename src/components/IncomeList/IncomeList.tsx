import { useState } from 'react';
import { Button } from '@base-ui/react/button';
import { Trash } from 'tabler-icons-react';
import { useAppStore } from '@store/appStore';
import styles from './IncomeList.module.css';

export default function IncomeList() {
  const incomes = useAppStore((state) => state.incomes);
  const deleteIncome = useAppStore((state) => state.deleteIncome);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const sortedIncomes = [...incomes].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteIncome(id);
    } catch (error) {
      console.error('Error deleting income:', error);
      alert('Error al eliminar el ingreso. Por favor intenta de nuevo.');
    } finally {
      setDeletingId(null);
    }
  };

  const usdIncomes = sortedIncomes.filter(i => i.currency === 'USD');
  const arsIncomes = sortedIncomes.filter(i => i.currency === 'ARS');

  const totalUSDIncome = usdIncomes.reduce((sum, i) => sum + i.amount, 0);
  const totalARSIncome = arsIncomes.reduce((sum, i) => sum + i.amount, 0);

  // Group by source and currency
  const bySource = new Map<string, { usd: number; ars: number }>();
  sortedIncomes.forEach(income => {
    const current = bySource.get(income.source) || { usd: 0, ars: 0 };
    if (income.currency === 'USD') {
      current.usd += income.amount;
    } else {
      current.ars += income.amount;
    }
    bySource.set(income.source, current);
  });

  return (
    <div className={styles.container}>
      <h2>Ingresos Registrados ({sortedIncomes.length})</h2>

      {sortedIncomes.length === 0 ? (
        <p className={styles.emptyState}>Sin ingresos registrados aún</p>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <div className={`${styles.statCard} ${styles.highlight}`}>
              <div className={styles.statLabel}>Total USD</div>
              <div className={styles.statValue}>${totalUSDIncome.toFixed(2)}</div>
            </div>
            <div className={`${styles.statCard} ${styles.highlight}`}>
              <div className={styles.statLabel}>Total ARS</div>
              <div className={styles.statValue}>₱{totalARSIncome.toFixed(2)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Fuentes Diferentes</div>
              <div className={styles.statValue}>{bySource.size}</div>
            </div>
          </div>

          <div className={styles.sectionTitle}>Por Fuente</div>
          <div className={styles.breakdown}>
            {Array.from(bySource.entries()).map(([source, amounts]) => (
              <div key={source} className={styles.sourceItem}>
                <div className={styles.sourceName}>{source}</div>
                <div className={styles.sourceAmounts}>
                  {amounts.usd > 0 && <span>${amounts.usd.toFixed(2)}</span>}
                  {amounts.ars > 0 && <span>₱{amounts.ars.toFixed(2)}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.sectionTitle} style={{ marginTop: '2rem' }}>Historial</div>
          <div className={styles.list}>
            {sortedIncomes.map(income => (
              <div key={income.id} className={styles.item}>
                <div className={styles.info}>
                  <div className={styles.header}>
                    <span className={styles.description}>{income.description}</span>
                    <span className={`${styles.amount} ${income.currency === 'USD' ? styles.amountUSD : styles.amountARS}`}>
                      {income.currency === 'USD' ? '$' : '₱'}{income.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.badge}>{income.source}</span>
                    <span className={styles.date}>{new Date(income.date).toLocaleDateString()}</span>
                  </div>
                  {income.notes && (
                    <div className={styles.notes}>
                      {income.notes}
                    </div>
                  )}
                </div>
                <Button
                  onClick={() => handleDelete(income.id)}
                  className={styles.deleteButton}
                  title="Eliminar"
                  disabled={deletingId === income.id}
                >
                  {deletingId === income.id ? '...' : <Trash size={18} />}
                </Button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <div className={styles.totalRow}>
              <strong>Total USD:</strong>
              <strong className={styles.totalAmount}>${totalUSDIncome.toFixed(2)}</strong>
            </div>
            <div className={styles.totalRow}>
              <strong>Total ARS:</strong>
              <strong className={styles.totalAmount}>₱{totalARSIncome.toFixed(2)}</strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

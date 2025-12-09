import { useAppStore } from '@store/appStore';
import type { Expense } from '@types';
import styles from './Summary.module.css';

export default function Summary() {
  const expenses = useAppStore((state) => state.expenses);
  const exchanges = useAppStore((state) => state.exchanges);
  const incomes = useAppStore((state) => state.incomes);
  const usdExpenses = expenses.filter(e => e.currency === 'USD');
  const arsExpenses = expenses.filter(e => e.currency === 'ARS');
  
  const totalUSDSpent = usdExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalARSSpent = arsExpenses.reduce((sum, e) => sum + e.amount, 0);
  
  const totalUSDExchanged = exchanges.reduce((sum, e) => sum + e.fromAmount, 0);
  const totalARSReceived = exchanges.reduce((sum, e) => sum + e.toAmount, 0);
  
  const avgExchangeRate = exchanges.length > 0
    ? exchanges.reduce((sum, e) => sum + e.rate, 0) / exchanges.length
    : 0;

  // Income calculations
  const usdIncomes = incomes.filter(i => i.currency === 'USD');
  const arsIncomes = incomes.filter(i => i.currency === 'ARS');
  const totalUSDIncome = usdIncomes.reduce((sum, i) => sum + i.amount, 0);
  const totalARSIncome = arsIncomes.reduce((sum, i) => sum + i.amount, 0);

  // Calculate remaining balances
  const usdRemaining = Math.max(0, totalUSDExchanged - totalUSDSpent);
  const arsRemaining = Math.max(0, totalARSReceived - totalARSSpent);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h2>📊 Ingresos y Cambios</h2>
        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.highlight}`}>
            <div className={styles.label}>Total Ingresos USD</div>
            <div className={styles.value}>${totalUSDIncome.toFixed(2)}</div>
          </div>
          <div className={`${styles.card} ${styles.highlight}`}>
            <div className={styles.label}>Total Ingresos ARS</div>
            <div className={styles.value}>₱{totalARSIncome.toFixed(2)}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Total Cambiado a ARS</div>
            <div className={styles.value}>${totalUSDExchanged.toFixed(2)}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>USD Disponible</div>
            <div className={styles.value}>${(totalUSDIncome - totalUSDExchanged).toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2>💵 Resumen USD</h2>
        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.highlight}`}>
            <div className={styles.label}>Total USD Cambiados</div>
            <div className={styles.value}>${totalUSDExchanged.toFixed(2)}</div>
          </div>
          <div className={`${styles.card} ${styles.alert}`}>
            <div className={styles.label}>Total USD Gastado</div>
            <div className={styles.value}>${totalUSDSpent.toFixed(2)}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>USD Restante</div>
            <div className={styles.value}>${usdRemaining.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2>🇦🇷 Resumen ARS</h2>
        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.highlight}`}>
            <div className={styles.label}>Total ARS Recibidos</div>
            <div className={styles.value}>₱{totalARSReceived.toFixed(2)}</div>
          </div>
          <div className={`${styles.card} ${styles.alert}`}>
            <div className={styles.label}>Total ARS Gastado</div>
            <div className={styles.value}>₱{totalARSSpent.toFixed(2)}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>ARS Restante</div>
            <div className={styles.value}>₱{arsRemaining.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2>📊 Estadísticas de Cambio</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.label}>Total de Cambios</div>
            <div className={styles.value}>{exchanges.length}</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Tasa Promedio</div>
            <div className={styles.value}>1 USD = {avgExchangeRate.toFixed(2)} ARS</div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Tasa Mínima</div>
            <div className={styles.value}>
              {exchanges.length > 0
                ? `1 USD = ${Math.min(...exchanges.map(e => e.rate)).toFixed(2)} ARS`
                : 'N/A'
              }
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.label}>Tasa Máxima</div>
            <div className={styles.value}>
              {exchanges.length > 0
                ? `1 USD = ${Math.max(...exchanges.map(e => e.rate)).toFixed(2)} ARS`
                : 'N/A'
              }
            </div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2>📈 Gastos por Categoría</h2>
        <CategoryBreakdown expenses={expenses} />
      </div>
    </div>
  );
}

function CategoryBreakdown({ expenses }: { expenses: Expense[] }) {
  const categories = new Map<string, { usd: number; ars: number }>();

  expenses.forEach(expense => {
    const current = categories.get(expense.category) || { usd: 0, ars: 0 };
    if (expense.currency === 'USD') {
      current.usd += expense.amount;
    } else {
      current.ars += expense.amount;
    }
    categories.set(expense.category, current);
  });

  if (categories.size === 0) {
    return <p style={{ textAlign: 'center', color: 'var(--gray-400)', fontStyle: 'italic', padding: '2rem' }}>Sin gastos registrados aún</p>;
  }

  return (
    <div className={styles.categoryBreakdown}>
      {Array.from(categories.entries()).map(([category, amounts]) => (
        <div key={category} className={styles.categoryItem}>
          <div className={styles.categoryName}>{category}</div>
          <div className={styles.categoryAmounts}>
            {amounts.usd > 0 && <span>${amounts.usd.toFixed(2)}</span>}
            {amounts.ars > 0 && <span>₱{amounts.ars.toFixed(2)}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

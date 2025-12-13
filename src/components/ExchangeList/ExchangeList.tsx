import { useState } from 'react';
import { Button } from '@base-ui/react/button';
import { Trash } from 'tabler-icons-react';
import { useAppStore } from '@store/appStore';
import styles from './ExchangeList.module.css';

export default function ExchangeList() {
  const exchanges = useAppStore((state) => state.exchanges);
  const deleteExchange = useAppStore((state) => state.deleteExchange);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const sortedExchanges = [...exchanges].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteExchange(id);
    } catch (error) {
      console.error('Error deleting exchange:', error);
      alert('Error al eliminar el cambio. Por favor intenta de nuevo.');
    } finally {
      setDeletingId(null);
    }
  };

  const totalUSDExchanged = sortedExchanges.reduce((sum, e) => sum + e.fromAmount, 0);
  const totalARSReceived = sortedExchanges.reduce((sum, e) => sum + e.toAmount, 0);
  const avgRate = sortedExchanges.length > 0
    ? (sortedExchanges.reduce((sum, e) => sum + e.rate, 0) / sortedExchanges.length)
    : 0;

  return (
    <div className={styles.container}>
      <h2>Operaciones de Cambio ({sortedExchanges.length})</h2>

      {sortedExchanges.length === 0 ? (
        <p className={styles.emptyState}>Sin cambios registrados aún</p>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total USD Cambiados</div>
              <div className={styles.statValue}>${totalUSDExchanged.toFixed(2)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total ARS Recibidos</div>
              <div className={styles.statValue}>₱{totalARSReceived.toFixed(2)}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Tasa Promedio</div>
              <div className={styles.statValue}>1 USD = {avgRate.toFixed(2)} ARS</div>
            </div>
          </div>

          <div className={styles.list}>
            {sortedExchanges.map(exchange => (
              <div key={exchange.id} className={styles.item}>
                <div className={styles.info}>
                  <div className={styles.header}>
                    <div className={styles.amounts}>
                      <span className={styles.fromAmount}>${exchange.fromAmount.toFixed(2)} USD</span>
                      <span className={styles.arrow}>→</span>
                      <span className={styles.toAmount}>₱{exchange.toAmount.toFixed(2)} ARS</span>
                    </div>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.exchangeRate}>Tasa: 1 USD = {exchange.rate.toFixed(2)} ARS</span>
                    <span className={styles.date}>{new Date(exchange.date).toLocaleDateString()}</span>
                  </div>
                  {exchange.notes && (
                    <div className={styles.notes}>
                      {exchange.notes}
                    </div>
                  )}
                </div>
                <Button
                  onClick={() => handleDelete(exchange.id)}
                  className={styles.deleteButton}
                  title="Eliminar"
                  disabled={deletingId === exchange.id}
                >
                  {deletingId === exchange.id ? '...' : <Trash size={18} />}
                </Button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

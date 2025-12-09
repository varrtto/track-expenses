import { useAppStore } from "@store/appStore";
import { useState } from "react";
import { Trash } from "tabler-icons-react";
import styles from "./ExpenseList.module.css";

export default function ExpenseList() {
  const expenses = useAppStore((state) => state.expenses);
  const deleteExpense = useAppStore((state) => state.deleteExpense);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteExpense(id);
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Error al eliminar el gasto. Por favor intenta de nuevo.");
    } finally {
      setDeletingId(null);
    }
  };

  const usdExpenses = sortedExpenses.filter((e) => e.currency === "USD");
  const arsExpenses = sortedExpenses.filter((e) => e.currency === "ARS");

  const usdTotal = usdExpenses.reduce((sum, e) => sum + e.amount, 0);
  const arsTotal = arsExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <h2>Gastos en USD ({usdExpenses.length})</h2>
        {usdExpenses.length === 0 ? (
          <p className={styles.emptyState}>Sin gastos en USD registrados</p>
        ) : (
          <>
            <div className={styles.list}>
              {usdExpenses.map((expense) => (
                <div key={expense.id} className={styles.item}>
                  <div className={styles.info}>
                    <div className={styles.header}>
                      <span className={styles.description}>
                        {expense.description}
                      </span>
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.badge}>{expense.category}</span>
                      <span className={styles.date}>
                        {new Date(expense.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className={styles.amountContainer}>
                    <span className={`${styles.amount} ${styles.amountUSD}`}>
                      ${expense.amount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      className={styles.deleteButton}
                      title="Eliminar"
                      disabled={deletingId === expense.id}
                    >
                      {deletingId === expense.id ? "..." : <Trash size={18} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.totalRow}>
              <strong>Total USD:</strong>
              <strong className={styles.totalAmount}>
                ${usdTotal.toFixed(2)}
              </strong>
            </div>
          </>
        )}
      </div>

      <div className={styles.section}>
        <h2>Gastos en ARS ({arsExpenses.length})</h2>
        {arsExpenses.length === 0 ? (
          <p className={styles.emptyState}>Sin gastos en ARS registrados</p>
        ) : (
          <>
            <div className={styles.list}>
              {arsExpenses.map((expense) => (
                <div key={expense.id} className={styles.item}>
                  <div className={styles.info}>
                    <div className={styles.header}>
                      <span className={styles.description}>
                        {expense.description}
                      </span>
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.badge}>{expense.category}</span>
                      <span className={styles.date}>
                        {new Date(expense.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className={styles.amountContainer}>
                    <span className={`${styles.amount} ${styles.amountARS}`}>
                      ₱{expense.amount.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      className={styles.deleteButton}
                      title="Eliminar"
                      disabled={deletingId === expense.id}
                    >
                      {deletingId === expense.id ? "..." : <Trash size={18} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.totalRow}>
              <strong>Total ARS:</strong>
              <strong className={styles.totalAmount}>
                ₱{arsTotal.toFixed(2)}
              </strong>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

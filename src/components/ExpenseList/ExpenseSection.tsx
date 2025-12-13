import { Button } from "@base-ui/react/button";
import { useState } from "react";
import { Trash } from "tabler-icons-react";
import type { Expense } from "@types";
import styles from "./ExpenseList.module.css";

interface ExpenseSectionProps {
  expenses: Expense[];
  currency: "USD" | "ARS";
  onDelete: (id: string) => Promise<void>;
}

export default function ExpenseSection({
  expenses,
  currency,
  onDelete,
}: ExpenseSectionProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDelete(id);
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Error al eliminar el gasto. Por favor intenta de nuevo.");
    } finally {
      setDeletingId(null);
    }
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const currencySymbol = currency === "USD" ? "$" : "₱";
  const currencyLabel = currency === "USD" ? "USD" : "ARS";
  const emptyMessage = `Sin gastos en ${currencyLabel} registrados`;
  const amountClass =
    currency === "USD" ? styles.amountUSD : styles.amountARS;

  return (
    <div className={styles.section}>
      <h2>
        Gastos en {currencyLabel} ({expenses.length})
      </h2>
      {expenses.length === 0 ? (
        <p className={styles.emptyState}>{emptyMessage}</p>
      ) : (
        <>
          <div className={styles.list}>
            {expenses.map((expense) => (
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
                  <span className={`${styles.amount} ${amountClass}`}>
                    {currencySymbol}
                    {expense.amount.toFixed(2)}
                  </span>
                  <Button
                    onClick={() => handleDelete(expense.id)}
                    className={styles.deleteButton}
                    title="Eliminar"
                    disabled={deletingId === expense.id}
                  >
                    {deletingId === expense.id ? "..." : <Trash size={18} />}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.totalRow}>
            <strong>Total {currencyLabel}:</strong>
            <strong className={styles.totalAmount}>
              {currencySymbol}
              {total.toFixed(2)}
            </strong>
          </div>
        </>
      )}
    </div>
  );
}


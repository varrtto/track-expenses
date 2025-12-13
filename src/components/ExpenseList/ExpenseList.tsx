import { useAppStore } from "@store/appStore";
import styles from "./ExpenseList.module.css";
import ExpenseSection from "./ExpenseSection";

export default function ExpenseList() {
  const expenses = useAppStore((state) => state.expenses);
  const deleteExpense = useAppStore((state) => state.deleteExpense);
  
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const usdExpenses = sortedExpenses.filter((e) => e.currency === "USD");
  const arsExpenses = sortedExpenses.filter((e) => e.currency === "ARS");

  return (
    <div className={styles.container}>
      <ExpenseSection
        expenses={usdExpenses}
        currency="USD"
        onDelete={deleteExpense}
      />
      <ExpenseSection
        expenses={arsExpenses}
        currency="ARS"
        onDelete={deleteExpense}
      />
    </div>
  );
}

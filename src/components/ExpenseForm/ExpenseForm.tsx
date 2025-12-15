import { useState } from 'react';
import { Plus } from 'tabler-icons-react';
import { Button } from '@base-ui/react/button';
import type { Expense } from '@types';
import { useAppStore } from '@store/appStore';
import { useToast } from '@hooks/useToast';
import FormInput from '@components/FormInput';
import FormSelect from '@components/FormSelect';
import styles from './ExpenseForm.module.css';

const CATEGORIES = ['Comida', 'Transporte', 'Servicios', 'Entretenimiento', 'Compras', 'Otro'];
const CURRENCIES = [
  { value: 'USD', label: 'USD' },
  { value: 'ARS', label: 'ARS' },
];

export default function ExpenseForm() {
  const addExpense = useAppStore((state) => state.addExpense);
  const { showSuccess, showError } = useToast();
  const [formData, setFormData] = useState<Omit<Expense, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: 0,
    currency: 'USD',
    category: 'Otro',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim() || !formData.amount) return;

    setLoading(true);
    try {
      await addExpense({
        date: formData.date,
        description: formData.description,
        amount: formData.amount,
        currency: formData.currency,
        category: formData.category,
      });

      const currencySymbol = formData.currency === 'USD' ? '$' : '₱';
      showSuccess(
        'Gasto agregado',
        `${formData.description} - ${currencySymbol}${formData.amount.toFixed(2)}`
      );

      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: 0,
        currency: 'USD',
        category: 'Otro',
      });
    } catch (error) {
      console.error('Error adding expense:', error);
      showError('Error', 'No se pudo agregar el gasto. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2>Agregar Gasto</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.row}>
          <FormInput
            label="Fecha"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e })}
          />
          <FormSelect
            label="Moneda"
            value={formData.currency}
            onChange={(e) => setFormData({ ...formData, currency: e as 'USD' | 'ARS' })}
            options={CURRENCIES}
          />
        </div>

        <FormInput
          label="Descripción"
          placeholder="¿En qué gastaste?"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e })}
        />

        <div className={styles.row}>
           <FormInput
             label="Monto"
             type="number"
             placeholder="0.00"
             step="0.01"
             value={formData.amount}
             onChange={(e) => setFormData({ ...formData, amount: parseFloat(e || '0') })}
           />
           <FormSelect
             label="Categoría"
             value={formData.category}
             onChange={(e) => setFormData({ ...formData, category: e })}
             options={CATEGORIES.map(cat => ({ value: cat, label: cat }))}
           />
         </div>

        <Button type="submit" className={styles.button} disabled={loading}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} />
          {loading ? 'Agregando...' : 'Agregar Gasto'}
        </Button>
      </form>
    </div>
  );
}

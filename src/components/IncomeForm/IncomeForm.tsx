import { useState } from 'react';
import { Plus } from 'tabler-icons-react';
import { Button } from '@base-ui/react/button';
import { useAppStore } from '@store/appStore';
import { useToast } from '@hooks/useToast';
import type { Income } from '@types';
import FormInput from '@components/FormInput';
import FormSelect from '@components/FormSelect';
import styles from './IncomeForm.module.css';

const SOURCES = ['Freelance', 'Salario', 'Venta', 'Inversión', 'Otro'];
const CURRENCIES = [
  { value: 'USD', label: 'USD' },
  { value: 'ARS', label: 'ARS' },
];

export default function IncomeForm() {
  const addIncome = useAppStore((state) => state.addIncome);
  const { showSuccess, showError } = useToast();
  const [formData, setFormData] = useState<Omit<Income, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: 0,
    currency: 'USD' as const,
    source: 'Freelance',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim() || !formData.amount) return;

    setLoading(true);
    try {
      await addIncome({
        date: formData.date,
        description: formData.description,
        amount: formData.amount,
        currency: formData.currency,
        source: formData.source,
        notes: formData.notes || undefined,
      });

      const currencySymbol = formData.currency === 'USD' ? '$' : '₱';
      showSuccess(
        'Ingreso registrado',
        `${formData.description} - ${currencySymbol}${formData.amount.toFixed(2)}`
      );

      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: 0,
        currency: 'USD',
        source: 'Freelance',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding income:', error);
      showError('Error', 'No se pudo registrar el ingreso. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2>Registrar Ingreso</h2>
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

        <div className={styles.row}>
           <FormSelect
             label="Fuente"
             value={formData.source}
             onChange={(e) => setFormData({ ...formData, source: e })}
             options={SOURCES.map(source => ({ value: source, label: source }))}
           />
         </div>

        <FormInput
           label="Descripción"
           placeholder="Descripción del ingreso"
           value={formData.description}
           onChange={(e) => setFormData({ ...formData, description: e })}
         />

        <FormInput
           label={`Monto (${formData.currency})`}
           type="number"
           placeholder="0.00"
           step="0.01"
           value={formData.amount}
           onChange={(e) => setFormData({ ...formData, amount: parseFloat(e || '0') })}
         />

        <FormInput
           label="Notas (opcional)"
           placeholder="Notas sobre este ingreso..."
           value={formData.notes || ''}
           onChange={(e) => setFormData({ ...formData, notes: e })}
         />

        <Button type="submit" className={styles.button} disabled={loading}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} />
          {loading ? 'Registrando...' : 'Registrar Ingreso'}
        </Button>
      </form>
    </div>
  );
}

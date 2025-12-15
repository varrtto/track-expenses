import { useState } from 'react';
import { Plus } from 'tabler-icons-react';
import { Button } from '@base-ui/react/button';
import { useAppStore } from '@store/appStore';
import { useToast } from '@hooks/useToast';
import FormInput from '@components/FormInput';
import styles from './ExchangeForm.module.css';

export default function ExchangeForm() {
  const addExchange = useAppStore((state) => state.addExchange);
  const { showSuccess, showError } = useToast();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    fromAmount: '',
    toAmount: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fromAmount || !formData.toAmount) return;

    setLoading(true);
    try {
      const from = parseFloat(formData.fromAmount);
      const to = parseFloat(formData.toAmount);
      const rate = to / from;

      await addExchange({
        date: formData.date,
        fromAmount: from,
        toAmount: to,
        rate: parseFloat(rate.toFixed(2)),
        notes: formData.notes || undefined,
      });

      showSuccess(
        'Cambio registrado',
        `$${from.toFixed(2)} USD → ₱${to.toFixed(2)} ARS (Tasa: ${rate.toFixed(2)})`
      );

      setFormData({
        date: new Date().toISOString().split('T')[0],
        fromAmount: '',
        toAmount: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding exchange:', error);
      showError('Error', 'No se pudo registrar el cambio. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.card}>
      <h2>Registrar Cambio</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <FormInput
          label="Fecha"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e })}
        />

        <div className={styles.row}>
          <FormInput
            label="USD a Cambiar"
            type="number"
            placeholder="0.00"
            step="0.01"
            value={formData.fromAmount}
            onChange={(e) => setFormData({ ...formData, fromAmount: e })}
          />
          <FormInput
            label="ARS Recibidos"
            type="number"
            placeholder="0.00"
            step="0.01"
            value={formData.toAmount}
            onChange={(e) => setFormData({ ...formData, toAmount: e })}
          />
        </div>

        {formData.fromAmount && formData.toAmount && (
          <div className={styles.exchangeRate}>
            <p>Tasa: 1 USD = <strong>{(parseFloat(formData.toAmount) / parseFloat(formData.fromAmount)).toFixed(2)} ARS</strong></p>
          </div>
        )}

        <FormInput
          label="Notas (opcional)"
          placeholder="Notas sobre este cambio..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e })}
        />

        <Button type="submit" className={styles.button} disabled={loading}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} />
          {loading ? 'Registrando...' : 'Registrar Cambio'}
        </Button>
      </form>
    </div>
  );
}

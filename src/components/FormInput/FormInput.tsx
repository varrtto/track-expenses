import { Input } from '@base-ui/react/input';
import styles from './FormInput.module.css';

interface FormInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string) => void;
  step?: string;
  required?: boolean;
}

export default function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  step,
  required,
}: FormInputProps) {
  return (
    <div className={styles.group}>
      <label>{label}</label>
      <Input
        type={type}
        placeholder={placeholder}
        value={String(value)}
        onValueChange={(value) => onChange(value)}
        step={step}
        required={required}
        className={styles.input}
      />
    </div>
  );
}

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
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        step={step}
        required={required}
      />
    </div>
  );
}

import { Select } from '@base-ui/react/select';
import styles from './FormSelect.module.css';

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}

export default function FormSelect({
  label,
  value,
  onChange,
  options,
}: FormSelectProps) {
  return (
    <div className={styles.group}>
      <label>{label}</label>
      <Select.Root value={value} onValueChange={(newValue) => onChange(newValue as string)}>
        <Select.Trigger className={styles.select}>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Backdrop />
          <Select.Positioner>
            <Select.Popup>
              <Select.List style={{ width: '100%' }}>
                {options.map((option) => (
                  <Select.Item key={option.value} value={option.value} className={styles.option}>
                    <Select.ItemText>{option.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

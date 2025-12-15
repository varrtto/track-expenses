import { Toast, } from '@base-ui/react/toast';
import styles from './ToastContainer.module.css';

export default function ToastContainer() {
  const { toasts } = Toast.useToastManager();
  type ToastType = typeof Toast.Root.prototype;
  
  return (
    <Toast.Portal>
      <div className={styles.positioner}>
        <Toast.Viewport className={styles.viewport}>
          {toasts.map((toast: ToastType) => (
            <Toast.Root key={toast.id} toast={toast} className={styles.root}>
              <Toast.Content className={styles.content}>
                {toast.title && (
                  <Toast.Title className={styles.title}>{toast.title}</Toast.Title>
                )}
                {toast.description && (
                  <Toast.Description className={styles.description}>
                    {toast.description}
                  </Toast.Description>
                )}
                <Toast.Close className={styles.close}>×</Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </div>
    </Toast.Portal>
  );
}


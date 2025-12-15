import { Toast } from '@base-ui/react/toast';

export function useToast() {
  const { add } = Toast.useToastManager();

  const showSuccess = (title: string, description?: string) => {
    add({
      title,
      description,
      type: 'success',
      timeout: 3000,
    });
  };

  const showError = (title: string, description?: string) => {
    add({
      title,
      description,
      type: 'error',
      timeout: 4000,
    });
  };

  return { showSuccess, showError };
}


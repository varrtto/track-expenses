import { Button } from '@base-ui/react/button';
import { Logout, User } from 'tabler-icons-react';
import styles from './UserMenu.module.css';

interface UserMenuProps {
  email: string;
  onLogout: () => void;
}

export default function UserMenu({ onLogout }: UserMenuProps) {
  return (
    <div className={styles.userMenu}>
      <Button className={styles.logoutBtn}>
        <User size={18} />
      </Button>
      <Button className={styles.logoutBtn} onClick={onLogout}>
        <Logout size={18} />
      </Button>
    </div>
  );
}

import Link from 'next/link';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <aside className={`${styles.sidebar} glass-panel`}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}></div>
        <h1 className={styles.logoText}>SmartClinic</h1>
      </div>
      
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.navItem} ${styles.active}`}>
          <span className={styles.icon}>📊</span>
          Dashboard
        </Link>
        <Link href="/patients" className={styles.navItem}>
          <span className={styles.icon}>👥</span>
          Patients
        </Link>
        <Link href="/appointments" className={styles.navItem}>
          <span className={styles.icon}>📅</span>
          Appointments
        </Link>
        <Link href="/billing" className={styles.navItem}>
          <span className={styles.icon}>💳</span>
          Billing
        </Link>
      </nav>

      <div className={styles.bottomSection}>
        <Link href="/settings" className={styles.navItem}>
          <span className={styles.icon}>⚙️</span>
          Settings
        </Link>
      </div>
    </aside>
  );
}

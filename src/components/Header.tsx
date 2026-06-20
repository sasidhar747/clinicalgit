import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.header} glass-panel`}>
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>🔍</span>
        <input 
          type="text" 
          placeholder="Search patients, appointments..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <button className={styles.iconButton} aria-label="Notifications">
          🔔
          <span className={styles.badge}>3</span>
        </button>
        <div className={styles.profile}>
          <div className={styles.avatar}>
            <img src="https://i.pravatar.cc/150?img=32" alt="User Avatar" />
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Dr. Sarah Jenkins</span>
            <span className={styles.userRole}>Chief Medical Officer</span>
          </div>
        </div>
      </div>
    </header>
  );
}

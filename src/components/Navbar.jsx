import styles from './Navbar.module.css';
import { useClock } from '../hooks/useClock';

export default function Navbar({ onThemeToggle, isDark, location }) {
  const { time12, dayName } = useClock();

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>☽</span>
        <span className={styles.brandName}>Khayr Prayer Times</span>
      </div>

      <div className={styles.center}>
        {location && (
          <span className={styles.locationBadge}>
            <span className={styles.locIcon}>📍</span>
            {location}
          </span>
        )}
      </div>

      <div className={styles.right}>
        <div className={styles.clockInfo}>
          <span className={styles.day}>{dayName}</span>
          <span className={styles.time}>{time12}</span>
        </div>
        <button
          className={styles.themeBtn}
          onClick={onThemeToggle}
          aria-label="Toggle dark mode"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}

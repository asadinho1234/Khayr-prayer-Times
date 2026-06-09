import styles from './PrayerRow.module.css';
import { formatTime12, parseTime } from '../utils/prayerApi';

export default function PrayerRow({ prayer, isNext, isPassed }) {
  return (
    <div className={`${styles.row} ${isNext ? styles.next : ''} ${isPassed ? styles.passed : ''}`}>
      <div className={styles.left}>
        <span className={styles.icon}>{prayer.icon}</span>
        <div className={styles.names}>
          <span className={styles.english}>{prayer.key}</span>
          <span className={`${styles.arabic} arabic`}>{prayer.arabic}</span>
        </div>
      </div>
      <div className={styles.right}>
        <span className={styles.time}>{formatTime12(prayer.time)}</span>
        {isNext && <span className={styles.nextBadge}>Next</span>}
        {isPassed && <span className={styles.passedBadge}>Passed</span>}
      </div>
    </div>
  );
}

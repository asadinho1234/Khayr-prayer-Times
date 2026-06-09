import styles from './NextPrayerCard.module.css';
import { useCountdown } from '../hooks/useCountdown';
import { formatTime12, parseTime } from '../utils/prayerApi';

export default function NextPrayerCard({ nextPrayer, prevPrayer, prayers }) {
  const { hours, minutes, seconds } = useCountdown(nextPrayer);

  // Calculate progress bar from prev prayer to next prayer
  let progress = 0;
  if (prevPrayer && nextPrayer) {
    const now = new Date();
    const start = parseTime(prevPrayer.time);
    let end = parseTime(nextPrayer.time);
    if (end <= start) end.setDate(end.getDate() + 1);
    const total = end - start;
    const elapsed = now - start;
    progress = Math.min(1, Math.max(0, elapsed / total));
  }

  if (!nextPrayer) return null;

  return (
    <div className={styles.card}>
      <div className={styles.label}>Next Prayer</div>
      <div className={styles.prayerName}>
        <span className={styles.icon}>{nextPrayer.icon}</span>
        <span className={styles.name}>{nextPrayer.key}</span>
      </div>
      <div className={`${styles.arabic} arabic`}>{nextPrayer.arabic}</div>
      <div className={styles.prayerTime}>{formatTime12(nextPrayer.time)}</div>

      <div className={styles.countdown}>
        <div className={styles.countUnit}>
          <span className={styles.countNum}>{hours}</span>
          <span className={styles.countLabel}>hour</span>
        </div>
        <span className={styles.colon}>:</span>
        <div className={styles.countUnit}>
          <span className={styles.countNum}>{minutes}</span>
          <span className={styles.countLabel}>min</span>
        </div>
        <span className={styles.colon}>:</span>
        <div className={styles.countUnit}>
          <span className={styles.countNum}>{seconds}</span>
          <span className={styles.countLabel}>sec</span>
        </div>
      </div>

      {prevPrayer && (
        <div className={styles.progressWrapper}>
          <div className={styles.progressLabels}>
            <span>{formatTime12(prevPrayer.time)}</span>
            <span>{formatTime12(nextPrayer.time)}</span>
          </div>
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${progress * 100}%` }} />
            <div className={styles.progressDot} style={{ left: `calc(${progress * 100}% - 6px)` }} />
          </div>
        </div>
      )}
    </div>
  );
}

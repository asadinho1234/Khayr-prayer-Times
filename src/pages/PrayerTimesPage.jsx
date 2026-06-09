import styles from './PrayerTimesPage.module.css';
import SearchBar from '../components/SearchBar';
import PrayerRow from '../components/PrayerRow';
import NextPrayerCard from '../components/NextPrayerCard';
import { getNextPrayer, parseTime, formatTime12 } from '../utils/prayerApi';
import { useClock } from '../hooks/useClock';

export default function PrayerTimesPage({ data, onSearch, onMyLocation, loading, locationLoading, error }) {
  const { prayers, date, meta, sunrise } = data;
  const { dateStr, now } = useClock();

  const nextPrayer = getNextPrayer(prayers);
  const nextIndex = prayers.findIndex(p => p.key === nextPrayer?.key);
  const prevPrayer = nextIndex > 0 ? prayers[nextIndex - 1] : prayers[prayers.length - 1];

  const isPassed = (prayer) => {
    if (!nextPrayer) return false;
    const t = parseTime(prayer.time);
    return t < now && prayer.key !== nextPrayer.key;
  };

  const hijriDate = date?.hijri
    ? `${date.hijri.day} ${date.hijri.month.en} ${date.hijri.year} AH`
    : '';

  return (
    <main className={styles.page}>
      {/* Compact top search bar */}
      <div className={styles.searchBar}>
        <SearchBar
          onSearch={onSearch}
          onMyLocation={onMyLocation}
          loading={loading}
          locationLoading={locationLoading}
        />
      </div>

      {error && (
        <div className={styles.error}>
          <span>⚠️</span> {error}
        </div>
      )}

      <div className={`${styles.grid} fade-in`}>
        {/* Left column: Next prayer + date info */}
        <div className={styles.leftCol}>
          <div className={styles.dateCard}>
            <div className={styles.dateGregorian}>{dateStr}</div>
            {hijriDate && (
              <div className={styles.dateHijri}>
                <span className={styles.hijriIcon}>☽</span> {hijriDate}
              </div>
            )}
            {meta.method && (
              <div className={styles.methodTag}>{meta.method}</div>
            )}
          </div>

          <NextPrayerCard
            nextPrayer={nextPrayer}
            prevPrayer={prevPrayer}
            prayers={prayers}
          />

          {sunrise && (
            <div className={styles.sunriseCard}>
              <span className={styles.sunriseIcon}>🌅</span>
              <div>
                <div className={styles.sunriseLabel}>Sunrise</div>
                <div className={styles.sunriseTime}>{formatTime12(sunrise)}</div>
              </div>
            </div>
          )}
        </div>

        {/* Right column: All prayer times */}
        <div className={styles.rightCol}>
          <div className={styles.prayersCard}>
            <div className={styles.prayersHeader}>
              <h2 className={styles.prayersTitle}>Today's Prayers</h2>
              {meta.city && (
                <span className={styles.cityTag}>
                  <span>📍</span> {meta.city}
                </span>
              )}
            </div>

            <div className={styles.prayersList}>
              {prayers.map((prayer) => (
                <PrayerRow
                  key={prayer.key}
                  prayer={prayer}
                  isNext={prayer.key === nextPrayer?.key}
                  isPassed={isPassed(prayer)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <span>2026 · Created by Eng Asad</span>
        <span className={styles.sep}>·</span>
        <span>Powered by Aladhan API</span>
      </footer>
    </main>
  );
}

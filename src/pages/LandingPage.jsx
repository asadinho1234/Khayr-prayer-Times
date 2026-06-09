import styles from './LandingPage.module.css';
import SearchBar from '../components/SearchBar';

export default function LandingPage({ onSearch, onMyLocation, loading, locationLoading, error }) {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        {/* Decorative ornamentation */}
        <div className={styles.ornamentTop}>
          <span className={styles.star}>✦</span>
          <span className={styles.line} />
          <span className={styles.moon}>☽</span>
          <span className={styles.line} />
          <span className={styles.star}>✦</span>
        </div>

        <h1 className={styles.heading}>Align with the Divine</h1>
        <p className={styles.subheading}>
          Enter your city or allow location access to receive precise prayer times,
          beautifully presented.
        </p>

        <div className={styles.searchWrapper}>
          <SearchBar
            onSearch={onSearch}
            onMyLocation={onMyLocation}
            loading={loading}
            locationLoading={locationLoading}
          />
        </div>

        {error && (
          <div className={styles.error}>
            <span className={styles.errorIcon}>⚠️</span>
            {error}
          </div>
        )}

        <div className={styles.ornamentBottom}>
          <span className={styles.dotRow}>
            <span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} />
          </span>
        </div>
      </div>

      <footer className={styles.footer}>
        <span>2026 · Created by Eng Asad</span>
        <span className={styles.footerDivider}>·</span>
        <span>Powered by Aladhan API</span>
      </footer>
    </main>
  );
}

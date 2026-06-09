import { useState } from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSearch, onMyLocation, loading, locationLoading }) {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) onSearch(city.trim(), country.trim());
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label}>City</label>
            <input
              className={styles.input}
              type="text"
              placeholder="e.g. Mogadishu, London, Dubai"
              value={city}
              onChange={e => setCity(e.target.value)}
              disabled={loading || locationLoading}
              autoComplete="off"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Country <span className={styles.optional}>(optional)</span></label>
            <input
              className={styles.input}
              type="text"
              placeholder="e.g. Somalia, UK"
              value={country}
              onChange={e => setCountry(e.target.value)}
              disabled={loading || locationLoading}
              autoComplete="off"
            />
          </div>
        </div>
        <div className={styles.btnRow}>
          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={loading || locationLoading || !city.trim()}
          >
            {loading ? (
              <span className={styles.loadSpinner} />
            ) : (
              <span className={styles.btnIcon}>🕌</span>
            )}
            Get Prayer Times
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onMyLocation}
            disabled={loading || locationLoading}
          >
            {locationLoading ? (
              <span className={styles.loadSpinner} />
            ) : (
              <span className={styles.btnIcon}>📍</span>
            )}
            My Location
          </button>
        </div>
      </form>
    </div>
  );
}

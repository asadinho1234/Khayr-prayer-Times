import { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import PrayerTimesPage from './pages/PrayerTimesPage';
import { useTheme } from './hooks/useTheme';
import { getPrayerTimesByCity, getPrayerTimesByCoords } from './utils/prayerApi';

export default function App() {
  const { theme, toggle, isDark } = useTheme();
  const [prayerData, setPrayerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [error, setError] = useState('');
  const [locationLabel, setLocationLabel] = useState('');

  const handleSearch = async (city, country) => {
    setLoading(true);
    setError('');
    try {
      const data = await getPrayerTimesByCity(city, country);
      setPrayerData(data);
      setLocationLabel(`${city}${country ? ', ' + country : ''}`);clear
      
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMyLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLocationLoading(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const data = await getPrayerTimesByCoords(latitude, longitude);
          setPrayerData(data);
          setLocationLabel(data.meta.city || 'Your Location');
        } catch (err) {
          setError(err.message || 'Could not fetch prayer times for your location.');
        } finally {
          setLocationLoading(false);
        }
      },
      (geoErr) => {
        setLocationLoading(false);
        if (geoErr.code === 1) {
          setError('Location access denied. Please enter your city manually.');
        } else {
          setError('Could not determine your location. Please enter your city.');
        }
      },
      { timeout: 10000 }
    );
  };

  return (
    <>
      <Navbar onThemeToggle={toggle} isDark={isDark} location={locationLabel} />
      {prayerData ? (
        <PrayerTimesPage
          data={prayerData}
          onSearch={handleSearch}
          onMyLocation={handleMyLocation}
          loading={loading}
          locationLoading={locationLoading}
          error={error}
        />
      ) : (
        <LandingPage
          onSearch={handleSearch}
          onMyLocation={handleMyLocation}
          loading={loading}
          locationLoading={locationLoading}
          error={error}
        />
      )}
    </>
  );
}

import { useState, useEffect } from 'react';
import { parseTime } from '../utils/prayerApi';

export function useCountdown(nextPrayer) {
  const [remaining, setRemaining] = useState({ hours: 0, minutes: 0, seconds: 0, total: 0 });

  useEffect(() => {
    if (!nextPrayer) return;

    const calc = () => {
      const now = new Date();
      let target = parseTime(nextPrayer.time);

      // If next prayer is Fajr (wrapped) and already past today, set for tomorrow
      if (target <= now) {
        target.setDate(target.getDate() + 1);
      }

      const diff = Math.max(0, target - now);
      const totalSec = Math.floor(diff / 1000);
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;
      setRemaining({ hours, minutes, seconds, total: totalSec });
    };

    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [nextPrayer]);

  const pad = n => String(n).padStart(2, '0');

  return {
    hours: pad(remaining.hours),
    minutes: pad(remaining.minutes),
    seconds: pad(remaining.seconds),
    total: remaining.total,
    // Progress: fraction of time from last prayer to next prayer passed
    fajrTime: null,
  };
}

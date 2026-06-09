// Uses the free Aladhan API: https://aladhan.com/prayer-times-api
const BASE_URL = 'https://api.aladhan.com/v1';

export async function getPrayerTimesByCity(city, country = '') {
  const date = new Date();
  const dateStr = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

  const params = new URLSearchParams({
    city,
    country: country || '',
    method: 2, // ISNA - works globally, good default
    date: dateStr,
  });

  const res = await fetch(`${BASE_URL}/timingsByCity/${dateStr}?${params}`);
  if (!res.ok) throw new Error('City not found. Please check the spelling and try again.');
  const data = await res.json();
  if (data.code !== 200) throw new Error(data.data || 'Could not fetch prayer times.');
  return normalizePrayerData(data.data);
}

export async function getPrayerTimesByCoords(lat, lng) {
  const date = new Date();
  const dateStr = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    method: 2,
  });

  const res = await fetch(`${BASE_URL}/timings/${dateStr}?${params}`);
  if (!res.ok) throw new Error('Could not fetch prayer times for your location.');
  const data = await res.json();
  if (data.code !== 200) throw new Error('Could not fetch prayer times.');
  return normalizePrayerData(data.data);
}

function normalizePrayerData(data) {
  const timings = data.timings;
  const meta = data.meta;
  const date = data.date;

  return {
    prayers: [
      { key: 'Fajr',    arabic: 'الفجر',   time: timings.Fajr,    icon: '🌙' },
      { key: 'Dhuhr',   arabic: 'الظهر',   time: timings.Dhuhr,   icon: '☀️' },
      { key: 'Asr',     arabic: 'العصر',   time: timings.Asr,     icon: '🌤️' },
      { key: 'Maghrib', arabic: 'المغرب', time: timings.Maghrib, icon: '🌅' },
      { key: 'Isha',    arabic: 'العشاء',  time: timings.Isha,    icon: '🌃' },
    ],
    sunrise: timings.Sunrise,
    meta: {
      city: meta.timezone?.split('/')?.pop()?.replace(/_/g, ' ') || '',
      timezone: meta.timezone,
      method: meta.method?.name || '',
      latitude: meta.latitude,
      longitude: meta.longitude,
    },
    date: {
      readable: date.readable,
      hijri: date.hijri,
      gregorian: date.gregorian,
    },
  };
}

export function parseTime(timeStr) {
  // timeStr format: "04:33 (EAT)" or "04:33"
  const clean = timeStr.replace(/\s*\(.*\)/, '').trim();
  const [h, m] = clean.split(':').map(Number);
  const now = new Date();
  const t = new Date(now);
  t.setHours(h, m, 0, 0);
  return t;
}

export function getNextPrayer(prayers) {
  const now = new Date();
  for (const prayer of prayers) {
    const t = parseTime(prayer.time);
    if (t > now) return prayer;
  }
  return prayers[0]; // wrap around to Fajr next day
}

export function formatTime12(timeStr) {
  const clean = timeStr.replace(/\s*\(.*\)/, '').trim();
  const [h, m] = clean.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${ampm}`;
}

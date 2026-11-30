// The weather the template draws, from `media.result.data.weather`: the platform's `weather.display` (unit, temperatures already in the
// media's unit, the sun in the location's clock, up to five days) laid over the plain Celsius fields of older answers.

const number = (v) => (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));

/** The unit the media chose ("C" or "F"). Anything else, or nothing, is Celsius. */
export const unitOf = (raw) => (String(raw || '').trim().toUpperCase().charAt(0) === 'F' ? 'F' : 'C');

/** The weather with `unit` and the `display` values laid over `current`/`forecast`. Without `display` (an older answer): Celsius, as sent. */
export function readDisplay(weather) {
  if (!weather) {
    return weather;
  }
  const display = weather.display;
  if (!display || typeof display !== 'object') {
    return { ...weather, unit: 'C' };
  }
  const current = { ...weather.current };
  Object.keys(display.current || {}).forEach((key) => {
    const value = display.current[key];
    if (value !== undefined && value !== null && value !== '') {
      current[key] = value;
    }
  });
  const forecast = Array.isArray(display.forecast) && display.forecast.length ? display.forecast : weather.forecast;
  return {
    ...weather, unit: unitOf(display.unit), current, forecast,
  };
}

const GROUPS = [
  { from: 200, to: 233, text: 'Thunderstorm', icon: 'thunder', bg: 'thunderstorm' },
  { from: 300, to: 302, text: 'Drizzle', icon: 'rain', bg: 'drizzle' },
  { from: 500, to: 522, text: 'Rain', icon: 'rain', bg: 'rain' },
  { from: 600, to: 623, text: 'Snow', icon: 'snow', bg: 'snow' },
  { from: 700, to: 751, text: 'Fog', icon: 'mist', bg: 'mist' },
  { from: 800, to: 800, text: 'Clear sky', icon: 'clear', bg: 'clearsky' },
  { from: 801, to: 801, text: 'Partly cloudy', icon: 'few-clouds', bg: 'few-clouds' },
  { from: 802, to: 802, text: 'Cloudy', icon: 'clouds', bg: 'scattered-clouds' },
  { from: 803, to: 803, text: 'Cloudy', icon: 'clouds', bg: 'broken-clouds' },
  { from: 804, to: 804, text: 'Overcast', icon: 'clouds', bg: 'overcast-clouds' },
  { from: 900, to: 900, text: 'Unknown', icon: 'clouds', bg: 'unknown-precipitation' },
];

// [top, bottom] of the vertical gradient by background family; the night variant only where there is one
const GRADIENTS = {
  thunderstorm: ['#2c394e', '#adadad'],
  drizzle: ['#5a6475', '#98b1e0'],
  rain: ['#394b5a', '#70808f'],
  snow: ['#808388', '#bdc7ce'],
  mist: ['#cfa46b', '#867d6b'],
  clearsky: ['#70d7ff', '#2493cf'],
  'clearsky-n': ['#196e8f', '#092838'],
  'few-clouds': ['#70d7ff', '#467188'],
  'few-clouds-n': ['#333a3d', '#081218'],
  'scattered-clouds': ['#81cfee', '#5188a5'],
  'scattered-clouds-n': ['#32505c', '#021a27'],
  'broken-clouds': ['#6e9cb1', '#465a68'],
  'broken-clouds-n': ['#435d69', '#252f36'],
  'overcast-clouds': ['#95999b', '#313a3f'],
  'overcast-clouds-n': ['#525557', '#13181b'],
  'unknown-precipitation': ['#5a7686', '#0a2d36'],
  'unknown-precipitation-n': ['#2d3b43', '#05161b'],
};

const groupOf = (code) => {
  const c = Number(code);
  return GROUPS.find((g) => c >= g.from && c <= g.to) || { text: 'Unknown', icon: 'clouds', bg: 'unknown-precipitation' };
};

/** The icon file name ("clear-day", "rain"...) for a weather code. */
export function iconOf(code, day) {
  const { icon } = groupOf(code);
  return icon === 'clear' || icon === 'few-clouds' ? `${icon}-${day ? 'day' : 'night'}` : icon;
}

/** The CSS gradient of the weather family (the night one where it exists, else the day one). */
export function gradientOf(code, day) {
  const { bg } = groupOf(code);
  const [top, bottom] = (!day && GRADIENTS[`${bg}-n`]) || GRADIENTS[bg];
  return `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`;
}

const minutes = (hhmm) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(hhmm || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};

/** Day or night: the sunrise and sunset Weatherbit sends are UTC, so they are compared with the UTC clock. Without them: day. */
export function isDayUtc(sunrise, sunset, now) {
  const rise = minutes(sunrise);
  const set = minutes(sunset);
  if (rise === null || set === null) {
    return true;
  }
  const at = now.getUTCHours() * 60 + now.getUTCMinutes();
  return rise <= set ? at >= rise && at < set : at >= rise || at < set;
}

const WEEKDAYS = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  pt: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  it: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
  nl: ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'],
};

/** { day: 'Seg', date: '30/11' } of an ISO date ("2026-11-30" or "2026-11-30T00:00:00.000Z"), in the language of the locale; null for a bad date. */
export function formatDay(iso, locale) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
  if (!m) {
    return null;
  }
  const [lng] = String(locale || 'en').toLowerCase().split(/[_-]/);
  const names = WEEKDAYS[lng] || WEEKDAYS.en;
  const weekday = names[new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))).getUTCDay()];
  const us = String(locale || '').toLowerCase().replace('-', '_') === 'en_us';
  return { day: weekday, date: us ? `${m[2]}/${m[3]}` : `${m[3]}/${m[2]}` };
}

const hhmm = (value) => {
  const m = /^(\d{1,2}):(\d{2})/.exec(String(value || ''));
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : '';
};

/**
 * media -> what the screen needs, or { ok: false }.
 * @param {object} media the template's `media`
 * @param {Date} now
 */
export function readWeather(media, now) {
  const result = media && media.result;
  const raw = result && result.data && result.data.weather;
  const weather = readDisplay(raw);
  const current = weather && weather.current;
  if (!current || number(current.temp) === null) {
    return { ok: false };
  }
  // the legacy fields (UTC) decide day and night; `display` only has the local clock for the Sun card
  const legacy = (raw && raw.current) || {};
  const day = isDayUtc(legacy.sunrise, legacy.sunset, now);
  const wind = number(current.wind);
  return {
    ok: true,
    unit: weather.unit,
    city: String(weather.city || ''),
    country: String(weather.country || ''),
    code: Number(current.code),
    description: String(current.description || ''),
    temp: Math.round(number(current.temp)),
    min: number(current.min) === null ? null : Math.round(number(current.min)),
    max: number(current.max) === null ? null : Math.round(number(current.max)),
    humidity: number(current.humidity) === null ? null : Math.round(number(current.humidity)),
    wind: wind === null || wind < 0 ? null : Math.round(wind * 3.6),
    sunrise: hhmm(current.sunrise),
    sunset: hhmm(current.sunset),
    day,
    forecast: (Array.isArray(weather.forecast) ? weather.forecast : [])
      .filter((item) => item && number(item.max) !== null && number(item.min) !== null)
      .slice(0, 5)
      .map((item) => ({
        date: item.date, code: Number(item.code), min: Math.round(Number(item.min)), max: Math.round(Number(item.max)),
      })),
  };
}

// Pure date helpers — no React, so they're unit-testable and safe on the old WebViews the player
// runs on (Android 6 / SDK 23): no Intl.DateTimeFormat#formatToParts, only toLocale*String.

/**
 * `now` re-expressed as the wall-clock time of `timeZone` (an IANA name), as a Date whose LOCAL
 * fields read that wall clock. An empty or unsupported zone returns `now` untouched, i.e. the
 * device's own local time.
 */
export function toWallClock(now, timeZone) {
  if (!timeZone) return now;
  try {
    const shifted = new Date(now.toLocaleString('en-US', { timeZone }));
    return Number.isNaN(shifted.getTime()) ? now : shifted;
  } catch {
    // RangeError: unknown zone, or an engine without IANA zone data.
    return now;
  }
}

/** `pt_BR` (player config form) and `pt-BR` both → `pt-BR`; empty → undefined (engine default). */
export function normalizeLocale(locale) {
  if (!locale) return undefined;
  return locale.replace('_', '-');
}

function pad2(n) {
  return n < 10 ? `0${n}` : String(n);
}

/** `{ hours, minutes, period }` — `period` is 'AM'/'PM' for 12h, '' for 24h ("09:05"). */
export function formatTime(wall, hourFormat) {
  const h = wall.getHours();
  const minutes = pad2(wall.getMinutes());
  if (hourFormat === '12h') {
    return { hours: String(h % 12 === 0 ? 12 : h % 12), minutes, period: h < 12 ? 'AM' : 'PM' };
  }
  return { hours: pad2(h), minutes, period: '' };
}

function safeLocaleDate(wall, locale, options) {
  try {
    return wall.toLocaleDateString(locale, options);
  } catch {
    return wall.toLocaleDateString(undefined, options);
  }
}

/** `{ weekday: 'Sunday', date: 'October 4, 2026' }` / `{ weekday: 'domingo', date: '4 de outubro de 2026' }`. */
export function formatDate(wall, locale) {
  return {
    weekday: safeLocaleDate(wall, locale, { weekday: 'long' }),
    date: safeLocaleDate(wall, locale, { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

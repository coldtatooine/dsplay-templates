const HOUR_MS = 3600000;
const DAY_MS = 24 * HOUR_MS;

/**
 * The tide extremes from the last six hours (the one just passed still frames the curve) to three days ahead. The answer carries seven days and is kept for three,
 * so the screen cuts its own window.
 */
export default function upcomingTides(tides, now = Date.now()) {
  if (!Array.isArray(tides)) return [];
  return tides.filter((tide) => {
    const time = Date.parse(tide.time);
    return time >= now - 6 * HOUR_MS && time <= now + 3 * DAY_MS;
  });
}

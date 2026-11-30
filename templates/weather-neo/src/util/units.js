// Temperatures arrive already in the media's unit (weather.unit, "C" or "F"); wind in m/s (assumed).

export const isNumber = (value) => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));

/** The unit the media chose ("C" or "F"); the platform sends the values already in it. Anything else, or nothing, is Celsius. */
export const unitOf = (raw) => (String(raw || '').trim().toUpperCase().charAt(0) === 'F' ? 'F' : 'C');

/**
 * The platform's answer carries `weather.display`: the temperatures already in the media's unit, the sun in the location's clock and up to
 * five days. Without it (an older answer) the plain Celsius fields are used. Returns the weather with `unit` ("C" | "F") and those values laid over.
 */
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
    if (display.current[key] !== undefined && display.current[key] !== null && display.current[key] !== '') {
      current[key] = display.current[key];
    }
  });
  const forecast = Array.isArray(display.forecast) && display.forecast.length ? display.forecast : weather.forecast;
  return { ...weather, unit: unitOf(display.unit), current, forecast };
}

/** "27°" (integer, no conversion: the value arrives in the media's unit), or '' without a number. For lists where the unit is already on screen. */
export function tempShort(value) {
  return isNumber(value) ? `${Math.round(Number(value))}°` : '';
}

/** "27°C" / "80°F": the value with its unit letter. */
export function tempText(value, unit) {
  return isNumber(value) ? `${tempShort(value)}${unitOf(unit)}` : '';
}

/**
 * Wind from m/s: 'kmh' (default): "16 km/h" (x 3.6, integer); 'ms': "4,6 m/s" (one decimal). Independent of the temperature unit.
 * '' without a number; 0 shows 0.
 */
export function windText(ms, windUnit, locale) {
  if (!isNumber(ms) || Number(ms) < 0) {
    return '';
  }
  const v = Number(ms);
  if (windUnit === 'ms') {
    const [lng] = String(locale || 'en').toLowerCase().split(/[_-]/);
    const text = v.toFixed(1);
    return `${['pt', 'es', 'it', 'de', 'nl'].indexOf(lng) >= 0 ? text.replace('.', ',') : text} m/s`;
  }
  return `${Math.round(v * 3.6)} km/h`;
}

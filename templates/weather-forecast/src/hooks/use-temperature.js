import { useMedia } from '@dsplay/react-template-utils';

export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

/** The unit the media chose ("C" or "F"): the service sends it in `weather.display.unit`. Anything else, or nothing, is Celsius. */
export function unitOf(media) {
  const display = media && media.result && media.result.data && media.result.data.weather && media.result.data.weather.display;
  return String((display && display.unit) || '').trim().toUpperCase().charAt(0) === 'F' ? 'F' : 'C';
}

/** The unit letter to show next to the main temperature. */
export function useTemperatureUnit() {
  return unitOf(useMedia());
}

/** The temperature in the media's unit (the service's `current` and `forecast` values are always Celsius). */
export function useTemperature(celsius) {
  return useTemperatureUnit() === 'F' ? celsiusToFahrenheit(celsius) : celsius;
}

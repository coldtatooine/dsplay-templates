import { useMemo } from 'react';
import { recolor } from '../../util/palette';
import { animateSvg, iconsMove, withAir } from '../../util/icon-motion';

// the nine icons of the set, as text (our own bundled files, never user content)
const FILES = import.meta.glob('../../assets/weather/*.svg', { query: '?raw', import: 'default', eager: true });
const ICONS = Object.keys(FILES).reduce((all, path) => ({ ...all, [path.replace(/^.*\//, '').replace(/\.svg$/, '')]: FILES[path] }), {});

/**
 * A weather icon (inline SVG), moving unless the system asks for less motion. `light`: the icon sits on the light card.
 * @param {string} name file name without extension, e.g. 'clear-day'
 * @param {number} size rem
 */
function WeatherIcon({ name, size, light }) {
  const markup = useMemo(() => {
    const svg = ICONS[name] || ICONS.clouds;
    return withAir(recolor(iconsMove(true) ? animateSvg(name, svg) : svg, light));
  }, [name, light]);
  return (
    <span
      className="weather-icon"
      style={{ width: `${size}rem`, height: `${size}rem` }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

export default WeatherIcon;

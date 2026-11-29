import { useMemo } from 'react';
import ICONS from '../../util/weather-icons';
import { luminance } from '../../util/color';
import { iconSource } from '../../util/weather';
import { animateSvg, iconsMove } from '../../util/icon-motion';
import { useView } from '../../hooks/view-context';

/** A weather icon (one of the SVGs) recolored for the theme: plain, no tile, no shadow. It moves (sun, clouds, rain...) unless animation is off. */
function Icon({ name, size }) {
  const { theme, settings } = useView();
  const moving = iconsMove(settings.animationEnabled);
  const src = useMemo(
    () => {
      const svg = ICONS[name] || ICONS.clouds;
      return iconSource(moving ? animateSvg(name, svg) : svg, theme.base, luminance(theme.base) > 0.4);
    },
    [name, theme.base, moving],
  );
  return <img className="icon" alt="" src={src} style={{ width: `${size}rem`, height: `${size}rem` }} />;
}

export default Icon;

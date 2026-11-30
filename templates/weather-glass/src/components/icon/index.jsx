import { useView } from '../../hooks/view-context';
import { useMemo } from 'react';
import ICONS from '../../util/icons';
import { animateSvg, iconsMove, withAir } from '../../util/icon-motion';
import './style.sass';

/** A weather icon. On the light theme it sits on a dark seal (1.25 x the icon): the icons are white and yellow. */
function Icon({ name, size, className }) {
  const { theme, settings } = useView();
  const moving = iconsMove(settings.animationEnabled);
  const src = useMemo(() => {
    const svg = ICONS[name] || ICONS.clouds;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(withAir(moving ? animateSvg(name, svg) : svg))}`;
  }, [name, moving]);
  const img = <img className="icon-img" alt="" src={src} style={{ width: `${size}rem`, height: `${size}rem` }} />;
  if (theme.seal) {
    const d = Math.round(size * 1.25 * 10) / 10;
    return (
      <span className={`icon seal ${className || ''}`} style={{ width: `${d}rem`, height: `${d}rem`, borderRadius: `${d / 2}rem` }}>
        {img}
      </span>
    );
  }
  return <span className={`icon ${className || ''}`} style={{ width: `${size}rem`, height: `${size}rem` }}>{img}</span>;
}

export default Icon;

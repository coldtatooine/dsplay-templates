import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { tempText, windText } from '../../util/units';
import Icon from '../icon';
import Range from '../range';
import Company from '../company';
import './style.sass';

/**
 * Bar H (1920x52 = set a, 1920x120 = set b): one flat row.
 * Today only, no forecast days: icon, temperature, city and country, min/max, then humidity, wind and sun.
 * An item that does not fit goes away whole; the city gives way by ellipsis (B keeps a 20 rem floor).
 */
function Bar() {
  const { t } = useTranslation();
  const {
    settings, theme, stage, weather, locale,
  } = useView();
  const { set } = stage;
  // City floor on bar B: 20 rem. Cessions in order: (1) space between blocks 6 -> 4 rem, (2) current icon 6 -> 5.2 rem,
  // (3) cell padding 1.5 -> 1.0 rem. The day label never leaves.
  const [tight, setTight] = useState(0);
  const city = useRef(null);
  useLayoutEffect(() => {
    const el = city.current;
    if (set !== 'b' || !el || !stage.remPx) {
      return;
    }
    if (el.getBoundingClientRect().width / stage.remPx < 20 && tight < 3) {
      setTight(tight + 1);
    }
  }, [set, stage.remPx, tight, weather]);
  const hasMinMax = settings.showMinMax && weather.min !== null && weather.max !== null;

  const items = [];
  if (settings.showDetails && weather.humidity !== null) {
    items.push(`${t('Humidity')} ${Math.round(weather.humidity)}%`);
  }
  if (settings.showDetails && weather.wind !== null) {
    items.push(`${t('Wind')} ${windText(weather.wind, settings.windUnit, locale)}`);
  }
  if (settings.showDetails && weather.sunrise && weather.sunset) {
    items.push(`${t('Sun')} ${weather.sunrise}–${weather.sunset}`);
  }

  return (
    <div className={`bar${tight ? ` tight${tight}` : ''}`} style={{ color: theme.text }}>
      <div className="now-icon"><Icon name={weather.condition.icon} size={set === 'a' ? 6.4 : (tight >= 2 ? 5.2 : 6)} /></div>
      <div className="temp">{tempText(weather.temp, weather.unit)}</div>
      {settings.showCity && weather.city && <div className="city" ref={city}>{weather.city}</div>}
      {hasMinMax && (
        <div className="range" style={{ color: theme.muted }}>
          <Range min={weather.min} max={weather.max} />
        </div>
      )}
      <div className="bar-details" style={{ color: theme.muted }}>
        {items.map((item) => <span className="bar-item" key={item}>{item}</span>)}
      </div>
      {settings.showLogo && <Company />}
    </div>
  );
}

export default Bar;

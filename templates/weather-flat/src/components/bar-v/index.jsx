import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { toUnit, iconName } from '../../util/weather';
import { degrees } from '../../util/format';
import { familyColor } from '../../util/palette';
import detailsOf from '../../util/details';
import WeatherIcon from '../weather-icon';
import LogoTile from '../logo-tile';
import './style.sass';

/** Vertical bar (20 x 192 rem): a column on the color of the weather family, today only (no forecast days); the logo tile (16 x 10) in the footer. */
function BarV() {
  const { t } = useTranslation();
  const { stage, settings, weather, theme } = useView();
  const { current, group, day } = weather;
  const solid = settings.weatherBackground === 'solid';
  const background = solid ? theme.primary : familyColor(group.family, day);
  const ink = solid ? theme.onPrimary : '#FFFFFF';
  const muted = solid ? ink : 'rgba(255,255,255,0.8)';
  const d = detailsOf(current, settings.windUnit, weather.locale);
  const items = settings.showDetails ? [
    d.humidity !== null && { key: 'Humidity', value: `${d.humidity}%` },
    d.wind && { key: 'Wind', value: `${d.wind.value} ${d.wind.label}` },
    d.sun && { key: 'Sun', value: d.sun, small: true },
  ].filter(Boolean) : [];
  const description = group.group === 'unknown' && current.description ? current.description : t(group.text);
  const anim = settings.animationEnabled ? ' fade-in' : '';
  return (
    <div className={`bar-v${anim}`} style={{ backgroundColor: background, color: ink }}>
      <WeatherIcon name={iconName(group.icon, day)} size={14} />
      <div className="temp">{degrees(toUnit(current.temp), settings.unit)}</div>
      {settings.showMinMax && (
        <div className="minmax" style={{ color: muted }}>
          <span className="hi"><i className="tri up" />{degrees(toUnit(current.max))}</span>
          <span className="lo"><i className="tri down" />{degrees(toUnit(current.min))}</span>
        </div>
      )}
      {settings.showCity && weather.city && <div className="city">{weather.city}</div>}
      {settings.showDescription && stage.h >= 150 && <div className="description" style={{ color: muted }}>{description}</div>}
      <div className="facts">
        {items.map((item) => (
          <div className="fact" key={item.key}>
            <div className="label" style={{ color: muted }}>{t(item.key)}</div>
            <div className={`value${item.small ? ' small' : ''}`}>{item.value}</div>
          </div>
        ))}
      </div>
      {settings.showLogo && <div className="bar-logo"><LogoTile height={10} minWidth={16} inset={4.5} /></div>}
    </div>
  );
}

export default BarV;

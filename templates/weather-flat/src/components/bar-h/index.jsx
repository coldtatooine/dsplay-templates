import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { degrees } from '../../util/format';
import { familyColor } from '../../util/palette';
import { toUnit, iconName } from '../../util/weather';
import detailsOf from '../../util/details';
import WeatherIcon from '../weather-icon';
import LogoTile from '../logo-tile';
import './style.sass';

/** Horizontal bar (12 rem tall, scaled by height): one line about today on the color of the weather family (no forecast days), original icons. */
function BarH() {
  const { t } = useTranslation();
  const { stage, settings, weather, theme } = useView();
  const { current, group, day } = weather;
  const solid = settings.weatherBackground === 'solid';
  const background = solid ? theme.primary : familyColor(group.family, day);
  const ink = solid ? theme.onPrimary : '#FFFFFF';
  const muted = solid ? ink : 'rgba(255,255,255,0.8)';
  // 192 rem wide (a 120 px bar): compact, no description; much wider (a 52 px bar, 443 rem): the description fits too
  const compact = stage.w < 300;
  const city = settings.showCity ? weather.city : '';
  const description = group.group === 'unknown' && current.description ? current.description : t(group.text);
  const d = detailsOf(current, settings.windUnit, weather.locale);
  // rough room used by the fixed parts (rem); the description needs >= 56 rem spare
  const used = 8 + (city ? Math.min(city.length * 2.4, 60) + 6 : 0) + 6.4 + 3 + 15 + (settings.showMinMax ? 28 : 0) + (settings.showLogo ? 26 : 0);
  const showDescription = !compact && settings.showDescription && stage.w - used >= 160;
  // the details that exist (humidity, wind, sun); an item that does not fit goes away whole
  const items = settings.showDetails ? [
    d.humidity !== null && `${t('Humidity')} ${d.humidity}%`,
    d.wind && `${t('Wind')} ${d.wind.value} ${d.wind.label}`,
    d.sun && `${t('Sun')} ${d.sun}`,
  ].filter(Boolean) : [];
  const anim = settings.animationEnabled ? ' fade-in' : '';

  return (
    <div className={`bar-h${compact ? ' compact' : ''}${anim}`} style={{ backgroundColor: background, color: ink }}>
      {city && <div className="city">{city}</div>}
      <WeatherIcon name={iconName(group.icon, day)} size={compact ? 8 : 6.4} />
      <div className="temp">{degrees(toUnit(current.temp), settings.unit)}</div>
      {settings.showMinMax && (
        <div className="minmax" style={{ color: muted }}><span className="hi"><i className="tri up" />{degrees(toUnit(current.max))}</span>
          <span className="lo"><i className="tri down" />{degrees(toUnit(current.min))}</span></div>
      )}
      {showDescription && <div className="description" style={{ color: muted }}>{description}</div>}
      <div className="details" style={{ color: muted }}>
        {items.map((item) => <span className="detail" key={item}>{item}</span>)}
      </div>
      {settings.showLogo && <div className="bar-logo"><LogoTile height={compact ? 8 : 8.4} minWidth={compact ? 18 : 20} inset={2.8} /></div>}
    </div>
  );
}

export default BarH;

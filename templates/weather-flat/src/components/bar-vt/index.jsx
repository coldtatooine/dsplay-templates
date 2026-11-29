import { useView } from '../../hooks/view-context';
import { toUnit, iconName } from '../../util/weather';
import { degrees } from '../../util/format';
import { familyColor } from '../../util/palette';
import detailsOf from '../../util/details';
import { useTranslation } from 'react-i18next';
import WeatherIcon from '../weather-icon';
import './style.sass';

/**
 * Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit, the maximum and the minimum, then
 * humidity, wind and sun, spread over the height, on the color of the weather family (today only). Nothing else fits at this width: no city, texts or logo.
 */
function BarVT() {
  const { t } = useTranslation();
  const { settings, weather, theme } = useView();
  const { current, group, day } = weather;
  const solid = settings.weatherBackground === 'solid';
  const background = solid ? theme.primary : familyColor(group.family, day);
  const ink = solid ? theme.onPrimary : '#FFFFFF';
  const d = detailsOf(current, settings.windUnit, weather.locale);
  const items = settings.showDetails ? [
    d.humidity !== null && { key: 'Humidity', value: `${d.humidity}%` },
    d.wind && { key: 'Wind', value: `${d.wind.value} ${d.wind.label}` },
    d.sun && { key: 'Sun', value: d.sun, sun: true },
  ].filter(Boolean) : [];
  const anim = settings.animationEnabled ? ' fade-in' : '';
  return (
    <div className={`bar-vt${anim}`} style={{ backgroundColor: background, color: ink }}>
      <WeatherIcon name={iconName(group.icon, day)} size={6} />
      <div className="temp">{degrees(toUnit(current.temp), settings.unit)}</div>
      {settings.showMinMax && (
        <div className="mm">
          <div><i className="tri up" />{degrees(toUnit(current.max))}</div>
          <div><i className="tri down" />{degrees(toUnit(current.min))}</div>
        </div>
      )}
      {items.map((item) => (
        <div className="fact" key={item.key}>
          <div className="label">{t(item.key).slice(0, 3)}</div>
          <div className="value">{item.sun ? item.value.split('–').map((x) => <div key={x}>{x}</div>) : item.value}</div>
        </div>
      ))}
    </div>
  );
}

export default BarVT;

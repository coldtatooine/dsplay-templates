import { useView } from '../../hooks/view-context';
import { DAYS } from '../../util/layout';
import { toUnit, iconName, groupOf } from '../../util/weather';
import { degrees } from '../../util/format';
import { familyColor } from '../../util/palette';
import WeatherIcon from '../weather-icon';
import './style.sass';

/**
 * Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit and the days as an icon and the maximum,
 * spread over the height, on the color of the weather family. Nothing else fits at this width: no city, texts or logo.
 */
function BarVT() {
  const { settings, weather, theme } = useView();
  const { current, group, day } = weather;
  const solid = settings.weatherBackground === 'solid';
  const background = solid ? theme.primary : familyColor(group.family, day);
  const ink = solid ? theme.onPrimary : '#FFFFFF';
  const days = Math.min(DAYS, weather.forecast.length);
  const anim = settings.animationEnabled ? ' fade-in' : '';
  return (
    <div className={`bar-vt${anim}`} style={{ backgroundColor: background, color: ink }}>
      <WeatherIcon name={iconName(group.icon, day)} size={6} />
      <div className="temp">{degrees(toUnit(current.temp), settings.unit)}</div>
      {Array.from({ length: days }, (_, i) => {
        const item = weather.forecast[i];
        return (
          <div className="forecast-day" key={item.date || i}>
            <WeatherIcon name={iconName(groupOf(item.code).icon, true)} size={4.2} />
            <span className="hi">{degrees(toUnit(item.max))}</span>
          </div>
        );
      })}
    </div>
  );
}

export default BarVT;

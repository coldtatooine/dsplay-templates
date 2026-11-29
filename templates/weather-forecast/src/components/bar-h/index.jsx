import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/**
 * Horizontal bar (12 rem tall: 1920x56, 1920x81, 1920x120, 1920x240): the icon, the temperature with its unit, the city, min and max, the
 * details in one line (what does not fit ends in an ellipsis). Today only, no forecast days.
 */
function BarH() {
  const { t } = useTranslation();
  const { weather } = useView();
  const details = [];
  if (weather.humidity !== null) {
    details.push(`${t('Humidity')} ${weather.humidity}%`);
  }
  if (weather.wind !== null) {
    details.push(`${t('Wind')} ${weather.wind} km/h`);
  }
  if (weather.sunrise && weather.sunset) {
    details.push(`${t('Sun')} ${weather.sunrise}–${weather.sunset}`);
  }
  return (
    <div className="bar-h" style={{ background: gradientOf(weather.code, weather.day) }}>
      <WeatherIcon name={iconOf(weather.code, weather.day)} size={8.4} />
      <div className="temp">{`${weather.temp}°${weather.unit}`}</div>
      <div className="city">{[weather.city, weather.country].filter(Boolean).join(' - ')}</div>
      {weather.min !== null && weather.max !== null && <div className="minmax"><span className="hi"><i className="tri up" />{`${weather.max}°`}</span><span className="lo"><i className="tri down" />{`${weather.min}°`}</span></div>}
      <div className="details-line">{details.join('   ·   ')}</div>
    </div>
  );
}

export default BarH;

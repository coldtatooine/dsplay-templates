import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { formatDay, gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/**
 * Horizontal bar (12 rem tall: 1920x56, 1920x81, 1920x120, 1920x240): the icon, the temperature with its unit, the city, min and max, the
 * details in one line when the bar is wide enough, and the five days as an icon and the maximum.
 */
function BarH() {
  const { t } = useTranslation();
  const { stage, weather, locale } = useView();
  const roomy = stage.w >= 230;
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
      <div className="city">{weather.city}</div>
      {weather.min !== null && weather.max !== null && <div className="minmax">{`${weather.min}°/${weather.max}°`}</div>}
      {roomy && details.length > 0 && <div className="details-line">{details.join(' · ')}</div>}
      <div className="bar-days">
        {weather.forecast.map((item, i) => {
          const label = formatDay(item.date, locale);
          return (
            <span className="bar-day" key={item.date || i}>
              <span className="d">{label ? label.day : ''}</span>
              <WeatherIcon name={iconOf(item.code, true)} size={5.4} />
              <b>{`${item.max}°`}</b>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default BarH;

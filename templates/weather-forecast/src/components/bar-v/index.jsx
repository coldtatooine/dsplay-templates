import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { formatDay, gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** Vertical bar (about 200 px wide): a column with the icon, the temperature and its unit, the city, the details and the five days. */
function BarV() {
  const { t } = useTranslation();
  const { weather, locale } = useView();
  return (
    <div className="bar-v" style={{ background: gradientOf(weather.code, weather.day) }}>
      <WeatherIcon name={iconOf(weather.code, weather.day)} size={12} />
      <div className="temp">{`${weather.temp}°${weather.unit}`}</div>
      {weather.min !== null && weather.max !== null && <div className="minmax">{`${weather.min}° / ${weather.max}°`}</div>}
      <div className="city">{weather.city}</div>
      <div className="desc">{weather.description}</div>
      <div className="facts">
        {weather.humidity !== null && <div>{`${t('Humidity')} ${weather.humidity}%`}</div>}
        {weather.wind !== null && <div>{`${t('Wind')} ${weather.wind} km/h`}</div>}
        {weather.sunrise && weather.sunset && <div>{`${weather.sunrise} – ${weather.sunset}`}</div>}
      </div>
      <div className="vdays">
        {weather.forecast.map((item, i) => {
          const label = formatDay(item.date, locale);
          return (
            <div className="vday" key={item.date || i}>
              <span className="d">{label ? label.day : ''}</span>
              <WeatherIcon name={iconOf(item.code, true)} size={6.4} />
              <b>{`${item.max}° / ${item.min}°`}</b>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BarV;

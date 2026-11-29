import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** Vertical bar (about 200 px wide): a column with the icon, the temperature and its unit, the city, and today's humidity, wind and sun (no forecast days). */
function BarV() {
  const { t } = useTranslation();
  const { weather } = useView();
  return (
    <div className="bar-v" style={{ background: gradientOf(weather.code, weather.day) }}>
      <WeatherIcon name={iconOf(weather.code, weather.day)} size={12} />
      <div className="temp">{`${weather.temp}°${weather.unit}`}</div>
      {weather.min !== null && weather.max !== null && (
        <div className="minmax">
          <span className="hi"><i className="tri up" />{`${weather.max}°`}</span>
          <span className="lo"><i className="tri down" />{`${weather.min}°`}</span>
        </div>
      )}
      <div className="city">{[weather.city, weather.country].filter(Boolean).join(' - ')}</div>
      <div className="desc">{weather.description}</div>
      <div className="facts">
        {weather.humidity !== null && <div className="fact"><div className="fl">{t('Humidity')}</div><div className="fv">{`${weather.humidity}%`}</div></div>}
        {weather.wind !== null && <div className="fact"><div className="fl">{t('Wind')}</div><div className="fv">{`${weather.wind} km/h`}</div></div>}
        {weather.sunrise && weather.sunset && <div className="fact"><div className="fl">{t('Sun')}</div><div className="fv small">{`${weather.sunrise}–${weather.sunset}`}</div></div>}
      </div>
    </div>
  );
}

export default BarV;

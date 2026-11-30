import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit, the maximum and the minimum, then humidity, wind and sun (today only). */
function BarVT() {
  const { t } = useTranslation();
  const { weather } = useView();
  return (
    <div className="bar-vt" style={{ background: gradientOf(weather.code, weather.day) }}>
      <WeatherIcon name={iconOf(weather.code, weather.day)} size={6} />
      <div className="temp">{`${weather.temp}°${weather.unit}`}</div>
      {weather.min !== null && weather.max !== null && (
        <div className="vt-mm">
          <div><i className="tri up" />{`${weather.max}°`}</div>
          <div><i className="tri down" />{`${weather.min}°`}</div>
        </div>
      )}
      {weather.humidity !== null && <div className="vt-fact"><div className="vl">{t('Humidity').slice(0, 3)}</div><b>{`${weather.humidity}%`}</b></div>}
      {weather.wind !== null && <div className="vt-fact"><div className="vl">{t('Wind').slice(0, 3)}</div><b>{`${weather.wind}`}</b><div className="vl">km/h</div></div>}
      {weather.sunrise && weather.sunset && <div className="vt-fact"><div className="vl">{t('Sun').slice(0, 3)}</div><b>{weather.sunrise}</b><b>{weather.sunset}</b></div>}
    </div>
  );
}

export default BarVT;

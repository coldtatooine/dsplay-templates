import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import Details from '../details';
import './style.sass';

const ICON = {
  landscape: 36, portrait: 30, square: 26, wide: 24, strip: 24,
};

/** The current conditions on the gradient of the weather: today, the city, the condition, the icon with the temperature and its unit, min and max, and the details. */
function Now() {
  const { t } = useTranslation();
  const { stage, weather } = useView();
  const { format } = stage;
  return (
    <div className="now" style={{ background: gradientOf(weather.code, weather.day) }}>
      <div className="today-row">
        <span className="today">{t('Today')}</span>
        <span className="city">{[weather.city, weather.country].filter(Boolean).join(' - ')}</span>
      </div>
      <div className="desc">{weather.description}</div>
      <div className="hero">
        <WeatherIcon name={iconOf(weather.code, weather.day)} size={ICON[format] || 24} />
        <div className="reading">
          <div className="temp">
            {weather.temp}
            <small>{`°${weather.unit}`}</small>
          </div>
          {weather.min !== null && weather.max !== null && (
            <div className="minmax">
              <span>
                <i>{t('Min')}</i>
                {` ${weather.min}°`}
              </span>
              <span>
                <i>{t('Max')}</i>
                {` ${weather.max}°`}
              </span>
            </div>
          )}
        </div>
      </div>
      <Details />
    </div>
  );
}

export default Now;

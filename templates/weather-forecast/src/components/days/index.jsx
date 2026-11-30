import { useView } from '../../hooks/view-context';
import { formatDay, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** The forecast: up to five days on the light card. `columns`: side by side (square and wide screens); otherwise one row per day. */
function Days({ columns }) {
  const { weather, locale } = useView();
  if (!weather.forecast.length) {
    return null;
  }
  return (
    <div className={`days ${columns ? 'cols' : 'rows'}`}>
      {weather.forecast.map((item, i) => {
        const label = formatDay(item.date, locale) || { day: '', date: '' };
        return (
          <div className="day" key={item.date || i}>
            <div className="dn">
              <b>{label.day}</b>
              <span>{label.date}</span>
            </div>
            <WeatherIcon name={iconOf(item.code, true)} size={columns ? 11 : 13} light />
            <div className="mm">
              <span className="mn">{`${item.min}°`}</span>
              <span className="mx">{`${item.max}°`}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Days;

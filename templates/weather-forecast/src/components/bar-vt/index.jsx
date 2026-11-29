import { useView } from '../../hooks/view-context';
import { gradientOf, iconOf } from '../../util/weather';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit and the five days as an icon and the maximum. */
function BarVT() {
  const { weather } = useView();
  return (
    <div className="bar-vt" style={{ background: gradientOf(weather.code, weather.day) }}>
      <WeatherIcon name={iconOf(weather.code, weather.day)} size={6} />
      <div className="temp">{`${weather.temp}°${weather.unit}`}</div>
      {weather.forecast.map((item, i) => (
        <div className="vt-day" key={item.date || i}>
          <WeatherIcon name={iconOf(item.code, true)} size={4.2} />
          <b>{`${item.max}°`}</b>
        </div>
      ))}
    </div>
  );
}

export default BarVT;

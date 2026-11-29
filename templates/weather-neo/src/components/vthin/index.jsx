import { useView } from '../../hooks/view-context';
import { tempShort, tempText } from '../../util/units';
import Icon from '../icon';
import './style.sass';

/**
 * Bar VT (a thin vertical bar, 56 to 130 px wide): the condition icon, the temperature with its unit, and the five days as an icon
 * and the maximum, evenly spread over the height. No city, texts or logo: at this width only what reads from a distance stays.
 */
function VThin() {
  const { theme, weather } = useView();
  const days = weather.forecast.slice(0, 5);
  return (
    <div className="vthin" style={{ color: theme.text }}>
      <Icon name={weather.condition.icon} size={6} />
      <div className="temp">{tempText(weather.temp, weather.unit)}</div>
      {days.map((day) => (
        <div className="day" key={day.date} style={{ borderColor: theme.dark }}>
          <Icon name={day.condition.icon} size={4.2} />
          <span className="max">{tempShort(day.max)}</span>
        </div>
      ))}
    </div>
  );
}

export default VThin;

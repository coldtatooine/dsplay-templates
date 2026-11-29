import { useView } from '../../hooks/view-context';
import { conditionOf, temperature } from '../../util/weather';
import Icon from '../icon';
import './style.sass';

/**
 * Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit and the days as an icon and the maximum,
 * spread over the height. Nothing else fits at this width: no city, texts or logo.
 */
function BarVT() {
  const { theme, settings, data } = useView();
  const { current } = data;
  const cond = conditionOf(current.code, data.day);
  return (
    <div className="bar-vt" style={{ color: theme.text }}>
      <Icon name={cond.icon} size={6} />
      <div className="v-temp">{`${temperature(current.temp)}°${settings.unit}`}</div>
      {data.days.map((d, i) => (
        <div className="v-day" key={d.date + String(i)}>
          <Icon name={conditionOf(d.code, true).icon} size={4.2} />
          <span className="v-max">{`${temperature(d.max)}°`}</span>
        </div>
      ))}
    </div>
  );
}

export default BarVT;

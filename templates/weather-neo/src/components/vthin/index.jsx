import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import Icon from '../icon';
import { Tri } from '../range';
import { detailItems } from '../details';
import { tempShort, tempText } from '../../util/units';
import './style.sass';

/**
 * Bar VT (a thin vertical bar, 56 to 130 px wide): the condition icon, the temperature with its unit, the maximum and the minimum,
 * then humidity, wind and sun, evenly spread over the height. No city, texts or logo: at this width only what reads from a distance stays.
 * Today only, no forecast days.
 */
function VThin() {
  const { t } = useTranslation();
  const { theme, settings, weather, locale } = useView();
  const items = settings.showDetails ? detailItems(t, weather, settings, locale) : [];
  const hasMinMax = settings.showMinMax && weather.min !== null && weather.max !== null;
  return (
    <div className="vthin" style={{ color: theme.text }}>
      <Icon name={weather.condition.icon} size={6} />
      <div className="temp">{tempText(weather.temp, weather.unit)}</div>
      {hasMinMax && (
        <div className="mm">
          <div><Tri up />{tempShort(weather.max)}</div>
          <div><Tri />{tempShort(weather.min)}</div>
        </div>
      )}
      {items.map((item) => (
        <div className="fact" key={item.key} style={{ borderColor: theme.dark }}>
          <div className="label" style={{ color: theme.muted }}>{item.label.slice(0, 3)}</div>
          <div className="value">{item.key === 'sun' ? item.value.split('–').map((x) => <div key={x}>{x}</div>) : item.value}</div>
        </div>
      ))}
    </div>
  );
}

export default VThin;

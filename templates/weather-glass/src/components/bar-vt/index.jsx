import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { conditionOf, temperature } from '../../util/weather';
import Icon from '../icon';
import { statsOf } from '../stats';
import './style.sass';

/**
 * Thin vertical bar (56 to 130 px wide, 8 rem across): the icon, the temperature with its unit, the maximum and the minimum, then
 * humidity, wind and sun, spread over the height (today only). Nothing else fits at this width: no city, texts or logo.
 */
function BarVT() {
  const { t } = useTranslation();
  const {
    theme, settings, data, locale,
  } = useView();
  const { current } = data;
  const items = settings.showDetails ? statsOf(data, settings, locale) : [];
  const hasRange = Number.isFinite(current.min) && Number.isFinite(current.max);
  const cond = conditionOf(current.code, data.day);
  return (
    <div className="bar-vt" style={{ color: theme.text }}>
      <Icon name={cond.icon} size={6} />
      <div className="v-temp">{`${temperature(current.temp)}°${settings.unit}`}</div>
      {settings.showMinMax && hasRange && (
        <div className="v-mm">
          <div><i className="tri up" />{`${temperature(current.max)}°`}</div>
          <div><i className="tri down" />{`${temperature(current.min)}°`}</div>
        </div>
      )}
      {items.map((item) => (
        <div className="v-fact" key={item.key}>
          <div className="v-fl">{t(item.key).slice(0, 3)}</div>
          <div className="v-fv">
            {item.small ? item.value.split('–').map((x) => <div key={x}>{x}</div>) : `${item.value}${item.unit ? ` ${item.unit}` : ''}`}
          </div>
        </div>
      ))}
    </div>
  );
}

export default BarVT;

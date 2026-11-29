import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { conditionOf, temperature } from '../../util/weather';
import Icon from '../icon';
import CompanyTile from '../company-tile';
import { conditionText } from '../now';
import { statsOf } from '../stats';
import './style.sass';

/** Vertical bar (no glass): the icon, the temperature, max and min, the city (ellipsis, never gone), the description, today's humidity / wind / sun (no forecast days), the logo. */
function BarV() {
  const { t } = useTranslation();
  const {
    theme, settings, data, locale,
  } = useView();
  const { current } = data;
  const items = settings.showDetails ? statsOf(data, settings, locale) : [];
  const cond = conditionOf(current.code, data.day);
  const hasRange = Number.isFinite(current.min) && Number.isFinite(current.max);
  return (
    <div className="bar-v" style={{ color: theme.text }}>
      <Icon name={cond.icon} size={14} className="v-icon" />
      <div className="v-temp">{`${temperature(current.temp)}°${settings.unit}`}</div>
      {settings.showMinMax && hasRange && (
        <div className="v-mm" style={{ color: theme.muted }}>
          <span className="hi"><i className="tri up" />{`${temperature(current.max)}°`}</span>
          <span className="lo"><i className="tri down" />{`${temperature(current.min)}°`}</span>
        </div>
      )}
      {settings.showCity && data.city && <div className="v-city">{data.city}</div>}
      {settings.showDescription && <div className="v-desc" style={{ color: theme.muted }}>{conditionText(t, cond, current.description)}</div>}
      <div className="v-facts">
        {items.map((item) => (
          <div className="v-fact" key={item.key}>
            <div className="v-fl" style={{ color: theme.muted }}>{t(item.key)}</div>
            <div className={`v-fv${item.small ? ' small' : ''}`}>{`${item.value}${item.unit ? ` ${item.unit}` : ''}`}</div>
          </div>
        ))}
      </div>
      <div className="v-logo"><CompanyTile width={16} height={10} /></div>
    </div>
  );
}

export default BarV;

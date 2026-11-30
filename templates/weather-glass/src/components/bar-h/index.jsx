import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { conditionOf, temperature } from '../../util/weather';
import Icon from '../icon';
import CompanyTile from '../company-tile';
import { conditionText } from '../now';
import { statsOf } from '../stats';
import './style.sass';

/**
 * Horizontal bar (no glass: a line straight on the background; always 12 rem tall): everything about today and no forecast days.
 * city and country, icon, temperature, 12°/27°, the description (thin bar only), humidity / wind / sun, the logo tile.
 * The details take the room that is left and the one that does not fit goes away at the end, never the city.
 */
function BarH() {
  const { t } = useTranslation();
  const {
    theme, stage, settings, data, locale,
  } = useView();
  const thin = stage.remPx * stage.h < 70;
  const { current } = data;
  const items = settings.showDetails ? statsOf(data, settings, locale) : [];
  const cond = conditionOf(current.code, data.day);
  const hasRange = Number.isFinite(current.min) && Number.isFinite(current.max);
  const size = thin
    ? {
      city: 4.6, icon: 6.4, temp: 6, mm: 4.6, stat: 4.4,
    }
    : {
      city: 4.6, icon: 8, temp: 6.5, mm: 3.6, stat: 3.8,
    };
  return (
    <div className={`bar-h${thin ? ' thin' : ''}`} style={{ color: theme.text }}>
      {settings.showCity && data.city && <div className="b-city" style={{ fontSize: `${size.city}rem`, maxWidth: 'none' }}>{data.city}</div>}
      <Icon name={cond.icon} size={size.icon} className="b-icon" />
      <div className="b-temp" style={{ fontSize: `${size.temp}rem` }}>{`${temperature(current.temp)}°${settings.unit}`}</div>
      {settings.showMinMax && hasRange && (
        <div className="b-mm" style={{ fontSize: `${size.mm}rem`, color: theme.muted }}>
          <span className="hi"><i className="tri up" />{`${temperature(current.max)}°`}</span>
          <span className="lo"><i className="tri down" />{`${temperature(current.min)}°`}</span>
        </div>
      )}
      {thin && settings.showDescription && (
        <div className="b-desc" style={{ fontSize: `${size.mm}rem`, color: theme.muted }}>
          {conditionText(t, cond, current.description)}
        </div>
      )}
      <div className="b-stats" style={{ fontSize: `${size.stat}rem` }}>
        {items.map((item) => (
          <span className="b-stat" key={item.key}>
            <span className="b-sl" style={{ color: theme.muted }}>{t(item.key)}</span>
            <span className="b-sv">{`${item.value}${item.unit ? ` ${item.unit}` : ''}`}</span>
          </span>
        ))}
      </div>
      <CompanyTile width={thin ? 20 : 18} height={thin ? 8.4 : 8} className="b-tile" />
    </div>
  );
}

export default BarH;

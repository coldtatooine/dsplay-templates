import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { barShadow } from '../../util/theme';
import { tempText } from '../../util/units';
import Icon from '../icon';
import Range from '../range';
import Company from '../company';
import { cityScale } from '../now';
import { detailItems } from '../details';
import './style.sass';

/** Bar V (200x1920): a column, from the icon to the company tile at the bottom; today's humidity, wind and sun in ONE notch (no forecast days). */
function VBar() {
  const { t } = useTranslation();
  const {
    settings, theme, stage, weather, locale,
  } = useView();
  const { condition } = weather;
  const text = condition.known ? t(condition.text) : (weather.description || t(condition.text));
  const items = settings.showDetails ? detailItems(t, weather, settings, locale) : [];
  const well = { backgroundColor: theme.base, boxShadow: barShadow(theme, 'inset', stage.set) };
  const hasMinMax = settings.showMinMax && weather.min !== null && weather.max !== null;

  return (
    <div className="vbar" style={{ color: theme.text }}>
      <Icon name={condition.icon} size={12} />
      <div className="temp">{tempText(weather.temp, weather.unit)}</div>
      {settings.showCity && weather.city && (
        <div className="city" style={{ fontSize: `${3.2 * cityScale(weather.city)}rem` }}>{weather.city}</div>
      )}
      {settings.showDescription && <div className="description" style={{ color: theme.muted }}>{text}</div>}
      {hasMinMax && (
        <div className="range"><Range min={weather.min} max={weather.max} /></div>
      )}
      {items.length > 0 && (
        <div className="facts" style={well}>
          {items.map((item) => (
            <div className="fact" key={item.key} style={{ borderColor: theme.dark }}>
              <div className="label" style={{ color: theme.muted }}>{item.label}</div>
              <div className={`value${item.small ? ' small' : ''}`}>{item.value}</div>
            </div>
          ))}
        </div>
      )}
      {settings.showLogo && <Company />}
    </div>
  );
}

export default VBar;

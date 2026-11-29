import { useView } from '../../hooks/view-context';
import Now from '../now';
import Stats, { statsOf } from '../stats';
import Day from '../days';
import Panel from '../panel';
import CompanyTile from '../company-tile';

const SIZES = {
  city: 4.6, temp: 17, icon: 20, minmax: 4.2, desc: 3.6, padding: 3,
};
const DAY = {
  day: 3.8, date: 2.6, icon: 7.5, max: 4.6, min: 3.8,
};
const STAT_H = 12;

/**
 * Strip (a tall narrow region, 60 rem across and as tall as the window): the logo (optional) on top, `now`, the details stacked,
 * and the five days as rows at the bottom (about a third of the height).
 */
function Strip() {
  const {
    stage, settings, data, locale,
  } = useView();
  const items = settings.showDetails ? statsOf(data, settings, locale) : [];
  const hasDays = data.days.length > 0;
  const width = stage.w - 8;
  const bottom = stage.h - 4;
  const daysH = hasDays ? (stage.h - 8) * 0.34 : 0;
  const daysTop = bottom - daysH;
  const statsH = items.length * STAT_H + Math.max(0, items.length - 1) * 2.5;
  const statsTop = daysTop - (hasDays ? 3 : 0) - statsH;
  const top = settings.showLogo ? 16 : 4;
  const nowH = statsTop - (items.length ? 3 : 0) - top;
  return (
    <>
      <Now box={{ left: '4rem', top: `${top}rem`, width: `${width}rem`, height: `${nowH}rem` }} s={SIZES} />
      {items.map((item, i) => (
        <Stats
          key={item.key}
          items={[item]}
          box={{ left: '4rem', top: `${statsTop + i * (STAT_H + 2.5)}rem`, width: `${width}rem`, height: `${STAT_H}rem` }}
          s={{
            width, height: STAT_H, radius: 2.4, value: 5.4, sun: 4.6,
          }}
        />
      ))}
      {hasDays && (
        <Panel blur group className="days-group" style={{ left: '4rem', top: `${daysTop}rem`, width: `${width}rem`, height: `${daysH}rem` }}>
          <div className="days-col">
            {data.days.map((d, i) => (
              <Day key={d.date + String(i)} day={d} today={i === 0} variant="row" sizes={DAY} style={{ borderRadius: '3rem' }} />
            ))}
          </div>
        </Panel>
      )}
      {settings.showLogo && (
        <div className="logo-slot" style={{ right: '4rem', top: '4rem' }}>
          <CompanyTile width={18} height={8} />
        </div>
      )}
    </>
  );
}

export default Strip;

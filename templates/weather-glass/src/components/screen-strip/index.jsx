import { useView } from '../../hooks/view-context';
import Now from '../now';
import Stats, { statsOf } from '../stats';
import Day from '../days';
import Panel from '../panel';
import CompanyTile from '../company-tile';

const SIZES = {
  city: 4.6, temp: 13.5, icon: 17, minmax: 4.2, desc: 3.6, padding: 3,
};
const DAY = {
  day: 3.8, date: 2.6, icon: 7.5, max: 4.6, min: 3.8,
};
const STAT_H = 16;
const DAY_H = 11;
const GAP = 2;

/**
 * Strip (a tall narrow region, 60 rem across and as tall as the window): the logo (optional) on top, `now`, the details
 * (humidity and wind side by side, the sun below) and the five days as compact rows at the bottom. The details and the days
 * take the height they need, `now` gets what is left (165 rem is the shortest window a strip is designed for).
 */
function Strip() {
  const {
    stage, settings, data, locale,
  } = useView();
  const items = settings.showDetails ? statsOf(data, settings, locale) : [];
  const rows = [items.filter((i) => !i.small), items.filter((i) => i.small)].filter((r) => r.length);
  const hasDays = data.days.length > 0;
  const width = stage.w - 8;
  const bottom = stage.h - 4;
  const daysH = hasDays ? data.days.length * DAY_H + (data.days.length - 1) * GAP + 4 : 0;
  const daysTop = bottom - daysH;
  const statsH = rows.length * STAT_H + Math.max(0, rows.length - 1) * GAP;
  const statsTop = daysTop - (hasDays ? 3 : 0) - statsH;
  const top = settings.showLogo ? 16 : 4;
  const nowH = statsTop - (rows.length ? 3 : 0) - top;
  return (
    <>
      <Now box={{ left: '4rem', top: `${top}rem`, width: `${width}rem`, height: `${nowH}rem` }} s={SIZES} />
      {rows.map((row, i) => (
        <Stats
          key={row[0].key}
          items={row}
          box={{ left: '4rem', top: `${statsTop + i * (STAT_H + GAP)}rem`, width: `${width}rem`, height: `${STAT_H}rem` }}
          s={{
            width: (width - 3 * (row.length - 1)) / row.length, height: STAT_H, radius: 2.4, value: 5, sun: 4.6, center: true,
          }}
        />
      ))}
      {hasDays && (
        <Panel blur group className="days-group" style={{ left: '4rem', top: `${daysTop}rem`, width: `${width}rem`, height: `${daysH}rem` }}>
          <div className="days-col">
            {data.days.map((d, i) => (
              <Day key={d.date + String(i)} day={d} today={i === 0} variant="row" sizes={DAY} style={{ borderRadius: '3rem', height: `${DAY_H}rem`, marginBottom: i === data.days.length - 1 ? 0 : `${GAP}rem` }} />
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

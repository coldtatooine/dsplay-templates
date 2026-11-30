import { useState } from 'react';
import { useConfig, useInterval, useTemplateVal } from '@dsplay/react-template-utils';
import {
  toWallClock, normalizeLocale, formatTime, formatDate,
} from '../../util/wall-clock';
import './style.sass';

function Clock() {
  const { locale: deviceLocale } = useConfig();
  const city = useTemplateVal('city', '');
  // '24h' | '12h'
  const hourFormat = useTemplateVal('hour_format', '24h');
  // e.g. 'pt-BR'. Empty = the player's own locale.
  const locale = normalizeLocale(useTemplateVal('locale', '') || deviceLocale);
  // IANA zone, e.g. 'America/Sao_Paulo'. Empty = the device's local time.
  const timezone = useTemplateVal('timezone', '');

  const [now, setNow] = useState(() => new Date());
  useInterval(() => setNow(new Date()), 1000);

  const wall = toWallClock(now, timezone);
  const { hours, minutes, period } = formatTime(wall, hourFormat);
  const { weekday, date } = formatDate(wall, locale);
  const minuteProgress = `${((wall.getSeconds() / 60) * 100).toFixed(1)}%`;

  return (
    <div className="clock">
      <div className="city">
        {city && (
          <>
            <span className="city-dot" />
            {city}
          </>
        )}
      </div>
      <div className="reading">
        <div className={period ? 'time has-period' : 'time'}>
          <span>{hours}</span>
          <span className="colon">:</span>
          <span>{minutes}</span>
          {period && <span className="period">{period}</span>}
        </div>
        <div className="date">
          <span className="weekday">{weekday}</span>
          <span className="day">{date}</span>
        </div>
      </div>
      <div className="minute-track">
        <div className="minute-fill" style={{ width: minuteProgress }} />
      </div>
    </div>
  );
}

export default Clock;

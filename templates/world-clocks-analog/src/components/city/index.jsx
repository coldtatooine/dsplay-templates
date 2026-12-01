import { useMemo } from 'react';
import moment from 'moment';
import { FitText } from '@dsplay/react-template-utils';
import useLanguage from '../../hooks/use-language';
import Clock from '../clock';
import { utcOffsetMinutes } from '../../services/time-zones';

function City({
  clockClassName = '',
  cellStyle,
  clockStyle,
  cityStyle,
  dateStyle,
  // the horizontal banner: the clock and its name side by side, the height of the strip being what there is
  side = false,
  timeZone,
  name,
  date,
}) {
  const language = useLanguage();

  const instant = date.valueOf();
  const finalDate = useMemo(() => {
    const offset = utcOffsetMinutes(timeZone, instant);
    return offset === undefined ? date : moment(instant).utcOffset(offset);
  }, [date, instant, timeZone]);
  const dateText = useMemo(() => {
    const options = {
      weekday: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
    };
    try {
      return new Date(instant).toLocaleString(language, { ...options, timeZone });
    } catch {
      return new Date(instant).toLocaleString(language, options);
    }
  }, [instant, language, timeZone]);

  if (side) {
    return (
      <div className="ds-grid-item" style={{ ...cellStyle, flexDirection: 'row' }}>
        <div className={`clock-box ${clockClassName}`} style={{ width: '80vh', height: '80vh', flexShrink: 0 }}>
          <Clock className="the-clock" date={finalDate} />
        </div>
        <div className="city" style={{ flex: '1 1 0', width: 'auto', minWidth: 0, height: '45vh', marginLeft: '3vh' }}>
          <FitText>{name}</FitText>
        </div>
      </div>
    );
  }

  return (
    <div className="ds-grid-item" style={cellStyle}>
      <div className={`clock-box ${clockClassName}`} style={clockStyle}>
        <Clock className="the-clock" date={finalDate} />
      </div>
      <div className="city" style={cityStyle}>
        <FitText>{name}</FitText>
      </div>
      <div className="date" style={dateStyle}>
        <FitText className="time">
          {dateText}
        </FitText>
      </div>
    </div>
  );
}

export default City;

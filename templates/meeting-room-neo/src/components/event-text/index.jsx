import { FittedText } from '@dsplay/react-template-utils';
import { box } from '../../util/layout';
import { fitText } from '../../util/fit';
import './style.sass';

const MARKER_W = 0.8;
const MARKER_GAP = 2; // rem between the marker and the text
const LINE = 1.15;

/** The date text: parts joined by a dot (one day, start only) or by a drawn arrow (several days). */
function DateText({ date, stacked }) {
  if (stacked) {
    return date.stack ? date.stack.map((line, i) => <div key={`${line}-${i.toString()}`}>{line}</div>) : date.parts.map((p) => <div key={p}>{p}</div>);
  }
  if (date.kind === 'multi-day') {
    return (
      <>
        {date.parts[0]}
        <span className="arrow" />
        {date.parts[1]}
      </>
    );
  }
  return date.parts.join(' · ');
}

// the arrow takes about two characters of room in the estimate
const dateString = (date) => (date.kind === 'multi-day' ? `${date.parts[0]} ~~ ${date.parts[1]}` : date.parts.join(' · '));

/**
 * Marker + name + date (and, for the wide and the V bar, the place as plain text and the chip), laid out in one block.
 * The name and the place are `FittedText`s: the biggest size, from `max` down to `min`, at which the text, measured as the browser draws it, holds in the lines the format allows.
 * Only a text that does not fit even at `min` is cut.
 */
function EventText({
  L, name, date, place, theme, ended, marker, children,
}) {
  const { sizes } = L;
  const stacked = Boolean(date && date.stack) && L.vbar;
  const [, , w] = L.block;
  const textW = sizes.textW - (marker ? MARKER_GAP + MARKER_W : 0);

  const dateFit = date && (stacked
    ? { size: sizes.date, lines: 4 }
    : fitText(dateString(date), {
      width: textW, height: sizes.date * LINE * 2, base: sizes.date, min: sizes.dateMin, maxLines: 2, bold: false,
    }));

  return (
    <div className={`event-block ${L.align}`} style={{ ...box(L.block), width: `${w}rem` }}>
      <div className="event-row">
        {marker && <div className="marker" style={{ width: `${MARKER_W}rem`, marginRight: `${MARKER_GAP}rem`, backgroundColor: theme.accentText }} />}
        <div className="event-col" style={{ width: `${textW}rem`, color: theme.text }}>
          {name && (
            <FittedText
              as="div"
              className="event-name"
              text={name}
              max={sizes.name}
              min={sizes.nameMin}
              lines={sizes.nameLines}
              style={{ opacity: ended ? 0.7 : 1 }}
            />
          )}
          {date && (
            <div className="event-date" style={{ fontSize: `${dateFit.size}rem`, color: theme.muted, marginTop: name ? '1.2rem' : 0 }}>
              <DateText date={date} stacked={stacked} />
            </div>
          )}
          {children}
          {place && (
            <FittedText
              as="div"
              className="event-place"
              text={place}
              max={sizes.place}
              min={sizes.placeMin}
              lines={sizes.placeLines}
              style={{ marginTop: '1.2rem' }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default EventText;

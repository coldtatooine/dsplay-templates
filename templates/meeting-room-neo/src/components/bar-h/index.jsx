import { FittedText } from '@dsplay/react-template-utils';
import { reliefShadow } from '../../util/theme';
import './style.sass';

/**
 * H bar: "Name · 11–15 jul · Place" with the chip at the right; no logos, no relief (the 120 px bar lifts the chip). The line is a `FittedText`: the biggest size that fits,
 * on two lines in the 120 px bar (12 rem, room for them) and on one in the thin 52 px one; only a text that does not fit even at the smallest size is cut.
 */
function BarH({
  stage, line, chip, theme,
}) {
  const tall = stage.tall;
  const base = tall ? 5.2 : 3.6;
  const min = tall ? 3.2 : 2.8;
  const live = chip && chip.kind === 'live';
  const chipStyle = tall ? {
    backgroundColor: live ? '#3DDC84' : theme.base,
    boxShadow: reliefShadow(theme, 'elevated1'),
    color: live ? '#151618' : theme.text,
    borderRadius: '1.2rem',
    padding: '0.8rem 1.8rem',
  } : { color: theme.text };
  return (
    <div className="bar-h" style={{ color: theme.text, fontSize: `${base}rem`, padding: '0 3rem' }}>
      <div className="bar-line">
        <FittedText as="div" text={line.name + line.rest} max={1} min={min / base} lines={tall ? 2 : 1}>
          {line.name && <b>{line.name}</b>}
          <span style={{ color: theme.muted }}>{line.rest}</span>
        </FittedText>
      </div>
      {chip && <div className="bar-chip" style={{ ...chipStyle, marginLeft: '3rem' }}>{chip.text}</div>}
    </div>
  );
}

export default BarH;

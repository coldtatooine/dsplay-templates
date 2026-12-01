import { FittedText } from '@dsplay/react-template-utils';
import { reliefShadow } from '../../util/theme';
import { box } from '../../util/layout';
import './style.sass';

const PAD = 3; // rem between the card edge and the text

/** The place card: elevated 2, the color of the base, the text color, a `FittedText` of up to `maxLines` lines. */
function PlaceCard({
  rect, text, base, min, maxLines, theme,
}) {
  if (!rect || !text) {
    return null;
  }
  return (
    <div
      className="place-card"
      style={{
        ...box(rect), backgroundColor: theme.base, boxShadow: reliefShadow(theme, 'elevated2'), color: theme.text, padding: `${PAD}rem`,
      }}
    >
      <FittedText as="div" className="place-text" text={text} max={base} min={min} lines={maxLines} />
    </div>
  );
}

export default PlaceCard;

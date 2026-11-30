import { tempShort } from '../../util/units';
import './style.sass';

/** A small triangle: up (warm) before the maximum, down (cool) before the minimum. Plain CSS, no glyph from a font. */
export function Tri({ up }) {
  return <i className={`tri ${up ? 'up' : 'down'}`} aria-hidden="true" />;
}

/** Maximum and minimum on one line: ▲ 27° ▼ 12°. */
function Range({ min, max }) {
  return (
    <span className="range-pair">
      <span className="hi"><Tri up />{tempShort(max)}</span>
      <span className="lo"><Tri />{tempShort(min)}</span>
    </span>
  );
}

export default Range;

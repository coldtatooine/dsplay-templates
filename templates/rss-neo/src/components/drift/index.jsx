import { useMedia } from '@dsplay/react-template-utils';
import { useView } from '../../hooks/view-context';
import useShowFraction from '../../hooks/use-show-fraction';

const ZOOM = 0.26;
const PAN = 3.5;

const reducedMotion = () => {
  try {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
};

/**
 * A box whose content drifts for the whole showing: it zooms 26% and pans 3.5% toward a corner, reaching the end exactly when the
 * media ends. One news zooms in, the next one zooms out (by the media's iteration). The frame around it clips the overflow.
 * Off (a plain box) with `animation_enabled` false or when the device asks for reduced motion. Transform only.
 */
function Drift({
  className, style, children,
}) {
  const media = useMedia();
  const { settings } = useView();
  const done = useShowFraction();
  if (!settings.animationEnabled || reducedMotion()) {
    return <div className={className} style={style}>{children}</div>;
  }
  const reverse = (Number(media && media.iteration) || 0) % 2 === 1;
  const p = reverse ? 1 - done : done;
  const move = `scale(${(1 + ZOOM * p).toFixed(4)}) translate(${(-PAN * p).toFixed(3)}%, ${(-PAN * 0.7 * p).toFixed(3)}%)`;
  return (
    <div
      className={className}
      style={{
        ...style,
        WebkitTransform: move,
        transform: move,
        WebkitTransition: '-webkit-transform 260ms linear, opacity 300ms',
        transition: 'transform 260ms linear, opacity 300ms',
      }}
    >
      {children}
    </div>
  );
}

export default Drift;

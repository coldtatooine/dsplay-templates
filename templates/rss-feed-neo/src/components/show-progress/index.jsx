import { useView } from '../../hooks/view-context';
import useShowFraction from '../../hooks/use-show-fraction';
import './style.sass';

/**
 * A thin line along the bottom edge that fills over the time this media is on screen and is full when it ends
 * (see `useShowFraction`). It is a clock, not a CSS animation, so it never ends late. Transform only.
 */
function ShowProgress() {
  const { theme } = useView();
  const done = useShowFraction();
  return (
    <div className="show-progress">
      <i style={{ backgroundColor: theme.primary, WebkitTransform: `scaleX(${done})`, transform: `scaleX(${done})` }} />
    </div>
  );
}

export default ShowProgress;

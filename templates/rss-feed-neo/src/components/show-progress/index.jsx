import { useEffect, useState } from 'react';
import { useMedia } from '@dsplay/react-template-utils';
import { useView } from '../../hooks/view-context';
import './style.sass';

// when the page started loading: the player counts the media from about then, not from the moment the screen is revealed
const PAGE_START = Date.now() - (typeof performance !== 'undefined' && performance.now ? performance.now() : 0);

/**
 * A thin line along the bottom edge that fills over the time this media is on screen (`media.duration`, 15 s when unknown) and
 * is full when the media ends. It is a clock, not a CSS animation: it starts from how long the page has already been loading
 * (fonts and the photo can take seconds before the screen is revealed), so it never ends late. Transform only.
 */
function ShowProgress() {
  const media = useMedia();
  const { theme } = useView();
  const ms = Number(media && media.duration) > 0 ? Number(media.duration) : 15000;
  const fraction = () => Math.min(1, Math.max(0, (Date.now() - PAGE_START) / ms));
  const [done, setDone] = useState(fraction);
  useEffect(() => {
    const id = setInterval(() => {
      const value = fraction();
      setDone(value);
      if (value >= 1) {
        clearInterval(id);
      }
    }, 250);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ms]);
  return (
    <div className="show-progress">
      <i style={{ backgroundColor: theme.primary, WebkitTransform: `scaleX(${done})`, transform: `scaleX(${done})` }} />
    </div>
  );
}

export default ShowProgress;

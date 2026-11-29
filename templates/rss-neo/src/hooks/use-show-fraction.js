import { useEffect, useState } from 'react';
import { useMedia } from '@dsplay/react-template-utils';

// when the page started loading: the player counts the media from about then, not from the moment the screen is revealed
const PAGE_START = Date.now() - (typeof performance !== 'undefined' && performance.now ? performance.now() : 0);

/**
 * How much of this media's time has gone (0 to 1): `media.duration` (15 s when unknown) counted from the page start, so it is 1
 * when the media ends even if fonts and the photo took seconds to load. Ticks every 250 ms until it reaches 1.
 */
export default function useShowFraction() {
  const media = useMedia();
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
  return done;
}

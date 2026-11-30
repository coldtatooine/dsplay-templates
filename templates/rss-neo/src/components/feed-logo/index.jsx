import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import defaultIcon from '../../assets/image/default-feed-icon.svg';
import './style.sass';

/**
 * The logo of the feed, in a small flat circle with a 0.15 rem ring. Candidates in order: the operator's (`rss_logo`, else
 * `rss_logo_url`), then the channel's own logo (the feed declares it: `media.result.data.logo`), then a default RSS icon bundled
 * with the template (never fetched, so it also shows offline). `onPhoto`: white background (a dark logo would vanish over the photo)
 * and a faint ring; in bars the background is transparent and the ring is the theme's border. The room is kept while it loads.
 * @param {number} size diameter, rem
 */
function FeedLogo({ size, onPhoto, className }) {
  const { feedLogo, theme } = useView();
  const [broken, setBroken] = useState('');
  const own = feedLogo.src && broken !== feedLogo.src;
  const box = {
    width: `${size}rem`,
    height: `${size}rem`,
    border: `0.15rem solid ${onPhoto ? 'rgba(21,22,24,0.10)' : theme.border}`,
    backgroundColor: onPhoto && own ? '#FFFFFF' : 'transparent',
  };
  return (
    <div className={`feed-logo ${className || ''}`} style={box}>
      {!feedLogo.pending && (
        <img src={own ? feedLogo.src : defaultIcon} alt="" onError={() => setBroken(feedLogo.src)} />
      )}
    </div>
  );
}

export default FeedLogo;

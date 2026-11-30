import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import Logo from '../logo';
import './style.sass';

/**
 * The company logo tile (spec M-001b 2.4): `color_logo_background` (white by default), radius 1.2 rem, a 0.15 rem ring in the theme's
 * border color and NO shadow (the RSS is flat); the logo `contain` with 1.4 rem around it. While the operator's logo resolves
 * (max 8 s) the tile keeps its room, empty; with no logo, or on failure, there is no tile at all (no default logo).
 * `show_logo=false` removes the block too. `width` x `height` in rem (18 x 8; 16 x 7 in the square and under the wide QR; 20 x 8.4 in the bar).
 */
function CompanyTile({
  width, height, style, className,
}) {
  const { settings, logo, theme } = useView();
  const [failed, setFailed] = useState(false);
  if (!settings.showLogo || failed || (!logo.pending && !logo.src)) {
    return null;
  }
  return (
    <div
      className={`company-tile ${className || ''}`}
      style={{
        ...style,
        width: `${width}rem`,
        height: `${height}rem`,
        backgroundColor: settings.logoBackground,
        border: `0.15rem solid ${theme.border}`,
        borderRadius: `${settings.rounded ? 1.2 : 0.4}rem`,
      }}
    >
      {!logo.pending && <Logo height={height - 2.8} maxWidth={width - 2.8} onFail={() => setFailed(true)} />}
    </div>
  );
}

export default CompanyTile;

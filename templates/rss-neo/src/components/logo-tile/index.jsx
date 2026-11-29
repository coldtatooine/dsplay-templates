import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import Logo from '../logo';
import './style.sass';

/**
 * The company logo on a flat tile (`color_logo_background`, white by default). The tile keeps its room while the operator's
 * logo resolves (max 8 s); with no logo, or if it fails, there is no tile at all (no default logo). `show_logo=false` removes it too.
 * @param {{ height: number, minWidth: number, inset?: number }} props rem; the logo is `height - inset` tall (breathing room, 2.4 by default)
 */
function LogoTile({ height, minWidth, inset }) {
  const { settings, logo } = useView();
  const [failed, setFailed] = useState(false);
  if (!settings.showLogo || failed || (!logo.pending && !logo.src)) {
    return null;
  }
  return (
    <div
      className="logo-tile"
      style={{
        height: `${height}rem`,
        minWidth: `${minWidth}rem`,
        backgroundColor: settings.logoBackground,
        borderRadius: `${settings.rounded ? 1.2 : 0.4}rem`,
      }}
    >
      {!logo.pending && <Logo height={height - (inset === undefined ? 2.4 : inset)} maxWidth={minWidth - 2.4} onFail={() => setFailed(true)} />}
    </div>
  );
}

export default LogoTile;

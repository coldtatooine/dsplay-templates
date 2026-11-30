import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import './style.sass';

/**
 * The company logo: the operator's (upload, else public link, see `useLogo`). There is no default logo: with none (or if it
 * fails) nothing is drawn. While the operator's logo resolves (up to 8 s) its room is reserved and empty, so nothing flashes.
 * `onFail` tells the caller the image failed to load, so it can drop its tile too.
 */
function Logo({
  height, maxWidth, className, onFail,
}) {
  const { logo } = useView();
  const [broken, setBroken] = useState('');
  if (logo.pending) {
    return <span className={`logo reserved ${className || ''}`} style={{ width: `${height}rem`, height: `${height}rem` }} />;
  }
  if (!logo.src || broken === logo.src) {
    return null;
  }
  return (
    <img
      className={`logo ${className || ''}`}
      src={logo.src}
      alt=""
      style={{ height: `${height}rem`, maxWidth: `${maxWidth || height * 4}rem` }}
      onError={() => {
        setBroken(logo.src);
        if (onFail) {
          onFail();
        }
      }}
    />
  );
}

export default Logo;

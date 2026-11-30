import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import './style.sass';

/**
 * The operator's logo (upload, else public link, see `useLogo`); nothing when there is none or it breaks: the logo is optional and the
 * template ships no logo of its own. While it resolves (up to 8 s) its room is reserved and empty, so nothing flashes.
 */
function Logo({
  height, maxWidth, className,
}) {
  const { logo } = useView();
  const [broken, setBroken] = useState('');
  if (logo.pending) {
    return <span className={`logo reserved ${className || ''}`} style={{ width: `${height}rem`, height: `${height}rem` }} />;
  }
  const src = logo.src && broken !== logo.src ? logo.src : '';
  if (!src) {
    return null;
  }
  return (
    <img
      className={`logo ${className || ''}`}
      src={src}
      alt=""
      style={{ height: `${height}rem`, maxWidth: `${maxWidth || height * 4}rem` }}
      onError={() => setBroken(logo.src)}
    />
  );
}

export default Logo;

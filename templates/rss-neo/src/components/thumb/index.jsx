import { useState } from 'react';
import { useView } from '../../hooks/view-context';
import defaultCover from '../../assets/image/default-cover.svg';
import Photo from '../photo';
import './style.sass';

/** A thumbnail: the photo with a radius, flat. A missing or broken image shows the cover bundled with the template. */
function Thumb({ src, size }) {
  const { theme, settings } = useView();
  const [failed, setFailed] = useState('');
  const radius = `${settings.rounded ? 1.2 : 0.4}rem`;
  const source = src && failed !== src ? src : defaultCover;
  return (
    <div
      className="thumb"
      style={{
        width: `${size}rem`, height: `${size}rem`, borderRadius: radius, backgroundColor: theme.base,
      }}
    >
      <Photo small src={source} frameRatio={1} radius={radius} onError={() => setFailed(src)} />
    </div>
  );
}

export default Thumb;

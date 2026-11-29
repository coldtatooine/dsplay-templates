import { useMedia } from '@dsplay/react-template-utils';
import { useView } from '../../hooks/view-context';
import './style.sass';

/**
 * A thin line along the bottom edge that fills over the time this media is on screen (`media.duration`, 15 s when unknown):
 * the news "clock". Only drawn while the animations are on; transform only.
 */
function ShowProgress() {
  const media = useMedia();
  const { theme } = useView();
  const ms = Number(media && media.duration) > 0 ? Number(media.duration) : 15000;
  return (
    <div className="show-progress">
      <i style={{ backgroundColor: theme.primary, WebkitAnimationDuration: `${ms}ms`, animationDuration: `${ms}ms` }} />
    </div>
  );
}

export default ShowProgress;

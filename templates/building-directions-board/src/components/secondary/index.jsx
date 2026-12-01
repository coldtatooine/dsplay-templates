import { useTranslation } from 'react-i18next';
import { FittedText } from '@dsplay/react-template-utils';
import './style.sass';

const DIRECTION_ANGLES = {
  left: 0,
  down_right: 45,
  down: 90,
  down_left: 135,
  right: 180,
  up_left: 225,
  up: 270,
  up_right: 315,
};

/** One place of the building: its logo, its name and floor, and where it is (a short text and the arrow). Every text is a FittedText inside a box that carries the format's size: the biggest size that fits, from that size down to half of it, on up to two lines. */
function SecondaryContainer({
  logo, direction, name, place, floor, seta,
}) {
  const { t } = useTranslation();
  const angle = DIRECTION_ANGLES[direction] || 0;

  return (
    <div className="secondary-container">
      <div className="left-content">
        <img src={logo} alt={t('Logo')} />
      </div>
      <div className="center-content">
        <div className="name"><FittedText as="p" text={name || ''} max={1} min={0.5} lines={2} /></div>
        <div className="description"><FittedText as="p" text={floor || ''} max={1} min={0.5} lines={2} /></div>
      </div>
      <div className="right-content">
        <div className="place"><FittedText as="p" text={place || ''} max={1} min={0.5} lines={2} /></div>
        <img
          src={seta}
          alt={t('Direction')}
          style={{
            transform: `rotate(${angle}deg)`,
          }}
        />
      </div>
    </div>
  );
}

export default SecondaryContainer;

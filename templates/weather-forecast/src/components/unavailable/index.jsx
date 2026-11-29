import { useTranslation } from 'react-i18next';
import WeatherIcon from '../weather-icon';
import './style.sass';

/** No usable weather in the media: a cloud and the text. */
function Unavailable() {
  const { t } = useTranslation();
  return (
    <div className="unavailable" role="status">
      <WeatherIcon name="clouds" size={16} />
      <div className="message">{t('Weather unavailable')}</div>
    </div>
  );
}

export default Unavailable;

import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';

/** The three cards of the current conditions: humidity, wind and the sun (sunrise and sunset in the location's clock). A missing figure leaves its card out. */
function Details() {
  const { t } = useTranslation();
  const { weather } = useView();
  const cards = [];
  if (weather.humidity !== null) {
    cards.push({ key: 'humidity', label: t('Humidity'), value: `${weather.humidity}%` });
  }
  if (weather.wind !== null) {
    cards.push({ key: 'wind', label: t('Wind'), value: `${weather.wind} km/h` });
  }
  if (weather.sunrise && weather.sunset) {
    cards.push({ key: 'sun', label: t('Sun'), value: `${weather.sunrise} – ${weather.sunset}` });
  }
  if (!cards.length) {
    return null;
  }
  return (
    <div className="details">
      {cards.map((card) => (
        <div className={`detail ${card.key}`} key={card.key}>
          <span className="label">{card.label}</span>
          <span className="value">{card.value}</span>
        </div>
      ))}
    </div>
  );
}

export default Details;

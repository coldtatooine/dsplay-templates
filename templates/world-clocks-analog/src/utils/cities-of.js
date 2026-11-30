import { hasMediaField } from './media-field';

/** The cities to show, in order: the media's own `city_01`..`city_08` when it has any of them (an empty slot is not used), else the template variables of a media made before. */
export default function citiesOf(media, templateCities) {
  const fromMedia = [1, 2, 3, 4, 5, 6, 7, 8].some((n) => hasMediaField(media, `city_0${n}`));
  const slots = fromMedia ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => String(media[`city_0${n}`] == null ? '' : media[`city_0${n}`]).trim()) : templateCities;
  return slots.filter((city) => city);
}

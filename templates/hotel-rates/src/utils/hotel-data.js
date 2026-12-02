const IMAGE_KEYS = Array.from({ length: 10 }, (_, i) => `image_${String(i + 1).padStart(2, '0')}`);
const COMMA_LANGUAGES = ['pt', 'es', 'it', 'de', 'nl', 'fr'];

const text = (value) => (typeof value === 'string' ? value.trim() : '');

/** The rooms of the answer (`hotel-rates/1`), the ones with a name, at most five. */
export function roomsOf(result) {
  const rooms = result && Array.isArray(result.rooms) ? result.rooms : [];
  return rooms
    .filter((room) => room && text(room.name))
    .slice(0, 5)
    .map((room) => ({ name: text(room.name), price: text(room.price), description: text(room.description) }));
}

/** The photos the media has, in slot order: the values of `image_01` to `image_10` that are set (empty slots are skipped). */
export function imagesOf(template) {
  const values = template || {};
  return IMAGE_KEYS.map((key) => text(values[key])).filter(Boolean);
}

/** The photo a card shows now: the cards walk through the photos together, so the three on screen are always different while there are three or more. */
export function pickImage(images, card, step) {
  return images.length === 0 ? null : images[(card + step) % images.length];
}

/** A rate as written on the card: a decimal mark of the language, two decimals (four under one), the base after it. */
export function formatRate(value, base, language) {
  const digits = value < 1 ? 4 : 2;
  const fixed = value.toFixed(digits);
  const written = COMMA_LANGUAGES.includes(String(language).slice(0, 2)) ? fixed.replace('.', ',') : fixed;
  return `${written} ${base}`;
}

/** The exchange card: its title and the rates that have a value (an automatic rate with no quote yet is left out). `null` when the media has no card. */
export function exchangeOf(result, language) {
  const exchange = result && result.exchange;
  if (!exchange || !Array.isArray(exchange.rates)) return null;
  const rates = exchange.rates
    .filter((rate) => rate && typeof rate.value === 'number' && rate.value > 0)
    .map((rate) => ({ code: rate.code, text: formatRate(rate.value, exchange.base, language) }));
  return { title: text(exchange.title), rates };
}

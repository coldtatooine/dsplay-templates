/**
 * What the media itself says (its own content), else `fallback` (the template variable of a media made before the field was the media's).
 * A value the media holds but left empty is an answer: the terminal's own time zone, an empty city slot.
 */
export default function mediaField(media, key, fallback) {
  return media && media[key] !== undefined && media[key] !== null ? String(media[key]) : fallback;
}

export const hasMediaField = (media, key) => !!media && media[key] !== undefined && media[key] !== null;

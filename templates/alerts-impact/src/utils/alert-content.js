const has = (media, key) => media && media[key] !== undefined && media[key] !== null;

/**
 * What the alert says. The media's own fields (`icon`, `alert_message`) win; an alert made before them kept both in the template's
 * variables (`template_data`), which are the fallback. An empty media message is a real answer (only the symbol), an empty media icon is not (it falls back).
 */
export default function alertContent(media, templateIcon, templateMessage) {
  const icon = has(media, 'icon') && String(media.icon).trim() ? String(media.icon).trim() : templateIcon;
  const message = has(media, 'alert_message') ? media.alert_message : templateMessage;
  return { icon, message: String(message || '').trim() };
}

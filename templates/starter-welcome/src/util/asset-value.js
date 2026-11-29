// The Android player never sends an empty image variable: it resolves an unset one to a URL ending in
// the literal value, e.g. `https://android-assets.dsplay.tv/media-template-values/logo/null`.
const UNSET_ASSET_SUFFIX = /\/(null|undefined)?$/;

/** The image URL, or '' when the variable is unset (empty, or the player's `/null` stand-in). */
export function assetUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return trimmed && !UNSET_ASSET_SUFFIX.test(trimmed) ? trimmed : '';
}

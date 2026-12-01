import { useMemo } from 'react';
import {
  useConfig, useMedia, useTemplateVal, useTemplateBoolVal, useTemplateIntVal,
} from '@dsplay/react-template-utils';
import useLegacyVal from './use-template-any';
import mediaField, { hasMediaField } from '../utils/media-field';
import buildClockTheme from '../utils/theme';
import {
  zonesPerPage, pageInterval, DEFAULT_ZONES_PER_PAGE, DEFAULT_PAGE_INTERVAL,
} from '../utils/paginate';
import usableImage from '../utils/usable-image';

const SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];
const RELIEF = ['normal', 'strong'];

// `city_01` (new) wins over `city_1` (legacy); an empty first slot is the local time
function useCity(slot) {
  const legacy = useLegacyVal([`city_${slot}`]);
  return useTemplateVal(`city_0${slot}`, slot === 1 && !legacy ? 'Local' : legacy);
}

/**
 * Every template variable (spec world-clocks-analog-neo section 6) with defaults, fallback to the legacy keys (`city_1..8`,
 * `logo`, `theme=sky`) and validation. The new key wins; when it is empty the legacy one is used; then the default.
 * NOT read: `background_image`, `background_image_portrait`, `background_overlay_opacity`, `background` and `clock_theme`
 * (neumorphism needs a smooth surface, and the theme decides the surface).
 */
export default function useSettings() {
  const { locale } = useConfig();
  const media = useMedia();
  const isEnUs = (locale || '').toLowerCase() === 'en_us';

  // a stable list: Main restarts the pagination when it changes, so a new array every render would loop
  // the cities are the media's own (an empty slot is a slot not used); a media made before kept them in the template variables
  const templateCities = SLOTS.map(useCity);
  const fromMedia = SLOTS.some((n) => hasMediaField(media, `city_0${n}`));
  const slots = fromMedia ? SLOTS.map((n) => mediaField(media, `city_0${n}`, '').trim()) : templateCities;
  const citiesKey = slots.filter(Boolean).join('\u0001');
  const cities = useMemo(() => (citiesKey ? citiesKey.split('\u0001') : ['Local']), [citiesKey]);

  // `brand` is the logo file, as in the old template (the one name both share, so the media's form writes the same variable to either); `logo` and `sponsor_logo` are still read
  const legacyLogo = useLegacyVal(['logo', 'sponsor_logo']);
  const templateLogoUrl = useTemplateVal('logo_url', '');
  const themeValue = useTemplateVal('theme', 'light');
  const theme = themeValue === 'dark' || themeValue === 'sky' ? 'dark' : 'light'; // `sky` was removed
  const relief = useTemplateVal('relief_strength', 'normal');
  const timeFormat = useTemplateVal('time_format', isEnUs ? '12h' : '24h');

  const look = buildClockTheme({
    theme,
    clockTheme: 'default',
    background: useTemplateVal('background_color', ''),
    primary: useTemplateVal('color_primary', ''),
    reliefStrength: RELIEF.includes(relief) ? relief : 'normal',
  });

  return {
    // nothing filled: one local clock, never an empty screen
    cities,
    look,
    hour12: timeFormat === '12h',
    showDayOffset: useTemplateBoolVal('show_day_offset', true),
    logo: usableImage(useTemplateVal('brand', legacyLogo)),
    logoUrl: mediaField(media, 'logo_url', templateLogoUrl),
    logoBackground: useTemplateVal('color_logo_background', '#FFFFFF'),
    showLogo: useTemplateBoolVal('show_logo', true),
    showMap: useTemplateBoolVal('show_map', true),
    zonesPerPage: zonesPerPage(useTemplateIntVal('zones_per_page', DEFAULT_ZONES_PER_PAGE)),
    // the longest a page stays; the time itself comes from the media's duration (`pagePeriodMs`)
    pageInterval: pageInterval(useTemplateIntVal('page_interval', DEFAULT_PAGE_INTERVAL)),
    durationMs: Number(media && media.duration),
    showPageIndicator: useTemplateBoolVal('show_page_indicator', true),
    animationEnabled: useTemplateBoolVal('animation_enabled', true),
  };
}

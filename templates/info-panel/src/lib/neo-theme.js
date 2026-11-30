import {
  contrast, luminance, mix, parseColor, scale, toHex,
} from './color';

// Light comes from the top-left: L is the highlight (top/left), D the shade (bottom/right).
// Every card has the same color as the base, which is what makes the relief work.
const PRESETS = {
  light: {
    base: '#E4E9F0',
    light: '#FFFFFF',
    dark: '#9AA8BE',
    darkStrong: '#8F9DB4',
    lightStrong: '#FFFFFF',
    text: '#151618',
    muted: '#4A4F57',
    primary: '#1F5FA3',
    onPrimary: '#FFFFFF',
  },
  dark: {
    base: '#23272E',
    light: '#3A414D',
    dark: '#0E1013',
    darkStrong: '#07080A',
    lightStrong: '#454C59',
    text: '#F2F4F8',
    muted: '#B8C0CC',
    primary: '#6DB3F2',
    onPrimary: '#151618',
  },
};

const MIN_TEXT_CONTRAST = 4.5;

function readable(color, base, fallback) {
  return parseColor(color) && contrast(color, base) >= MIN_TEXT_CONTRAST ? color : fallback;
}

/** Highlight and shade for any base color (rule of the spec, section 3.2). */
export function shadowsFor(base) {
  const lum = luminance(base);
  if (lum < 0.02) {
    return {
      light: mix(base, '#FFFFFF', 0.14), dark: '#000000', lightStrong: mix(base, '#FFFFFF', 0.22), darkStrong: '#000000',
    };
  }
  if (lum > 0.85) {
    return {
      light: '#FFFFFF', dark: scale(base, 0.7), lightStrong: '#FFFFFF', darkStrong: scale(base, 0.6),
    };
  }
  if (lum > 0.4) {
    return {
      light: mix(base, '#FFFFFF', 0.6), dark: scale(base, 0.72), lightStrong: '#FFFFFF', darkStrong: scale(base, 0.62),
    };
  }
  return {
    light: mix(base, '#FFFFFF', 0.12), dark: scale(base, 0.45), lightStrong: mix(base, '#FFFFFF', 0.2), darkStrong: scale(base, 0.35),
  };
}

/**
 * @param {object} options
 * @param {string} options.mode 'light' | 'dark' | 'custom'
 * @param {string} [options.primary]
 * @param {string} [options.text]
 * @param {string} [options.background]
 * @param {string} [options.reliefStrength] 'normal' | 'strong'
 */
export default function buildTheme({
  mode, primary, text, background, reliefStrength,
}) {
  const strong = reliefStrength === 'strong';
  const preset = PRESETS[mode === 'dark' ? 'dark' : 'light'];
  let theme;

  if (mode === 'custom' && parseColor(background)) {
    const base = toHex(parseColor(background));
    const shades = shadowsFor(base);
    // the preset inks first; mid grays need pure black/white to reach 4.5:1
    const defaultText = ['#151618', '#F2F4F8', '#000000', '#FFFFFF']
      .find((ink) => contrast(ink, base) >= MIN_TEXT_CONTRAST)
      || (contrast('#000000', base) >= contrast('#FFFFFF', base) ? '#000000' : '#FFFFFF');
    const color = readable(text, base, defaultText);
    const accent = parseColor(primary) ? primary : preset.primary;
    theme = {
      base,
      ...shades,
      text: color,
      muted: mix(color, base, 0.3),
      primary: accent,
      onPrimary: contrast('#FFFFFF', accent) >= contrast('#151618', accent) ? '#FFFFFF' : '#151618',
    };
  } else {
    theme = { ...preset };
  }

  const out = {
    mode,
    base: theme.base,
    light: strong ? theme.lightStrong : theme.light,
    dark: strong ? theme.darkStrong : theme.dark,
    text: theme.text,
    muted: readable(theme.muted, theme.base, theme.text),
    primary: theme.primary,
    onPrimary: theme.onPrimary,
    strong,
  };
  // smooth flat panel used when there is no photo at all: accent at 15% over the base
  out.panel = mix(out.base, out.primary, 0.15);
  // the accent as TEXT (category, "Read more"): only when it reads on the base, else the text color
  out.accentText = readable(out.primary, out.base, out.text);
  return out;
}


// offset / blur in em of the element's own type size, so the relief scales with the format; "strong" only enlarges it a little
const SIZES = {
  raised: [0.14, 0.34],
  soft: [0.07, 0.17],
  inset: [0.09, 0.22],
};

const em = (n) => `${Math.round(n * 100) / 100}em`;

/** The two-shadow `box-shadow` of a surface. kind: 'raised' | 'soft' | 'inset'. A plain string: it is never animated. */
export function reliefShadow(theme, kind) {
  const [offset, blur] = SIZES[kind].map((n) => (theme.strong ? n * 1.3 : n));
  if (kind === 'inset') {
    return `inset ${em(offset)} ${em(offset)} ${em(blur)} ${theme.dark}, inset ${em(-offset)} ${em(-offset)} ${em(blur)} ${theme.light}`;
  }
  return `${em(-offset)} ${em(-offset)} ${em(blur)} ${theme.light}, ${em(offset)} ${em(offset)} ${em(blur)} ${theme.dark}`;
}

/**
 * The colors and shadows of the neo styles as plain CSS rules. Chrome 30 has no custom properties, so the theme is written out and injected in a <style>
 * instead of being read from variables; the structure (sizes, spacing) is in style.sass.
 */
export function neoCss(theme) {
  const raised = reliefShadow(theme, 'raised');
  const soft = reliefShadow(theme, 'soft');
  const inset = reliefShadow(theme, 'inset');
  const tiles = ['landscape', 'square', 'portrait', 'tall'].map((f) => `.st-neo.fmt-${f} .fx .w`).join(',');
  return [
    `.st-neo{color:${theme.text}}`,
    `.st-neo .bg{background:${theme.base}}`,
    `.st-neo .q-v{background:${theme.base};color:${theme.text};box-shadow:${inset}}`,
    `.st-neo .q-c,.st-neo .wx-p,.st-neo .sub,.st-neo .clock .date,.st-neo .clock .sep{color:${theme.muted}}`,
    `.st-neo .q-d.up{color:${theme.accentText}}`,
    `.st-neo .q-d.down{color:${theme.muted}}`,
    `.st-neo .logo{background:${theme.base};box-shadow:${soft}}`,
    `.st-neo .ico{background:${theme.primary};color:${theme.onPrimary};box-shadow:${soft}}`,
    `.st-neo .tile,.st-neo .tag,.st-neo .big{color:${theme.accentText}}`,
    `.st-neo .bar{background:${theme.primary}}`,
    `${tiles},.st-neo.fmt-tall.flat > .w{background:${theme.base};box-shadow:${raised}}`,
    `.st-neo .ticker{box-shadow:${inset}}`,
  ].join('\n');
}

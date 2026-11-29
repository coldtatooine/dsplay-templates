// Idle motion of the weather icons, inside the SVG (SMIL: it needs no CSS, so it also runs in old Android WebViews, and an engine
// without SMIL simply shows the still icon). The sun turns, clouds drift, rain and snow fall, the bolt flashes, the mist sways, the
// stars twinkle. The icon files stay still; this adds the <animate*> elements, and `stillSvg` takes them off again (animation off,
// reduced motion). Every loop starts and ends on the resting drawing.

const loop = 'repeatCount="indefinite"';
const move = (values, dur) => `<animateTransform attributeName="transform" type="translate" additive="sum" values="${values}" dur="${dur}" ${loop}/>`;
const fade = (values, dur, extra = '') => `<animate attributeName="opacity" values="${values}" dur="${dur}" ${extra} ${loop}/>`;

const CLOUD = /(<g transform="[^"]*">)(<path d="M20 46h26)/;
const RAYS = /(<g stroke="#FFC83D" stroke-width="3\.2" stroke-linecap="round">)/;
const DISC = '<circle cx="32" cy="32" r="12" fill="#FFC83D"/>';
const BOLT = /<path d="M35 38l-7 10h6l-4 10 10-13h-6z" fill="#FFC83D"\/>/;

const drift = (svg) => svg.replace(CLOUD, `$1${move('-1.5 0;2.5 0;-1.5 0', '9s')}$2`);
const sun = (svg) => svg
  .replace(RAYS, '$1<animateTransform attributeName="transform" type="rotate" from="0 32 32" to="360 32 32" dur="28s" repeatCount="indefinite"/>')
  .replace(DISC, '<circle cx="32" cy="32" r="12" fill="#FFC83D"><animate attributeName="r" values="12;13.2;12" dur="4s" repeatCount="indefinite"/></circle>');
const falling = (svg, color, width, dur, dy) => svg.replace(
  new RegExp(`(<g stroke="${color}" stroke-width="${width}" stroke-linecap="round">)`),
  `$1${move(`0 -3;0 ${dy}`, dur)}${fade('0;1;1;0', dur, 'keyTimes="0;.2;.75;1"')}`,
);

const MOTION = {
  'clear-day': sun,
  'few-clouds-day': (svg) => drift(sun(svg)),
  clouds: drift,
  rain: (svg) => falling(drift(svg), '#9AD1FF', '3\\.4', '1.2s', 5),
  snow: (svg) => falling(drift(svg), '#9AD1FF', '2\\.6', '2.6s', 4),
  thunder: (svg) => drift(svg).replace(BOLT, `<path d="M35 38l-7 10h6l-4 10 10-13h-6z" fill="#FFC83D">${fade('1;1;1;.15;1;.3;1;1', '3.6s', 'keyTimes="0;.5;.6;.64;.68;.72;.78;1"')}</path>`),
  mist: (svg) => svg.replace(/(<g stroke="#FFFFFF" stroke-width="3\.6" stroke-linecap="round">)/, `$1${move('-2.5 0;2.5 0;-2.5 0', '7s')}`),
  'clear-night': (svg) => svg
    .replace('<circle cx="50" cy="14" r="1.8" fill="#FFFFFF"/>', `<circle cx="50" cy="14" r="1.8" fill="#FFFFFF">${fade('1;.2;1', '2.6s')}</circle>`)
    .replace('<circle cx="56" cy="24" r="1.4" fill="#FFFFFF"/>', `<circle cx="56" cy="24" r="1.4" fill="#FFFFFF">${fade('.3;1;.3', '3.4s')}</circle>`)
    .replace(/(<path d="M42 10[^>]*fill="#FFFFFF")\/>/, `$1>${fade('1;.7;1', '6s')}</path>`),
  'few-clouds-night': (svg) => drift(svg).replace(/(<path d="M30 8[^>]*opacity="\.9")\/>/, `$1>${fade('.9;.6;.9', '6s')}</path>`),
};

/** The SVG text with its idle motion added. An icon without a recipe stays as it is. */
export function animateSvg(name, svg) {
  return MOTION[name] ? MOTION[name](svg) : svg;
}

/** True when the visitor asked the system for less motion. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Whether the icons move: the template's animation switch on and no request for less motion. */
export const iconsMove = (animationEnabled) => Boolean(animationEnabled) && !prefersReducedMotion();

/** The drawing has 4 units of air around it (viewBox -4 -4 72 72): the cloud that drifts and the rays that turn never touch the edge of the image and are never cut. */
export function withAir(svg) {
  return svg.replace('viewBox="0 0 64 64"', 'viewBox="-4 -4 72 72"');
}

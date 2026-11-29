// The design screen of each format, in rem (spec weather-neo, section 2). 1 rem = 10 px on the design screen.
// Bars are 12 rem tall (scale by height); the others keep a fixed design size centered on the screen.

/** The height (rem) a strip is designed for: below it the strip scales by its height instead of its width. */
const STRIP_H = 165;

export const DESIGN = {
  land: { w: 192, h: 108 },
  port: { w: 108, h: 192 },
  sq: { w: 108, h: 108 },
  wide: { w: 192, h: 48 },
  v: { w: 20, h: 192 },
  vt: { w: 8 },
  strip: { w: 60 },
};

/** land = landscape, 4:3, 16:9; port = portrait; sq = square; wide = 1920x480; a = 1920x52 (and any bar under 70 px tall); b = 1920x120 (and taller bars, e.g. 1920x81, 1920x240); v = 200x1920; strip = a tall narrow region (below half as wide as tall, over 130 px wide); vt = a thin vertical bar (up to 130 px wide: 120x1920, 81x1920, 56x1920) */
export function setOf(width, height) {
  const ratio = width / Math.max(1, height);
  if (ratio >= 6) {
    return height < 70 ? 'a' : 'b';
  }
  if (ratio <= 1 / 6) {
    return width <= 130 ? 'vt' : 'v';
  }
  if (ratio < 0.5) {
    // a tall narrow region (a side column of a channel): scaled by its width, laid out as one column
    return 'strip';
  }
  if (ratio >= 3) {
    return 'wide';
  }
  if (ratio >= 1.2) {
    return 'land';
  }
  if (ratio > 0.8) {
    return 'sq';
  }
  return 'port';
}

/** @returns {{ set: string, remPx: number, w: number, h: number }} w/h: the design screen in rem */
export default function stageOf(width, height) {
  const set = setOf(width, height);
  let remPx;
  if (set === 'a' || set === 'b') {
    // 12 rem tall by default; a bar taller than its width allows (1920x240) scales by the 192 rem the row needs, centered
    remPx = Math.min(height / 12, width / 192);
  } else if (set === 'strip') {
    // 60 rem across, but a strip that is not very tall (ratio up to 0.5) scales by its height (165 rem), so its content always fits
    remPx = Math.min(width / DESIGN.strip.w, height / STRIP_H);
  } else if (set === 'vt') {
    remPx = width / DESIGN.vt.w;
  } else {
    remPx = Math.min(width / DESIGN[set].w, height / DESIGN[set].h);
  }
  remPx = Math.max(remPx, 0.1);
  const bar = set === 'a' || set === 'b';
  return {
    set,
    remPx,
    w: bar || set === 'strip' ? width / remPx : DESIGN[set].w,
    h: bar ? 12 : (set === 'vt' || set === 'strip' ? height / remPx : DESIGN[set].h),
  };
}

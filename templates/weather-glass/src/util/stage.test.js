import { describe, it, expect } from 'vitest';
import { formatOf, stageOf } from './stage';

describe('formatOf', () => {
  it('classifies the formats of the spec', () => {
    expect(formatOf(1920, 1080)).toBe('landscape');
    expect(formatOf(1280, 720)).toBe('landscape');
    expect(formatOf(1024, 768)).toBe('landscape');
    expect(formatOf(768, 1024)).toBe('portrait');
    expect(formatOf(1080, 1920)).toBe('portrait');
    expect(formatOf(1080, 1080)).toBe('square');
    expect(formatOf(1920, 480)).toBe('wide');
    expect(formatOf(1920, 52)).toBe('bar-h');
    expect(formatOf(1920, 120)).toBe('bar-h');
    expect(formatOf(200, 1920)).toBe('bar-v');
    expect(formatOf(2560, 1080)).toBe('landscape');
  });
});

describe('stageOf', () => {
  it('1 rem is 10 px on the design screens', () => {
    expect(stageOf(1920, 1080).remPx).toBe(10);
    expect(stageOf(1080, 1920).remPx).toBe(10);
    expect(stageOf(1920, 480).remPx).toBe(10);
    expect(stageOf(200, 1920)).toMatchObject({ remPx: 10, w: 20 });
  });
  it('the stage is the whole window: the layout absorbs the proportion', () => {
    const wideWindow = stageOf(1920, 945);
    expect(wideWindow.w).toBeCloseTo(219.4, 1);
    expect(wideWindow.h).toBeCloseTo(108, 5);
    const tall = stageOf(1024, 768);
    expect(tall.w).toBeCloseTo(192, 5);
    expect(tall.h).toBeCloseTo(144, 5);
  });
  it('scales down and keeps the whole design screen visible', () => {
    expect(stageOf(1280, 720).remPx).toBeCloseTo(6.667, 2);
    const s = stageOf(2560, 1080);
    expect(s.remPx).toBe(10);
    expect(s.w).toBe(256);
  });
});

describe('bar-h scale (12 rem tall, as the information bars)', () => {
  it('1920x120: 1 rem = 10 px; 1920x52: 1 rem = 4.33 px and about 443 rem of width', () => {
    expect(stageOf(1920, 120)).toMatchObject({ remPx: 10, w: 192, h: 12 });
    const thin = stageOf(1920, 52);
    expect(thin.remPx).toBeCloseTo(4.333, 2);
    expect(thin.w).toBeCloseTo(443.1, 0);
    expect(thin.h).toBe(12);
  });
});

describe('bars at every reference size', () => {
  it('a horizontal bar taller than its width allows scales by the width (1920x240)', () => {
    expect(formatOf(1920, 240)).toBe('bar-h');
    expect(stageOf(1920, 240).remPx).toBe(10);
    expect(stageOf(1920, 81).remPx).toBeCloseTo(6.75, 2);
    expect(stageOf(1920, 56).remPx).toBeCloseTo(4.667, 3);
  });
  it('a vertical bar up to 130 px wide is the thin one and scales by its width (8 rem across)', () => {
    ['120', '81', '56'].forEach((w) => {
      expect(formatOf(Number(w), 1920)).toBe('bar-vt');
      expect(stageOf(Number(w), 1920).w).toBeCloseTo(8, 5);
    });
    expect(formatOf(240, 1920)).toBe('bar-v');
    expect(formatOf(200, 1920)).toBe('bar-v');
  });
});

describe('tall narrow regions', () => {
  it('a tall narrow window is a strip, scaled by its width (60 rem across)', () => {
    expect(formatOf(330, 1000)).toBe('strip');
    expect(formatOf(270, 960)).toBe('strip');
    expect(stageOf(330, 1000).w).toBeCloseTo(60, 5);
    expect(formatOf(600, 1000)).toBe('portrait');
    expect(formatOf(240, 1920)).toBe('bar-v');
  });
});

describe('a strip that is not very tall', () => {
  it('scales by its height (165 rem) so its content fits, and is wider than 60 rem', () => {
    const s = stageOf(650, 1400);
    expect(s.h).toBeCloseTo(165, 5);
    expect(s.w).toBeCloseTo(76.6, 1);
    expect(stageOf(330, 1000).w).toBeCloseTo(60, 5);
  });
});

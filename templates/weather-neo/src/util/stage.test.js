import { describe, it, expect } from 'vitest';
import stageOf, { setOf } from './stage';

describe('bars at every reference size', () => {
  it('a horizontal bar taller than its width allows scales by the width (1920x240)', () => {
    expect(setOf(1920, 240)).toBe('b');
    expect(stageOf(1920, 240).remPx).toBe(10);
    expect(stageOf(1920, 120).remPx).toBe(10);
    expect(stageOf(1920, 81).remPx).toBeCloseTo(6.75, 2);
    expect(setOf(1920, 81)).toBe('b');
    expect(setOf(1920, 56)).toBe('a');
    expect(stageOf(1920, 56).remPx).toBeCloseTo(4.667, 3);
  });
  it('a vertical bar up to 130 px wide is the thin one and scales by its width (8 rem across)', () => {
    ['120', '81', '56'].forEach((w) => {
      expect(setOf(Number(w), 1920)).toBe('vt');
      expect(stageOf(Number(w), 1920).w).toBeCloseTo(8, 5);
    });
    expect(setOf(240, 1920)).toBe('v');
    expect(setOf(200, 1920)).toBe('v');
  });
  it('a tall narrow region is a strip, scaled by its width (60 rem across)', () => {
    expect(setOf(330, 1000)).toBe('strip');
    expect(setOf(270, 960)).toBe('strip');
    expect(stageOf(330, 1000).w).toBeCloseTo(60, 5);
    expect(setOf(600, 1000)).toBe('port');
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

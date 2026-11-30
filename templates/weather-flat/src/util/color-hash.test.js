import { describe, it, expect } from 'vitest';
import { withHash } from './color';

describe('withHash', () => {
  it('gives the "#" back to a bare hex color (the CMS stores it without)', () => {
    expect(withHash('0F766E')).toBe('#0F766E');
    expect(withHash('fff')).toBe('#fff');
    expect(withHash(' E8FFFB ')).toBe('#E8FFFB');
    expect(withHash('0B2B2A80')).toBe('#0B2B2A80');
  });
  it('leaves everything else as it is', () => {
    expect(withHash('#0F766E')).toBe('#0F766E');
    expect(withHash('teal')).toBe('teal');
    expect(withHash('rgb(1,2,3)')).toBe('rgb(1,2,3)');
    expect(withHash('')).toBe('');
    expect(withHash(undefined)).toBe('');
  });
});

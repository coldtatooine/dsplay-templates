import { describe, it, expect } from 'vitest';
const FILES = import.meta.glob('../assets/weather/*.svg', { query: '?raw', import: 'default', eager: true });
const ICONS = Object.keys(FILES).reduce((all, path) => ({ ...all, [path.replace(/^.*\//, '').replace(/\.svg$/, '')]: FILES[path] }), {});
import { animateSvg, withAir } from './icon-motion';

const NAMES = ['clear-day', 'clear-night', 'clouds', 'few-clouds-day', 'few-clouds-night', 'mist', 'rain', 'snow', 'thunder'];

describe('animateSvg', () => {
  it.each(NAMES)('%s gets idle motion and stays well-formed', (name) => {
    const still = ICONS[name];
    const moving = animateSvg(name, still);
    expect(moving).not.toBe(still);
    expect(moving).toMatch(/<animate(Transform)?\b/);
    const doc = new DOMParser().parseFromString(moving, 'image/svg+xml');
    expect(doc.getElementsByTagName('parsererror')).toHaveLength(0);
    expect(doc.getElementsByTagName('animate').length + doc.getElementsByTagName('animateTransform').length).toBeGreaterThan(0);
  });

  it('keeps every original shape and color', () => {
    NAMES.forEach((name) => {
      const moving = animateSvg(name, ICONS[name]);
      const fills = (ICONS[name].match(/fill="#[0-9A-Fa-f]{6}"/g) || []).length;
      expect((moving.match(/fill="#[0-9A-Fa-f]{6}"/g) || []).length).toBe(fills);
    });
  });

  it('an unknown icon is left as it is', () => {
    expect(animateSvg('nothing', '<svg/>')).toBe('<svg/>');
  });
});

describe('withAir', () => {
  it('gives the drawing air so a drifting cloud or a turning ray is never cut by the image edge', () => {
    NAMES.forEach((name) => {
      const padded = withAir(animateSvg(name, ICONS[name]));
      expect(padded).toContain('viewBox="-4 -4 72 72"');
      expect(padded).not.toContain('viewBox="0 0 64 64"');
    });
  });
});

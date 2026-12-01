import { describe, expect, it } from 'vitest';
import { chooseBackground } from './use-body-background';

describe('chooseBackground', () => {
  it('uses the template default when nothing is chosen', () => {
    expect(chooseBackground(undefined, undefined, false, 'default.jpg')).toBe('default.jpg');
    expect(chooseBackground('', '', true, 'default.jpg')).toBe('default.jpg');
  });

  it('uses the horizontal image, and the vertical one on a portrait screen that has it', () => {
    expect(chooseBackground('h.jpg', 'v.jpg', false, 'd')).toBe('h.jpg');
    expect(chooseBackground('h.jpg', 'v.jpg', true, 'd')).toBe('v.jpg');
    expect(chooseBackground('h.jpg', undefined, true, 'd')).toBe('h.jpg');
  });

  it('uses the vertical image when it is the only one', () => {
    expect(chooseBackground(undefined, 'v.jpg', false, 'd')).toBe('v.jpg');
  });
});

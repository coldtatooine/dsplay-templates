import { describe, it, expect } from 'vitest';
import usableImage from './usable-image';

describe('usableImage', () => {
  it('keeps a real address', () => {
    expect(usableImage('https://x.test/media-template-values/brand/logo.png')).toBe('https://x.test/media-template-values/brand/logo.png');
    expect(usableImage('file:///data/brand.png')).toBe('file:///data/brand.png');
  });

  it('drops what the player sends for an image the media does not set', () => {
    ['', '  ', 'null', 'undefined', 'https://x.test/media-template-values/brand/null', 'https://x.test/a/null?x=1'].forEach((v) => expect(usableImage(v)).toBe(''));
    [null, undefined, 0, {}].forEach((v) => expect(usableImage(v)).toBe(''));
  });

  it('does not touch a file that merely contains the word', () => {
    expect(usableImage('https://x.test/brand/nullable.png')).toBe('https://x.test/brand/nullable.png');
  });
});

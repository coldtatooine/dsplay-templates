import { describe, it, expect } from 'vitest';
import { assetUrl } from './asset-value';

describe('assetUrl', () => {
  it('treats the player stand-in for an unset image as empty', () => {
    expect(assetUrl('https://android-assets.dsplay.tv/media-template-values/logo/null')).toBe('');
    expect(assetUrl('https://android-assets.dsplay.tv/media-template-values/logo/undefined')).toBe('');
    expect(assetUrl('https://android-assets.dsplay.tv/media-template-values/logo/')).toBe('');
  });

  it('treats empty and non-string values as empty', () => {
    expect(assetUrl('')).toBe('');
    expect(assetUrl(null)).toBe('');
    expect(assetUrl(undefined)).toBe('');
  });

  it('keeps a real image', () => {
    expect(assetUrl('https://android-assets.dsplay.tv/media-template-values/logo/acme.png'))
      .toBe('https://android-assets.dsplay.tv/media-template-values/logo/acme.png');
    expect(assetUrl('template/logo/acme.png')).toBe('template/logo/acme.png');
  });
});

import { describe, expect, it } from 'vitest';
import { colorOr, DEFAULT_COLORS } from './colors';

describe('colorOr', () => {
  it('keeps a colour the media sets, "transparent" included', () => {
    expect(colorOr('#fc0000', 'primary_card_color')).toBe('#fc0000');
    expect(colorOr('transparent', 'primary_card_color')).toBe('transparent');
  });

  it('falls back on the default for an empty, blank or missing value', () => {
    expect(colorOr('', 'background_color')).toBe(DEFAULT_COLORS.background_color);
    expect(colorOr('   ', 'secondary_card_color')).toBe(DEFAULT_COLORS.secondary_card_color);
    expect(colorOr(undefined, 'primary_card_font_color')).toBe(DEFAULT_COLORS.primary_card_font_color);
    expect(colorOr(null, 'secondary_card_font_color')).toBe(DEFAULT_COLORS.secondary_card_font_color);
  });
});

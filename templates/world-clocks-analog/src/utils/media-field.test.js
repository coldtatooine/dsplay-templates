import { describe, it, expect } from 'vitest';
import mediaField, { hasMediaField } from './media-field';

describe('mediaField', () => {
  it('takes the media value, even an empty one', () => {
    expect(mediaField({ time_zone: 'Asia/Tokyo' }, 'time_zone', 'x')).toBe('Asia/Tokyo');
    expect(mediaField({ time_zone: '' }, 'time_zone', 'x')).toBe('');
  });

  it('falls back when the media has no such field', () => {
    expect(mediaField({}, 'time_zone', 'x')).toBe('x');
    expect(mediaField(undefined, 'time_zone', 'x')).toBe('x');
    expect(mediaField({ time_zone: null }, 'time_zone', 'x')).toBe('x');
  });

  it('says whether the media has the field', () => {
    expect(hasMediaField({ a: '' }, 'a')).toBe(true);
    expect(hasMediaField({}, 'a')).toBe(false);
  });
});

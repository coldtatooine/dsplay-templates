import { describe, it, expect } from 'vitest';
import citiesOf from './cities-of';

const before = ['Paris', undefined, 'Tokyo'];

describe('citiesOf', () => {
  it('takes the media cities when it has any, dropping the empty slots', () => {
    expect(citiesOf({ city_01: 'Local', city_02: '', city_03: 'New York' }, before)).toEqual(['Local', 'New York']);
  });

  it('a media made before keeps its template variables', () => {
    expect(citiesOf({}, before)).toEqual(['Paris', 'Tokyo']);
    expect(citiesOf(undefined, before)).toEqual(['Paris', 'Tokyo']);
  });
});

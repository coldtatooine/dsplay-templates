import { describe, it, expect } from 'vitest';
import { tempShort, tempText, unitOf, windText } from './units';

describe('tempText', () => {
  it('writes the value as it arrives, with the media unit letter', () => {
    expect(tempText(23, 'C')).toBe('23°C');
    expect(tempText(22.6, 'C')).toBe('23°C');
    expect(tempText(73, 'F')).toBe('73°F');
    expect(tempText(0, 'F')).toBe('0°F');
    expect(tempText(undefined, 'C')).toBe('');
  });
  it('treats a missing or unknown unit as Celsius', () => {
    expect(tempText(23)).toBe('23°C');
    expect(unitOf('fahrenheit')).toBe('F');
    expect(unitOf('f')).toBe('F');
    expect(unitOf('kelvin')).toBe('C');
  });
  it('tempShort has no letter', () => {
    expect(tempShort(27.4)).toBe('27°');
    expect(tempShort('')).toBe('');
  });
});

describe('windText', () => {
  it('km/h by default: m/s x 3.6, integer', () => {
    expect(windText(4.58, 'kmh')).toBe('16 km/h');
    expect(windText(4.58, undefined)).toBe('16 km/h');
    expect(windText(0, 'kmh')).toBe('0 km/h');
  });
  it('m/s with one decimal, comma in pt', () => {
    expect(windText(4.58, 'ms', 'pt_br')).toBe('4,6 m/s');
    expect(windText(4.58, 'ms', 'en_us')).toBe('4.6 m/s');
  });
  it('is gone without a number', () => {
    expect(windText(null, 'kmh')).toBe('');
    expect(windText('x', 'ms')).toBe('');
    expect(windText(-1, 'kmh')).toBe('');
  });
});

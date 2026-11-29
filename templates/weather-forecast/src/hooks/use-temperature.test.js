import { describe, it, expect } from 'vitest';
import { celsiusToFahrenheit, unitOf } from './use-temperature';

const media = (display) => ({ result: { data: { weather: { display } } } });

describe('unitOf', () => {
  it('is the unit the media chose', () => {
    expect(unitOf(media({ unit: 'F' }))).toBe('F');
    expect(unitOf(media({ unit: 'f' }))).toBe('F');
    expect(unitOf(media({ unit: 'C' }))).toBe('C');
  });

  it('is Celsius without the display block, with an unknown unit or without media', () => {
    expect(unitOf(media(undefined))).toBe('C');
    expect(unitOf(media({ unit: 'kelvin' }))).toBe('C');
    expect(unitOf({ result: { data: {} } })).toBe('C');
    expect(unitOf(undefined)).toBe('C');
  });
});

describe('celsiusToFahrenheit', () => {
  it('converts', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(23)).toBeCloseTo(73.4);
  });
});

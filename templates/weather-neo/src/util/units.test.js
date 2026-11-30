import { describe, it, expect } from 'vitest';
import { readDisplay, tempShort, tempText, unitOf, windText } from './units';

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

describe('readDisplay', () => {
  const weather = () => ({
    current: { temp: 20, min: 15, max: 24, sunrise: '08:51', sunset: '21:09', humidity: 70 },
    forecast: [{ date: 'a', min: 1, max: 2 }],
    display: { unit: 'F', current: { temp: 68, min: 59, max: 75, sunrise: '05:51', sunset: '18:09' }, forecast: [{ date: 'b', min: 57, max: 72 }, { date: 'c', min: 50, max: 60 }] },
  });
  it('lays the media-unit values, the local sun and the extra days over the plain fields', () => {
    const w = readDisplay(weather());
    expect(w.unit).toBe('F');
    expect(w.current).toMatchObject({ temp: 68, min: 59, max: 75, sunrise: '05:51', sunset: '18:09', humidity: 70 });
    expect(w.forecast).toHaveLength(2);
  });
  it('without a display block the plain fields stay and the unit is Celsius', () => {
    const plain = weather();
    delete plain.display;
    const w = readDisplay(plain);
    expect(w.unit).toBe('C');
    expect(w.current.temp).toBe(20);
    expect(w.forecast).toHaveLength(1);
  });
  it('keeps the plain value where the display one is missing', () => {
    const w = weather();
    w.display.current.sunrise = undefined;
    expect(readDisplay(w).current.sunrise).toBe('08:51');
  });
  it('passes an absent weather through', () => {
    expect(readDisplay(undefined)).toBeUndefined();
  });
});

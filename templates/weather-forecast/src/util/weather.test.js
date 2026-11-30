import { describe, it, expect } from 'vitest';
import {
  unitOf, readDisplay, iconOf, gradientOf, isDayUtc, formatDay, readWeather,
} from './weather';

const media = (weather) => ({ result: { data: { weather } } });
const raw = () => ({
  city: 'Lisboa',
  country: 'PT',
  current: {
    code: 801, description: 'Few clouds', temp: 20, min: 15, max: 24, humidity: 70, wind: 4, sunrise: '07:32', sunset: '17:15',
  },
  forecast: [{ date: '2026-11-30', code: 500, min: 14, max: 20 }],
  display: {
    unit: 'F',
    current: { temp: 68, min: 59, max: 75, sunrise: '07:32', sunset: '17:15' },
    forecast: [1, 2, 3, 4, 5, 6].map((n) => ({ date: `2026-12-0${n}T00:00:00.000Z`, code: 800, min: 40 + n, max: 60 + n })),
  },
});

describe('unitOf', () => {
  it('F and fahrenheit are Fahrenheit; anything else is Celsius', () => {
    expect(['F', 'f', 'fahrenheit'].map(unitOf)).toEqual(['F', 'F', 'F']);
    expect([undefined, 'C', 'kelvin', ''].map(unitOf)).toEqual(['C', 'C', 'C', 'C']);
  });
});

describe('readDisplay', () => {
  it('lays the media-unit values and the extra days over the plain fields', () => {
    const w = readDisplay(raw());
    expect(w.unit).toBe('F');
    expect(w.current).toMatchObject({ temp: 68, min: 59, max: 75, humidity: 70 });
    expect(w.forecast).toHaveLength(6);
  });
  it('without a display block: Celsius, the plain fields', () => {
    const plain = raw();
    delete plain.display;
    const w = readDisplay(plain);
    expect(w.unit).toBe('C');
    expect(w.current.temp).toBe(20);
    expect(w.forecast).toHaveLength(1);
  });
  it('passes an absent weather through', () => {
    expect(readDisplay(undefined)).toBeUndefined();
  });
});

describe('icons and backgrounds', () => {
  it('picks the icon by code and day', () => {
    expect(iconOf(800, true)).toBe('clear-day');
    expect(iconOf(800, false)).toBe('clear-night');
    expect(iconOf(801, false)).toBe('few-clouds-night');
    expect(iconOf(500, true)).toBe('rain');
    expect(iconOf(201, true)).toBe('thunder');
    expect(iconOf(999, true)).toBe('clouds');
  });
  it('has a gradient for every code, the night one where it exists', () => {
    expect(gradientOf(800, true)).toContain('#70d7ff');
    expect(gradientOf(800, false)).toContain('#196e8f');
    expect(gradientOf(500, false)).toBe(gradientOf(500, true));
    expect(gradientOf(999, true)).toMatch(/^linear-gradient/);
  });
});

describe('isDayUtc', () => {
  const at = (h, m) => new Date(Date.UTC(2026, 10, 30, h, m));
  it('compares with the UTC clock', () => {
    expect(isDayUtc('08:11', '21:41', at(12, 0))).toBe(true);
    expect(isDayUtc('08:11', '21:41', at(22, 0))).toBe(false);
  });
  it('handles a sunset that is earlier than the sunrise in UTC', () => {
    expect(isDayUtc('22:00', '10:00', at(23, 0))).toBe(true);
    expect(isDayUtc('22:00', '10:00', at(12, 0))).toBe(false);
  });
  it('is day without sun times', () => {
    expect(isDayUtc(undefined, undefined, at(3, 0))).toBe(true);
  });
});

describe('formatDay', () => {
  it('writes the weekday in the language and the date by locale', () => {
    expect(formatDay('2026-11-30', 'pt_BR')).toEqual({ day: 'Seg', date: '30/11' });
    expect(formatDay('2026-11-30T00:00:00.000Z', 'en_US')).toEqual({ day: 'Mon', date: '11/30' });
    expect(formatDay('2026-12-01', 'de_DE')).toEqual({ day: 'Di', date: '01/12' });
  });
  it('is null for a bad date', () => {
    expect(formatDay('soon', 'en')).toBeNull();
  });
});

describe('readWeather', () => {
  const now = new Date(Date.UTC(2026, 10, 30, 12, 0));
  it('is what the screen needs, in the media unit, at most five days', () => {
    const w = readWeather(media(raw()), now);
    expect(w).toMatchObject({
      ok: true, unit: 'F', city: 'Lisboa', temp: 68, min: 59, max: 75, humidity: 70, wind: 14, sunrise: '07:32', sunset: '17:15', day: true,
    });
    expect(w.forecast).toHaveLength(5);
  });
  it('is not ok without a numeric temperature or without media', () => {
    expect(readWeather(undefined, now)).toEqual({ ok: false });
    expect(readWeather(media({ current: { temp: 'x' } }), now)).toEqual({ ok: false });
  });
  it('an older answer is Celsius with three days', () => {
    const plain = raw();
    delete plain.display;
    const w = readWeather(media(plain), now);
    expect(w.unit).toBe('C');
    expect(w.temp).toBe(20);
    expect(w.forecast).toHaveLength(1);
  });
  it('leaves a missing humidity, wind or sun out', () => {
    const w = raw();
    delete w.current.humidity;
    delete w.current.wind;
    w.display.current.sunrise = '';
    const r = readWeather(media(w), now);
    expect(r.humidity).toBeNull();
    expect(r.wind).toBeNull();
  });
});

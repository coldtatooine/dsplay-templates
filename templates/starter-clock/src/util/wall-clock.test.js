import { describe, it, expect } from 'vitest';
import {
  toWallClock, normalizeLocale, formatTime, formatDate,
} from './wall-clock';

// 2026-10-04 18:35:07 UTC = 14:35 in New York (EDT), 15:35 in São Paulo.
const NOW = new Date(Date.UTC(2026, 9, 4, 18, 35, 7));

describe('toWallClock', () => {
  it('shifts to the given IANA zone', () => {
    const wall = toWallClock(NOW, 'America/Sao_Paulo');
    expect(wall.getHours()).toBe(15);
    expect(wall.getMinutes()).toBe(35);
  });

  it('keeps device time for an empty or unknown zone', () => {
    expect(toWallClock(NOW, '')).toBe(NOW);
    expect(toWallClock(NOW, 'Not/AZone')).toBe(NOW);
  });
});

describe('formatTime', () => {
  const wall = toWallClock(NOW, 'America/New_York');

  it('12h has no leading zero and a period', () => {
    expect(formatTime(wall, '12h')).toEqual({ hours: '2', minutes: '35', period: 'PM' });
  });

  it('24h pads the hour and has no period', () => {
    expect(formatTime(wall, '24h')).toEqual({ hours: '14', minutes: '35', period: '' });
    expect(formatTime(new Date(2026, 0, 1, 9, 5), '24h')).toEqual({ hours: '09', minutes: '05', period: '' });
  });

  it('midnight and noon read 12 in 12h', () => {
    expect(formatTime(new Date(2026, 0, 1, 0, 0), '12h').hours).toBe('12');
    expect(formatTime(new Date(2026, 0, 1, 12, 0), '12h')).toEqual({ hours: '12', minutes: '00', period: 'PM' });
  });
});

describe('formatDate', () => {
  const wall = new Date(2026, 9, 4, 14, 35);

  it('formats English and Portuguese', () => {
    expect(formatDate(wall, 'en-US')).toEqual({ weekday: 'Sunday', date: 'October 4, 2026' });
    expect(formatDate(wall, 'pt-BR')).toEqual({ weekday: 'domingo', date: '4 de outubro de 2026' });
  });
});

describe('normalizeLocale', () => {
  it('accepts the player form', () => {
    expect(normalizeLocale('pt_BR')).toBe('pt-BR');
    expect(normalizeLocale('')).toBeUndefined();
  });
});

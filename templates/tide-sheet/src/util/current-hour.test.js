import { describe, expect, it } from 'vitest';
import currentHour from './current-hour';

const series = [
  { time: '2026-12-01T10:00:00.000Z', v: 1 },
  { time: '2026-12-01T11:00:00.000Z', v: 2 },
  { time: '2026-12-01T12:00:00.000Z', v: 3 },
];

describe('currentHour', () => {
  it('picks the latest hour that has started', () => {
    expect(currentHour(series, Date.parse('2026-12-01T11:30:00Z')).v).toBe(2);
  });

  it('picks the first hour before the series starts', () => {
    expect(currentHour(series, Date.parse('2026-12-01T09:00:00Z')).v).toBe(1);
  });

  it('is null without a series', () => {
    expect(currentHour([], 0)).toBeNull();
    expect(currentHour(undefined, 0)).toBeNull();
  });
});

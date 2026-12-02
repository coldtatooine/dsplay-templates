import { describe, expect, it } from 'vitest';
import upcomingTides from './upcoming-tides';

const NOW = Date.parse('2026-12-05T12:00:00Z');
const at = (iso) => ({ time: iso, height: 1, type: 'high' });

describe('upcomingTides', () => {
  it('keeps the last six hours and the next three days, drops the rest', () => {
    const tides = [at('2026-12-05T04:00:00Z'), at('2026-12-05T08:00:00Z'), at('2026-12-07T12:00:00Z'), at('2026-12-09T12:00:00Z')];
    expect(upcomingTides(tides, NOW).map((t) => t.time)).toEqual(['2026-12-05T08:00:00Z', '2026-12-07T12:00:00Z']);
  });

  it('is empty without tides', () => {
    expect(upcomingTides(undefined, NOW)).toEqual([]);
  });
});

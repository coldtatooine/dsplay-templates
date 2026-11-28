import {
  describe, it, expect, afterEach, beforeAll,
} from 'vitest';
import { render, cleanup } from '@testing-library/react';

afterEach(cleanup);

// @dsplay/react-template-utils reads window.dsplay_template once, at import time, so the 12h
// variables must be in place before the component (and the utils) are imported.
let Clock;
beforeAll(async () => {
  window.dsplay_template = { hour_format: '12h' };
  ({ default: Clock } = await import('.'));
});

describe('Clock (12h)', () => {
  it('marks the reading so portrait can shrink the digits to fit AM/PM', () => {
    const { container } = render(<Clock />);
    expect(container.querySelector('.time')).toHaveClass('has-period');
    expect(container.querySelector('.period')).toHaveTextContent(/^(AM|PM)$/);
  });
});

import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, cleanup } from '@testing-library/react';

const vals = {};
vi.mock('@dsplay/react-template-utils', () => ({
  useTemplateVal: (key, def) => (vals[key] === undefined ? def : vals[key]),
  FitText: ({ children }) => children,
}));

const { default: Main } = await import('.');

afterEach(() => {
  cleanup();
  Object.keys(vals).forEach((k) => delete vals[k]);
});

const setup = (icon, message) => {
  vals.icon = icon;
  vals.alert_message = message;
  return render(<Main />).container;
};

describe('Main', () => {
  it('shows the icon and the message', () => {
    const el = setup('fire', 'Perigo');
    expect(el.querySelector('.item1 img').getAttribute('alt')).toBe('fire');
    expect(el.querySelector('.item2 h1').textContent).toBe('Perigo');
  });

  it('shows the warning icon when the icon is empty or unknown', () => {
    expect(setup('', 'x').querySelector('.item1 img').getAttribute('alt')).toBe('warning');
    cleanup();
    expect(setup('nope', 'x').querySelector('.item1 img').getAttribute('alt')).toBe('warning');
  });

  it('without a message the icon is the whole alert: no message box', () => {
    const el = setup('fire', '   ');
    expect(el.querySelector('.item2')).toBeNull();
    expect(el.querySelector('.flex-container').className).toContain('no-message');
  });
});

import {
  describe, it, expect, afterEach,
} from 'vitest';
import { render, cleanup, waitFor } from '@testing-library/react';
import Slide from '../slide';
import i18n from '../../i18n';
import App from '.';

afterEach(cleanup);

describe('App', () => {
  it('mounts the slide hidden under the reveal wrapper, with no loader screen', async () => {
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector('.dsplay-reveal')).toBeInTheDocument());
    const wrapper = container.querySelector('.dsplay-reveal');
    expect(wrapper).toHaveStyle({ visibility: 'hidden' });
    expect(wrapper.querySelector('.slide')).toBeInTheDocument();
    expect(container.querySelector('.intro')).toBeNull();
  });
});

describe('Slide', () => {
  it('falls back to the English starter copy when no template values are set', () => {
    const { getByText } = render(<Slide />);
    expect(getByText('Your company here')).toBeInTheDocument();
    expect(getByText('Welcome')).toBeInTheDocument();
    expect(getByText('YOUR LOGO')).toBeInTheDocument();
  });
});

describe('i18n', () => {
  it('maps every key to itself in en and defines it in the six required languages', () => {
    const languages = ['en', 'pt', 'es', 'it', 'de', 'nl'];
    const keys = Object.keys(i18n.getResourceBundle('en', 'translations'));
    keys.forEach((key) => expect(i18n.getResourceBundle('en', 'translations')[key]).toBe(key));
    languages.forEach((lng) => keys.forEach((key) => {
      expect(i18n.getResourceBundle(lng, 'translations')).toHaveProperty([key]);
    }));
    expect(i18n.options.keySeparator).toBe(false);
  });
});

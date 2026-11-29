import {
  describe, it, expect, afterEach,
} from 'vitest';
import { render, cleanup, waitFor } from '@testing-library/react';
import Clock from '../clock';
import App from '.';

afterEach(cleanup);

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
  });

  it('mounts the clock hidden under the reveal wrapper, with no loader screen', async () => {
    const { container } = render(<App />);
    await waitFor(() => expect(container.querySelector('.dsplay-reveal')).toBeInTheDocument());
    const wrapper = container.querySelector('.dsplay-reveal');
    expect(wrapper).toHaveStyle({ visibility: 'hidden' });
    expect(wrapper.querySelector('.clock')).toBeInTheDocument();
  });
});

describe('Clock', () => {
  it('hides the city label when no city is set', () => {
    const { container } = render(<Clock />);
    expect(container.querySelector('.city-dot')).toBeNull();
    expect(container.querySelector('.time')).toBeInTheDocument();
  });

  it('leaves a 24h reading unmarked', () => {
    const { container } = render(<Clock />);
    expect(container.querySelector('.time')).not.toHaveClass('has-period');
    expect(container.querySelector('.period')).toBeNull();
  });
});

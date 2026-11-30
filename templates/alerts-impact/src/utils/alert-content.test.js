import { describe, it, expect } from 'vitest';
import alertContent from './alert-content';

describe('alertContent', () => {
  it('takes the media fields first', () => {
    expect(alertContent({ icon: 'fire', alert_message: ' Saia ' }, 'warning', 'old')).toEqual({ icon: 'fire', message: 'Saia' });
  });

  it('falls back to the template variables of an alert made before the media fields', () => {
    expect(alertContent({}, 'chemical', 'Vazamento')).toEqual({ icon: 'chemical', message: 'Vazamento' });
    expect(alertContent(undefined, 'chemical', 'Vazamento')).toEqual({ icon: 'chemical', message: 'Vazamento' });
  });

  it('an empty media message is an answer (only the symbol); an empty media icon falls back', () => {
    expect(alertContent({ icon: '', alert_message: '' }, 'chemical', 'Vazamento')).toEqual({ icon: 'chemical', message: '' });
  });
});

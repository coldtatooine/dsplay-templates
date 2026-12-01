import { describe, expect, it } from 'vitest';
import vapiConfig from './vapi-config';

describe('vapiConfig', () => {
  it('takes the media values first', () => {
    expect(vapiConfig({ assistant_id: ' a1 ', api_key: 'k1' }, 'a0', 'k0')).toEqual({ assistant: 'a1', apiKey: 'k1' });
  });

  it('falls back on the template variables, each value on its own', () => {
    expect(vapiConfig({ assistant_id: 'a1' }, 'a0', 'k0')).toEqual({ assistant: 'a1', apiKey: 'k0' });
    expect(vapiConfig({}, 'a0', 'k0')).toEqual({ assistant: 'a0', apiKey: 'k0' });
    expect(vapiConfig(undefined, 'a0', 'k0')).toEqual({ assistant: 'a0', apiKey: 'k0' });
  });

  it('ignores an empty media value and a value that is not text', () => {
    expect(vapiConfig({ assistant_id: '  ', api_key: 5 }, 'a0', 'k0')).toEqual({ assistant: 'a0', apiKey: 'k0' });
  });

  it('is empty when nothing is set', () => {
    expect(vapiConfig({}, undefined, undefined)).toEqual({ assistant: '', apiKey: '' });
  });
});

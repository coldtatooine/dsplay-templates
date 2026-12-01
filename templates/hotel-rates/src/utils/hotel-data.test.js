import { describe, expect, it } from 'vitest';
import {
  exchangeOf, formatRate, imagesOf, pickImage, roomsOf,
} from './hotel-data';

describe('roomsOf', () => {
  it('keeps the rooms with a name, at most five, trimmed', () => {
    const rooms = Array.from({ length: 7 }, (_, i) => ({ name: ` R${i} `, price: ' 10 ', description: '' }));
    rooms[1] = { name: '  ', price: '1' };
    expect(roomsOf({ rooms })).toHaveLength(5);
    expect(roomsOf({ rooms })[0]).toEqual({ name: 'R0', price: '10', description: '' });
    expect(roomsOf({ rooms }).map((r) => r.name)).not.toContain('');
  });

  it('is empty without an answer', () => {
    expect(roomsOf(undefined)).toEqual([]);
    expect(roomsOf({})).toEqual([]);
  });
});

describe('imagesOf / pickImage', () => {
  it('lists the set photos in slot order and skips the empty slots', () => {
    expect(imagesOf({ image_03: 'c.jpg', image_01: 'a.jpg', image_02: '', image_10: 'j.jpg' })).toEqual(['a.jpg', 'c.jpg', 'j.jpg']);
    expect(imagesOf(undefined)).toEqual([]);
  });

  it('walks the cards through the photos together', () => {
    const images = ['a', 'b', 'c', 'd'];
    expect([0, 1, 2].map((card) => pickImage(images, card, 0))).toEqual(['a', 'b', 'c']);
    expect([0, 1, 2].map((card) => pickImage(images, card, 1))).toEqual(['b', 'c', 'd']);
    expect([0, 1, 2].map((card) => pickImage(images, card, 3))).toEqual(['d', 'a', 'b']);
    expect(pickImage([], 0, 5)).toBeNull();
  });
});

describe('formatRate / exchangeOf', () => {
  it('writes the decimal mark of the language and keeps small values precise', () => {
    expect(formatRate(5.2, 'BRL', 'pt-BR')).toBe('5,20 BRL');
    expect(formatRate(5.2, 'BRL', 'en')).toBe('5.20 BRL');
    expect(formatRate(0.1923, 'USD', 'en_us')).toBe('0.1923 USD');
  });

  it('gives the title and the rates that have a value; none without a card', () => {
    const result = { exchange: { title: ' Rates ', base: 'BRL', rates: [{ code: 'USD', value: 5.2 }, { code: 'EUR', value: null }, { code: 'GBP', value: 7 }] } };
    expect(exchangeOf(result, 'en')).toEqual({ title: 'Rates', rates: [{ code: 'USD', text: '5.20 BRL' }, { code: 'GBP', text: '7.00 BRL' }] });
    expect(exchangeOf({}, 'en')).toBeNull();
    expect(exchangeOf({ exchange: { base: 'BRL' } }, 'en')).toBeNull();
  });
});

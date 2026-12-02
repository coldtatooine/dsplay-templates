import {
  describe, it, expect, afterEach, vi,
} from 'vitest';
import { render, cleanup } from '@testing-library/react';
import UserProfile from '.';

const template = {};
// the real library with only the template hooks replaced: the name is drawn by its FittedText
vi.mock('@dsplay/react-template-utils', async (importOriginal) => ({
  ...(await importOriginal()),
  useTemplateVal: (key, fallback) => template[key] || fallback,
  useTemplateBoolVal: (_key, fallback) => fallback,
}));

const instagram = { name: 'Instagram Name', username: 'brand', pic: 'https://cdn.example/ig.jpg' };

function renderWith(values) {
  Object.keys(template).forEach((key) => delete template[key]);
  Object.assign(template, values);
  const { container } = render(<UserProfile {...instagram} />);
  return {
    name: container.querySelector('.user-name').textContent,
    pic: container.querySelector('.user-picture').style.backgroundImage,
  };
}

describe('UserProfile', () => {
  afterEach(cleanup);

  it("shows the account's Instagram name and picture", () => {
    expect(renderWith({})).toEqual({ name: 'Instagram Name', pic: 'url("https://cdn.example/ig.jpg")' });
  });

  it('ignores the old template values (a media made before may still hold them): the account\'s name and picture always show', () => {
    expect(renderWith({ user_screen_name: 'Custom Name', profile_picture: 'https://cdn.example/custom.png' }))
      .toEqual({ name: 'Instagram Name', pic: 'url("https://cdn.example/ig.jpg")' });
  });
});

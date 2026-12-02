import { useTemplateVal } from '@dsplay/react-template-utils';

// What a card shows when the media leaves a colour empty (the CMS saves "" for a field nobody filled): without it the cards are
// transparent and the text white on white.
export const DEFAULT_COLORS = {
  background_color: '#0F172A',
  primary_card_color: '#1E293B',
  primary_card_font_color: '#F8FAFC',
  secondary_card_color: '#14B8A6',
  secondary_card_font_color: '#FFFFFF',
};

export function colorOr(value, name) {
  const color = typeof value === 'string' ? value.trim() : '';
  return color || DEFAULT_COLORS[name];
}

export function useColor(name) {
  return colorOr(useTemplateVal(name), name);
}

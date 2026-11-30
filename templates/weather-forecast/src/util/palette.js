// The icons are white, yellow and blue (made for the weather gradients); on the light list card they are replaced by the darker set.
const LIGHT_CARD = {
  '#FFFFFF': '#4A4F57',
  '#9AB0C4': '#4A4F57',
  '#FFC83D': '#B26A00',
  '#9AD1FF': '#1F5FA3',
};

/** SVG text with the colors replaced for a light card; the original text for the gradients. */
// eslint-disable-next-line import/prefer-default-export
export function recolor(svg, lightCard) {
  if (!lightCard) {
    return svg;
  }
  return Object.keys(LIGHT_CARD).reduce((text, from) => text.split(from).join(LIGHT_CARD[from]), svg);
}

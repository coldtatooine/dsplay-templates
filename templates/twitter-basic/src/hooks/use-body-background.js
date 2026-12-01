import { useLayoutEffect } from 'react';
import { useConfig, useTemplateVal } from '@dsplay/react-template-utils';
import defaultBackground from '../images/twitter-basic-background.jpg';

/**
 * The page background: the horizontal image, the vertical one on a portrait screen that has it, the vertical one alone when it is the only one, else the template's own.
 * Pure, so a test checks every case.
 */
export function chooseBackground(horizontal, vertical, isVertical, fallback = defaultBackground) {
  if (horizontal) return vertical && isVertical ? vertical : horizontal;
  return vertical || fallback;
}

/**
 * Sets the body background in a layout effect of the root component, before the first paint. The default image is not in the CSS: a default painted by the stylesheet
 * shows first on a slow device and is swapped when the chosen one is applied, which is the flash this avoids (until then the body is plain black).
 */
export default function useBodyBackground() {
  const horizontal = useTemplateVal('bg_horizontal');
  const vertical = useTemplateVal('bg_vertical');
  const { orientation } = useConfig();
  const isVertical = orientation === 'portrait';

  useLayoutEffect(() => {
    document.body.style.backgroundImage = `url("${chooseBackground(horizontal, vertical, isVertical)}")`;
  }, [horizontal, vertical, isVertical]);
}

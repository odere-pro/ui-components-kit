import { drawnIcon } from './error-icon.ts';

const LINES =
  'M5.65 3.15a.5.5 0 0 0 0 .7L9.79 8l-4.14 4.15a.5.5 0 0 0 .7.7l4.5-4.5a.5.5 0 0 0 0-.7l-4.5-4.5a.5.5 0 0 0-.7 0';

export const chevronIcon = (page: Document): SVGElement => {
  const icon = drawnIcon(page, LINES);
  icon.setAttribute('data-ui-chevron', '');
  return icon;
};

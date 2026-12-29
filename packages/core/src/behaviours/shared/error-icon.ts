const SVG = 'http://www.w3.org/2000/svg';
const LINES =
  'M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1m0 1a6 6 0 1 0 0 12A6 6 0 0 0 8 2m0 8a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5m0-5.5a.5.5 0 0 1 .5.41V8.5a.5.5 0 0 1-1 .09V5c0-.28.22-.5.5-.5';

export const drawnIcon = (page: Document, lines: string): SVGElement => {
  const icon = page.createElementNS(SVG, 'svg');
  const attributes = {
    'aria-hidden': 'true',
    focusable: 'false',
    fill: 'currentColor',
    width: '16',
    height: '16',
    viewBox: '0 0 16 16',
  };
  for (const [name, value] of Object.entries(attributes)) icon.setAttribute(name, value);
  const path = page.createElementNS(SVG, 'path');
  path.setAttribute('d', lines);
  icon.append(path);
  return icon;
};

export const errorIcon = (page: Document): SVGElement => drawnIcon(page, LINES);

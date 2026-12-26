import landscape from './landscape.svg?raw';
import { pixelsOf } from '../../kit/tokens.ts';
import stock from './stock.svg?raw';
import tablePicture from './table-as-picture.svg?raw';

const address = (svg: string): string => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export const hills = address(landscape);
export const glossy = address(stock);
export const pictureOfTable = address(tablePicture);

export const columnWidth = pixelsOf('width.measure');
export const sharpWidth = 2 * columnWidth;

const figure = (lines: readonly string[]): string =>
  [
    "import Figure from '@odere-pro/ui-components-kit-react/Figure';",
    '',
    'export default function Hills() {',
    '  return (',
    ...lines.map((line) => `    ${line}`),
    '  );',
    '}',
  ].join('\n');

export const figureCode = figure([
  '<Figure',
  '  src="/hills.jpg"',
  '  alt="Low hills in fog, with the sun above them"',
  '  caption="The hills north of the city, in December."',
  '/>',
]);

const [column, sharp] = [String(columnWidth), String(sharpWidth)];

export const responsiveCode = figure([
  '<Figure caption="The hills north of the city, in December.">',
  '  <img',
  `    src="/hills-${column}.jpg"`,
  `    srcSet="/hills-${column}.jpg ${column}w, /hills-${sharp}.jpg ${sharp}w"`,
  `    sizes="(min-width: ${column}px) ${column}px, 100vw"`,
  '    alt="Low hills in fog, with the sun above them"',
  '  />',
  '</Figure>',
]);

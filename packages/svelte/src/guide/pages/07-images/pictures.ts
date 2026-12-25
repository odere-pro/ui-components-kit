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

export const figureCode = `<script lang="ts">
  import Figure from '@odere-pro/ui-components-kit-svelte/Figure.svelte';
</script>

<Figure
  src="/hills.jpg"
  alt="Low hills in fog, with the sun above them"
  caption="The hills north of the city, in December."
/>`;

export const responsiveCode = `<script lang="ts">
  import Figure from '@odere-pro/ui-components-kit-svelte/Figure.svelte';
</script>

<Figure caption="The hills north of the city, in December.">
  <img
    src="/hills-${String(columnWidth)}.jpg"
    srcset="/hills-${String(columnWidth)}.jpg ${String(columnWidth)}w, /hills-${String(sharpWidth)}.jpg ${String(sharpWidth)}w"
    sizes="(min-width: ${String(columnWidth)}px) ${String(columnWidth)}px, 100vw"
    alt="Low hills in fog, with the sun above them"
  />
</Figure>`;

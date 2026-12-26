<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/diagram.css';
  import {
    diagram,
    diagramProblems,
    partId,
    svgTree,
    type DiagramProps,
  } from '@odere-pro/ui-components-kit-core';
  import type { HTMLAttributes } from 'svelte/elements';
  import { checked } from '../../checked.ts';
  import Drawing from '../../drawing/Drawing.svelte';
  import { givenProps } from '../../given-props.ts';
  import Figure from '../Figure/Figure.svelte';

  type Props = DiagramProps & Omit<HTMLAttributes<HTMLElement>, keyof DiagramProps>;

  const uid = $props.id();
  const props: Props = $props();
  const { svg, colours, caption, ...attributes } = $derived(
    givenProps(diagram.props, checked('Diagram', props, diagramProblems)),
  );
  const drawing = $derived(svgTree.drawingOf(svg, colours, partId('diagram', 'drawing', uid)));
</script>

<Figure {...attributes} {caption}><Drawing node={drawing} /></Figure>

<script lang="ts">
  import '@odere-pro/ui-components-kit-css/components/lead.css';
  import { emptyText, lead, type LeadProps } from '@odere-pro/ui-components-kit-core';
  import { givenProps } from '../../given-props.ts';
  import type { HTMLAttributes } from 'svelte/elements';
  import { rootAttributes } from '../../root-attributes.ts';
  import { checked } from '../../checked.ts';

  type Props = LeadProps & Omit<HTMLAttributes<HTMLParagraphElement>, keyof LeadProps>;

  const props: Props = $props();
  const { text, onMesh, ...attributes } = $derived(
    givenProps(
      lead.props,
      checked('Lead', props, (given) => emptyText(given, ['text'])),
    ),
  );
  const root = $derived(
    rootAttributes(
      { class: 'ui-lead', 'data-on-mesh': onMesh === true ? '' : undefined },
      attributes,
    ),
  );
</script>

<p {...root}>{text}</p>

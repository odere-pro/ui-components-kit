<script lang="ts">
  import { filledLine } from '@odere-pro/ui-components-kit-core';
  import { sparkle16 } from '@odere-pro/ui-components-kit-icons';
  import { whileShown } from '../while-shown.ts';
  import type { Filler } from './filled-by.ts';

  type Props = { id: string; text: string; filler: Filler };

  const { id, text, filler }: Props = $props();
  const bind = (line: HTMLElement) => filledLine.followLine(line, filler);
</script>

<p data-part="filled" {id} hidden={text === ''} {@attach whileShown(bind, text)}>
  {@html sparkle16}<span>{text}</span>
</p>

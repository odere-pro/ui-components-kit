<script lang="ts">
  import './colour.css';
  import { looks } from '../../kit/tokens.ts';
  import { whileShown } from '../../../while-shown.ts';
  import { bindLine, bothModes } from './both-modes.ts';

  type Props = {
    colour: string;
  };

  const { colour }: Props = $props();
  const [first] = looks;
  if (first === undefined) throw new Error('The tokens have no look');
</script>

<p class="colour-modes" data-both-modes={colour} {@attach whileShown(bindLine, colour)}>
  {bothModes(colour, first)}
</p>

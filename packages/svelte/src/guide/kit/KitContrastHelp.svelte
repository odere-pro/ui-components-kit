<script lang="ts">
  import './contrast.css';
  import { whileShown } from '../../while-shown.ts';
  import { bindKitTool } from './bind.ts';
  import { uses } from './contrast.ts';

  const steps = [
    { target: 1.5, says: 'You see almost nothing.' },
    { target: uses.mark.need, says: 'The least for a shape: an icon, the edge of a field, a bar.' },
    { target: uses.text.need, says: 'The least for text that people read.' },
    { target: 21, says: 'The text colour of this theme on the page. Easy to read.' },
  ];
</script>

<div class="kit-contrast-help">
  <p>
    The number tells how different 2 colours are in lightness. The lowest value is 1, which is the
    same colour 2 times. The highest is 21, which is black on white. A higher number is easier to
    see.
  </p>
  <ul role="list">
    {#each steps as { target, says } (target)}<li
        data-kit-step={target}
        {@attach whileShown(bindKitTool)}
      >
        <span aria-hidden="true"></span><strong data-kit-ratio></strong><span>{says}</span>
      </li>{/each}
  </ul>
  <p>
    Text needs {uses.text.need}:1 or more. An icon, an edge or a chart mark needs {uses.mark.need}:1
    or more, because its lines are thicker than those of a letter. Large text, from {'24 px'}, also
    needs only {uses['large-text'].need}:1. The limits come from WCAG 2.2 AA, the standard for
    accessible web pages. If a pair fails, use another token. Do not change the colour.
  </p>
</div>

<script lang="ts">
  import './live-screen.css';
  import Link from '../../../components/Link/Link.svelte';
  import { whileShown } from '../../../while-shown.ts';
  import { bindLiveScreen } from './live-screen.ts';

  type Props = {
    story: string;
    label: string;
    width: number;
    phoneWidth?: number;
  };

  const { story, label, width, phoneWidth = width }: Props = $props();
  const href = $derived(`./?path=/story/${story}`);
</script>

<figure
  class="live-screen"
  data-live-screen={story}
  data-width={width}
  data-phone-width={phoneWidth}
  {@attach whileShown(bindLiveScreen, story)}
>
  <div data-window inert>
    <iframe title={label} loading="lazy" {width}></iframe>
  </div>
  <figcaption>
    <span>{label}</span><Link {href} label="Open it alone" target="_top" />
  </figcaption>
</figure>

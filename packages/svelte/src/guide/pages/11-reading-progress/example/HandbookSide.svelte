<script lang="ts">
  import { popoverPanel } from '@odere-pro/ui-components-kit-core';
  import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
  import ModeSwitch from '../../../../components/ModeSwitch/ModeSwitch.svelte';
  import PartNav from '../../../../components/PartNav/PartNav.svelte';
  import Popover from '../../../../components/Popover/Popover.svelte';
  import ProgressBar from '../../../../components/ProgressBar/ProgressBar.svelte';

  type Props = {
    parts: { id: string; number: string; label: string }[];
  };

  const { parts }: Props = $props();
  const first = $derived(`Part 1 of ${parts.length}`);
  const template = 'Part {part} of {total}';

  const closeAfterLink = (event: MouseEvent & { currentTarget: HTMLElement }) => {
    if (event.target instanceof Element && event.target.closest('a'))
      popoverPanel.closePopover(event.currentTarget);
  };
</script>

<handbook-side>
  <div class="phone">
    <Popover label="Parts" iconAlone onclick={closeAfterLink}>
      {#snippet icon()}{@html textBulletListLtr16}{/snippet}
      <PartNav label="Parts of the handbook" {parts} />
    </Popover>
  </div>
  <p class="phone" data-ui-counter data-text={template}>{first}</p>
  <div class="wide"><PartNav label="Parts" {parts} /></div>
  <div class="wide">
    <ProgressBar
      label="Read so far"
      variant="dotted"
      value={0}
      text="0%"
      template={'{percent}%'}
      detail={first}
      detailTemplate={template}
    />
  </div>
  <ModeSwitch dark="Dark" light="Light" toDark="switch to dark" toLight="switch to light" />
</handbook-side>

<style>
  handbook-side {
    display: grid;
    gap: var(--ui-space-5);
  }

  handbook-side > :global(:last-child) {
    justify-self: start;
  }

  .phone {
    display: none;
    margin: 0;
  }

  @container ui-frame (width < 880px) {
    handbook-side {
      grid-template-columns: auto 1fr auto;
      align-items: center;
      inline-size: 100%;
    }

    .phone {
      display: block;
    }

    .wide {
      display: none;
    }
  }
</style>

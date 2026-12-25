<script lang="ts">
  import './reading-progress.css';
  import { progress } from '@odere-pro/ui-components-kit-core';
  import { textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
  import DocLayout from '../../components/DocLayout/DocLayout.svelte';
  import Kicker from '../../components/Kicker/Kicker.svelte';
  import Link from '../../components/Link/Link.svelte';
  import ModeSwitch from '../../components/ModeSwitch/ModeSwitch.svelte';
  import Part from '../../components/Part/Part.svelte';
  import PartNav from '../../components/PartNav/PartNav.svelte';
  import Popover from '../../components/Popover/Popover.svelte';
  import ProgressBar from '../../components/ProgressBar/ProgressBar.svelte';
  import Section from '../../components/Section/Section.svelte';
  import Toc from '../../components/Toc/Toc.svelte';
  import { whileShown } from '../../while-shown.ts';
  import { partLinks, parts, total } from './handbook.ts';
  import { bindReadingProgress } from './reading-progress.ts';

  const place = `Part 1 of ${total}`;
  const placeTemplate = 'Part {part} of {total}';
  const percentTemplate = '{percent}%';
  const tocs = parts.map(({ id, number, title, sections }) => ({
    number,
    label: `Sections of ${title}`,
    items: sections.map((section) => ({ id: `${id}-${section.id}`, label: section.title })),
  }));
  const followScroll = (percent: HTMLElement) => progress.watchProgress(percent, window);
</script>

<div data-example="reading-progress" {@attach whileShown(bindReadingProgress)}>
  <DocLayout
    title="Open a new store"
    kicker="Handbook"
    leftLabel="Handbook"
    rightLabel="In this part"
    skipLabel="Skip to the text"
  >
    {#snippet left()}
      <div class="reading-progress-side">
        <Kicker text="Open a new store" class="reading-progress-name" />
        <Popover label="Parts" iconAlone class="reading-progress-list">
          {#snippet icon()}{@html textBulletListLtr16}{/snippet}
          <PartNav label="Parts of the handbook" parts={partLinks} />
        </Popover>
        <div class="reading-progress-parts"><PartNav label="Parts" parts={partLinks} /></div>
        <div class="reading-progress-foot">
          <ProgressBar
            class="reading-progress-bar"
            label="Read so far"
            value={0}
            text="0%"
            template={percentTemplate}
            detail={place}
            detailTemplate={placeTemplate}
            variant="dotted"
          />
          <p class="reading-progress-place">
            <span data-ui-counter data-text={placeTemplate}>{place}</span>
            <span data-ui-progress data-text={percentTemplate} {@attach whileShown(followScroll)}>
              <span data-ui-progress-text>0%</span>
            </span>
          </p>
          <ul class="reading-progress-links">
            <li><Link href="#place" label="Start of the text" /></li>
            <li><Link href="#questions" label="Who to ask" /></li>
          </ul>
          <ModeSwitch dark="Dark" light="Light" toDark="switch to dark" toLight="switch to light" />
        </div>
      </div>
    {/snippet}
    {#each parts as { id, number, title, lead, sections } (id)}
      <Part {id} {number} kicker={`Part ${number}`} {title} {lead} level={2}>
        {#each sections as section (section.id)}
          <Section id={`${id}-${section.id}`} title={section.title} level={3}>
            {#each section.text as text (text)}<p>{text}</p>{/each}
          </Section>
        {/each}
      </Part>
    {/each}
    {#snippet right()}
      <div class="reading-progress-outline">
        <Kicker text="In this part" />
        {#each tocs as { number, label, items } (number)}
          <Toc part={number} {label} {items} />
        {/each}
      </div>
    {/snippet}
  </DocLayout>
</div>

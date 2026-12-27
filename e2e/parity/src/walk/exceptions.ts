import type { Difference } from './compare.ts';

export type WalkException = {
  library: string;
  story: string;
  reason: string;
  sometimes?: true;
};

const INSPECTORS = [
  'each-piece-has-its-name',
  'keyboard',
  'numbers-stay-next-to-the-component',
  'part-still-works',
  'parts',
  'pointer',
  'small-width',
  'switched-off',
  'the-list-stays-when-the-part-changes',
];

export const exceptions: readonly WalkException[] = [
  ...INSPECTORS.map((name) => ({
    library: 'react',
    story: `guide-00-kit-inspect--${name}`,
    reason:
      'React writes the name of an input again after a click, so the inspector reads its pieces again.',
  })),
  {
    library: 'react',
    story: 'components-multi-select--required',
    reason:
      'The play test needs a form. In Astro it puts the part into the form. React owns its elements, so the form stands next to the part.',
  },
  {
    library: 'svelte',
    story: 'components-copybutton-example--example',
    reason: 'The example shows the name of its own package, which is 1 letter longer.',
  },
  {
    library: 'svelte',
    story: 'agent-parts-worksummary-example--example',
    reason:
      'A fault of the Svelte example: it gives the ProgressLog `hidden` and not `open`, so the log never shows.',
  },
  ...['svelte', 'react'].map((library) => ({
    library,
    story: 'components-search-the-app--goes-to-a-store',
    reason:
      'The play test presses Enter in the frame in which the dialog writes its count, so the old count stays or not. Each library does both.',
    sometimes: true as const,
  })),
  {
    library: 'svelte',
    story: 'guide-00-kit-inspect--part-still-works',
    reason:
      'The play test changes 2 inspected parts just before the walk starts, and the inspector reads its pieces again a frame later.',
    sometimes: true,
  },
];

const isOf =
  ({ library, story }: { library: string; story: string }) =>
  (one: { library: string; story: string }): boolean =>
    one.library === library && one.story === story;

export const sortOut = (
  differences: readonly Difference[],
  walked: readonly { library: string; story: string }[],
  listed: readonly WalkException[] = exceptions,
) => ({
  faults: differences.filter((difference) => !listed.some(isOf(difference))),
  equalNow: listed.filter(
    (exception) =>
      exception.sometimes !== true &&
      walked.some(isOf(exception)) &&
      !differences.some(isOf(exception)),
  ),
});

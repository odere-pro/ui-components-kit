import type { Difference } from './compare.ts';

export type WalkException = {
  library: string;
  story: string;
  reason: string;
  sometimes?: true;
};

const inBoth = (story: string, reason: string, more: { sometimes?: true } = {}): WalkException[] =>
  ['svelte', 'react'].map((library) => ({ library, story, reason, ...more }));

const HINT =
  'After the last tab that can close, Svelte and React draw the Tabs again without the hidden closeHint. An Astro page takes only the tab out, so the hint stays. No tab reads it.';

export const exceptions: readonly WalkException[] = [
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
  ...inBoth('components-tabs--close-last', HINT),
  ...inBoth('components-tabs--keyboard', HINT),
  ...inBoth(
    'components-partmenu-in-a-frame--keyboard',
    'The play test ends in a scroll to a Section. In some runs the scripts of Astro start after its end and mark no Section in the hidden Toc.',
    { sometimes: true },
  ),
  ...inBoth(
    'examples-new-delivery--agent-is-done',
    'The play test stops the scripts of the page. In Astro they start again when the agent has filled the form, so a reset gives its line back. A real page starts them with empty fields.',
  ),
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

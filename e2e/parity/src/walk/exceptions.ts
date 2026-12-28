import type { Difference } from './compare.ts';

export type WalkException = {
  library: string;
  story: string;
  reason: string;
  sometimes?: true;
};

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

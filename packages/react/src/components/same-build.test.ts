import { expect, it } from 'vitest';
import { renderHtml } from '../test/render-html.ts';
import { componentOf, contracts } from '../test/contracts.ts';
import { madeIds, withPlaces } from '../test/made-ids.ts';

const PART_ID = /^ui(-[a-z]+)+-_R_[0-9a-z]*_(-\d+(-word)?)?$/;

it.each(contracts.map((contract) => [contract.name, contract] as const))(
  'M-4 %s: takes each id from useId, so 2 builds give the same HTML',
  async (name, { fixtures }) => {
    const build = () => renderHtml(componentOf(name), { props: { ...fixtures.default } });
    const [first, second] = [await build(), await build()];
    for (const id of madeIds(first)) expect(id).toMatch(PART_ID);
    expect(withPlaces(first)).toBe(withPlaces(second));
  },
);

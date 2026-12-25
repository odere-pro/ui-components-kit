import { createAttachmentKey } from 'svelte/attachments';
import { describe, expect, it } from 'vitest';
import * as core from '@odere-pro/ui-components-kit-core';
import { givenProps } from './given-props.ts';

const key = createAttachmentKey();
const attach = () => undefined;

const contracts = Object.values(core).filter(
  (value): value is typeof core.button =>
    typeof value === 'object' && value !== null && 'props' in value && 'fixtures' in value,
);

describe('an attachment on a component', () => {
  it('is checked for each contract', () => expect(contracts.length).toBeGreaterThan(50));

  it('reaches the root attributes, also when the props are read by the contract', () => {
    for (const { props } of contracts) {
      const given = givenProps(props, { [key]: attach });
      expect(Reflect.get(core.rootAttributes({ class: 'ui-part' }, given), key)).toBe(attach);
    }
  });
});

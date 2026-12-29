'use client';

import '@odere-pro/ui-components-kit-css/components/kbd.css';
import { Fragment, type ComponentProps } from 'react';
import {
  givenProps,
  kbd,
  kbdProblems,
  keySigns,
  rootAttributes,
  type KbdProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { useRoot, useShown } from '../../use-root.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

export type KbdProps = ContractProps &
  Omit<ComponentProps<'span'>, keyof ContractProps | 'children'>;

export default function Kbd({ ref: page, ...props }: KbdProps) {
  const { root, ref } = useRoot(page);
  const { keys, label, macKeys, macLabel, joinText, ...attributes } = givenProps(
    kbd.props,
    checked('Kbd', props, kbdProblems),
  );
  const hasMac = macKeys !== undefined;
  useShown(root, keySigns.bindKbd, String(hasMac));
  const sets = hasMac
    ? [
        { signs: keys, words: label, mac: 'false' },
        { signs: macKeys, words: macLabel, mac: 'true' },
      ]
    : [{ signs: keys, words: label, mac: undefined }];
  return (
    <span
      {...rootAttributes(
        {
          className: 'ui-kbd',
          'data-part': 'root',
          ...(hasMac ? { 'data-ui-kbd': '' } : {}),
        },
        attributes,
      )}
      ref={ref}
    >
      {sets.map(({ signs, words, mac }, index) => {
        const isHidden = words === undefined ? undefined : 'true';
        const space = words === undefined && ' ';
        return (
          <span key={index} data-part="keys" data-ui-mac={mac} hidden={mac === 'true'}>
            {words !== undefined && <VisuallyHidden text={words} />}
            {signs.map((key, at) => (
              <Fragment key={at}>
                {at > 0 && joinText !== undefined && (
                  <>
                    {space}
                    <span data-part="join" aria-hidden={isHidden}>
                      {joinText}
                    </span>
                    {space}
                  </>
                )}
                <kbd data-part="sign" aria-hidden={isHidden}>
                  {key}
                </kbd>
              </Fragment>
            ))}
          </span>
        );
      })}
    </span>
  );
}

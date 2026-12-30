'use client';

import '@odere-pro/ui-components-kit-css/components/composer.css';
import { useLayoutEffect, useState, type ComponentProps, type ReactNode } from 'react';
import {
  compose,
  composer,
  composerEvents,
  composerProblems,
  givenProps,
  rootAttributes,
  type ComposerProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { arrowUp16, attach16, sparkle16, stop16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import { takeEvents, useEvents, type EventProps } from '../../events.ts';
import { hasContent } from '../../has-content.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & EventProps<'Composer'> & { buttonsContent?: ReactNode };
export type ComposerProps = Own & Omit<ComponentProps<'form'>, keyof Own | 'children'>;

export default function Composer({ buttonsContent, ref: page, ...props }: ComposerProps) {
  const { root, ref } = useRoot(page);
  const { listeners, others } = takeEvents(composerEvents, props);
  const {
    label,
    placeholder,
    sendLabel,
    stopLabel,
    attachLabel,
    working,
    maxLength,
    limitLabel,
    ...attributes
  } = givenProps(composer.props, checked('Composer', others, composerProblems));
  const [words] = useState(working);
  useEvents(root, listeners);
  useShown(
    root,
    compose.bindComposer,
    JSON.stringify([attachLabel, stopLabel, maxLength, limitLabel]),
  );
  useLayoutEffect(() => {
    if (root.current !== null) compose.setWorking(root.current, working);
  }, [root, working]);
  const own = {
    className: 'ui-composer',
    'data-part': 'root',
    'data-ui-composer': '',
    'data-ui-aura': '',
    'data-working': working === undefined ? undefined : '',
  };
  return (
    <form {...rootAttributes(own, attributes)} ref={ref}>
      <p data-part="working-text" role="status" data-ui-working="">
        <Icon svg={sparkle16} />
        <span>{words}</span>
      </p>
      <div data-part="box">
        {attachLabel !== undefined && (
          <Button label={attachLabel} value="attach" iconAlone hidden>
            <Icon svg={attach16} />
          </Button>
        )}
        <textarea
          data-part="control"
          rows={1}
          aria-label={label}
          placeholder={placeholder}
          maxLength={maxLength}
        />
        {hasContent(buttonsContent) && <div data-part="buttons">{buttonsContent}</div>}
        {stopLabel !== undefined && (
          <Button label={stopLabel} value="stop" iconAlone hidden>
            <Icon svg={stop16} />
          </Button>
        )}
        <Button label={sendLabel} value="send" iconAlone hidden>
          <Icon svg={arrowUp16} />
        </Button>
      </div>
      {limitLabel !== undefined && <p data-part="limit" role="status" data-text={limitLabel} />}
    </form>
  );
}

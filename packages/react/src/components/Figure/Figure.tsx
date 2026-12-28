'use client';

import '@odere-pro/ui-components-kit-css/components/dialog.css';
import '@odere-pro/ui-components-kit-css/components/figure.css';
import { useCallback, useId, useState, type ComponentProps, type ReactNode } from 'react';
import {
  figure,
  figureProblems,
  givenProps,
  largeFigure,
  partId,
  rootAttributes,
  type FigureProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { dismiss16 } from '@odere-pro/ui-components-kit-icons';
import { checked } from '../../checked.ts';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import Button from '../Button/Button.tsx';

type Own = ContractProps & { children?: ReactNode };
export type FigureProps = Own & Omit<ComponentProps<'figure'>, keyof Own>;

export default function Figure({ children, ref: page, ...props }: FigureProps) {
  const uid = useId();
  const { root, ref } = useRoot(page);
  const [isLarge, setLarge] = useState(false);
  const { src, alt, caption, openLabel, closeLabel, wide, ...attributes } = givenProps(
    figure.props,
    checked('Figure', props, figureProblems),
  );
  const opens = openLabel !== undefined;
  const bind = useCallback(
    (element: HTMLElement) => largeFigure.bindLargeFigure(element, setLarge),
    [],
  );
  useShown(root, bind, String(opens));
  const captionId = caption === undefined ? undefined : partId('figure', 'caption', uid);
  const own = {
    className: 'ui-figure',
    'data-ui-figure': opens ? '' : undefined,
    'aria-labelledby': captionId,
  };
  const drawing = src === undefined ? children : <img src={src} alt={alt} />;
  const content =
    wide === true ? (
      <div data-part="scroll-box" role="group" tabIndex={0} aria-label={caption}>
        {drawing}
      </div>
    ) : (
      drawing
    );
  return (
    <figure {...rootAttributes(own, attributes)} ref={ref}>
      {opens ? <div data-part="place">{!isLarge && content}</div> : content}
      {caption !== undefined && <figcaption id={captionId}>{caption}</figcaption>}
      {openLabel !== undefined && closeLabel !== undefined && (
        <>
          <Button label={openLabel} data-part="open" aria-haspopup="dialog" hidden />
          <dialog className="ui-dialog" data-part="window" aria-label={caption}>
            <Button label={closeLabel} value="dismiss" iconAlone>
              <Icon svg={dismiss16} />
            </Button>
            <div data-part="view">{isLarge && content}</div>
          </dialog>
        </>
      )}
    </figure>
  );
}

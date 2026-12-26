import '@odere-pro/ui-components-kit-css/components/figure.css';
import { useId, type ComponentProps, type ReactNode } from 'react';
import {
  figure,
  figureProblems,
  givenProps,
  partId,
  rootAttributes,
  type FigureProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

type Own = ContractProps & { children?: ReactNode };
export type FigureProps = Own & Omit<ComponentProps<'figure'>, keyof Own>;

export default function Figure({ children, ...props }: FigureProps) {
  const uid = useId();
  const { src, alt, caption, ...attributes } = givenProps(
    figure.props,
    checked('Figure', props, figureProblems),
  );
  const captionId = caption === undefined ? undefined : partId('figure', 'caption', uid);
  const root = rootAttributes({ className: 'ui-figure', 'aria-labelledby': captionId }, attributes);
  return (
    <figure {...root}>
      {src === undefined ? children : <img src={src} alt={alt} />}
      {caption !== undefined && <figcaption id={captionId}>{caption}</figcaption>}
    </figure>
  );
}

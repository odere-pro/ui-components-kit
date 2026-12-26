import '@odere-pro/ui-components-kit-css/components/quote.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  quote,
  quoteProblems,
  rootAttributes,
  type QuoteProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

type Own = ContractProps & { children?: ReactNode };
export type QuoteProps = Own & Omit<ComponentProps<'blockquote'>, keyof Own>;

export default function Quote({ children, ...props }: QuoteProps) {
  const { text, ...attributes } = givenProps(quote.props, checked('Quote', props, quoteProblems));
  const root = rootAttributes({ className: 'ui-quote' }, attributes);
  return (
    <blockquote {...root}>
      {text !== undefined && <p>{text}</p>}
      {children}
    </blockquote>
  );
}

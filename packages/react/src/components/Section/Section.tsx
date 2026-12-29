import '@odere-pro/ui-components-kit-css/components/section.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  headingLink,
  rootAttributes,
  section,
  sectionProblems,
  type SectionProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';
import Link from '../Link/Link.tsx';

type Own = ContractProps & { children?: ReactNode; titleContent?: ReactNode };
export type SectionProps = Own & Omit<ComponentProps<'section'>, keyof Own>;

export default function Section({ children, titleContent, ...props }: SectionProps) {
  const {
    id,
    title,
    level = 2,
    number,
    linkLabel,
    ...attributes
  } = givenProps(section.props, checked('Section', props, sectionProblems));
  const root = rootAttributes(
    { className: 'ui-section', id, tabIndex: -1, 'data-section': '' },
    attributes,
  );
  const Heading = level === 3 ? 'h3' : 'h2';
  const words = number === undefined ? title : ` ${title}`;
  return (
    <section {...root}>
      <Heading>
        {number !== undefined && <span data-part="number">{number}</span>}
        {number !== undefined && hasContent(titleContent) && ' '}
        {hasContent(titleContent) ? titleContent : words}
        {linkLabel !== undefined && <Link {...headingLink(id, linkLabel)} />}
      </Heading>
      {children}
    </section>
  );
}

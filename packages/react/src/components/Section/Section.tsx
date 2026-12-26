import '@odere-pro/ui-components-kit-css/components/section.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  givenProps,
  rootAttributes,
  section,
  sectionProblems,
  type SectionProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import { hasContent } from '../../has-content.ts';

type Own = ContractProps & { children?: ReactNode; titleContent?: ReactNode };
export type SectionProps = Own & Omit<ComponentProps<'section'>, keyof Own>;

export default function Section({ children, titleContent, ...props }: SectionProps) {
  const {
    id,
    title,
    level = 2,
    ...attributes
  } = givenProps(section.props, checked('Section', props, sectionProblems));
  const root = rootAttributes(
    { className: 'ui-section', id, tabIndex: -1, 'data-section': '' },
    attributes,
  );
  const Heading = level === 3 ? 'h3' : 'h2';
  return (
    <section {...root}>
      <Heading>{hasContent(titleContent) ? titleContent : title}</Heading>
      {children}
    </section>
  );
}

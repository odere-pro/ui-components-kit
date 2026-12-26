import '@odere-pro/ui-components-kit-css/components/lead.css';
import type { ComponentProps } from 'react';
import {
  emptyText,
  givenProps,
  lead,
  rootAttributes,
  type LeadProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';

export type LeadProps = Own & Omit<ComponentProps<'p'>, keyof Own | 'children'>;

export default function Lead(props: LeadProps) {
  const { text, onMesh, ...attributes } = givenProps(
    lead.props,
    checked('Lead', props, (given) => emptyText(given, ['text'])),
  );
  const root = rootAttributes(
    { className: 'ui-lead', 'data-on-mesh': onMesh === true ? '' : undefined },
    attributes,
  );
  return <p {...root}>{text}</p>;
}

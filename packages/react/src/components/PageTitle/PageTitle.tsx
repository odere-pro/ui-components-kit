import '@odere-pro/ui-components-kit-css/components/page-title.css';
import { useId, type ComponentProps } from 'react';
import {
  givenProps,
  pageTitle,
  pageTitleProblems,
  partId,
  rootAttributes,
  type PageTitleProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Lead from '../Lead/Lead.tsx';

export type PageTitleProps = Own & Omit<ComponentProps<'header'>, keyof Own | 'children'>;

export default function PageTitle(props: PageTitleProps) {
  const grain = partId('page-title', 'grain', useId());
  const { title, lead, tallMesh, ...attributes } = givenProps(
    pageTitle.props,
    checked('PageTitle', props, pageTitleProblems),
  );
  return (
    <header
      {...rootAttributes(
        {
          className: 'ui-page-title',
          'data-part': 'root',
          'data-tall-mesh': tallMesh === true ? '' : undefined,
        },
        attributes,
      )}
    >
      <div data-part="mesh" aria-hidden="true">
        <svg>
          <filter id={grain}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${grain})`} />
        </svg>
      </div>
      <h1 data-part="title">{title}</h1>
      {lead !== undefined && <Lead text={lead} onMesh />}
    </header>
  );
}

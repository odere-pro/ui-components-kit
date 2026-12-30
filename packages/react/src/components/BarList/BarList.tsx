import '@odere-pro/ui-components-kit-css/components/bar-list.css';
import { useId, type ComponentProps } from 'react';
import {
  barList,
  barListProblems,
  barListRows,
  givenProps,
  partId,
  rootAttributes,
  type BarListProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Badge from '../Badge/Badge.tsx';
import Link from '../Link/Link.tsx';

export type BarListProps = Own & Omit<ComponentProps<'div'>, keyof Own | 'children'>;

export default function BarList(props: BarListProps) {
  const titleId = partId('bar-list', 'title', useId());
  const { title, titleHidden, rows, max, marked, markedLabel, total, compact, ...attributes } =
    givenProps(barList.props, checked('BarList', props, barListProblems));
  const bars = barListRows(rows, max);
  const root = rootAttributes(
    {
      className: 'ui-bar-list',
      'data-part': 'root',
      'data-compact': compact === true ? '' : undefined,
    },
    attributes,
  );
  return (
    <div {...root}>
      <p data-part="title" id={titleId} className={titleHidden ? 'ui-visually-hidden' : undefined}>
        {title}
      </p>
      {rows.length > 0 && (
        <ul data-part="list" role="list" aria-labelledby={titleId}>
          {rows.map(({ label, text, href, note, tone }, i) => {
            const bar = bars[i];
            return (
              <li key={i} data-part="row" data-marked={i === marked ? '' : undefined}>
                {href === undefined ? (
                  <span data-part="name">{label}</span>
                ) : (
                  <Link data-part="name" href={href} label={label} />
                )}
                {bar && (
                  <svg data-part="bar" aria-hidden="true" focusable="false">
                    {bar.hasTrack && <rect width="100%" height="100%" />}
                    <rect width={bar.fill} height="100%" />
                  </svg>
                )}
                <span data-part="number">{text}</span>
                {i === marked && <span className="ui-visually-hidden">{markedLabel}</span>}
                {note !== undefined && <Badge label={note} tone={tone} />}
              </li>
            );
          })}
          {total && (
            <li data-part="row" data-total="">
              <span data-part="name">{total.label}</span>
              <span data-part="number">{total.text}</span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

import '@odere-pro/ui-components-kit-css/components/page-foot.css';
import { Fragment, type ComponentProps } from 'react';
import {
  givenProps,
  pageFoot,
  pageFootProblems,
  rootAttributes,
  versionPieces,
  type PageFootProps as Own,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import Link from '../Link/Link.tsx';

export type PageFootProps = Own & Omit<ComponentProps<'footer'>, keyof Own | 'children'>;

type Version = { label: string; href?: string; date: string };

const pieceOf = (piece: string, { label, href, date }: Version) => {
  if (piece === '{date}') return <time dateTime={date}>{date}</time>;
  if (piece !== '{version}') return piece;
  return href === undefined ? label : <Link href={href} label={label} />;
};

export default function PageFoot(props: PageFootProps) {
  const { name, version, topLabel, topHref, ...attributes } = givenProps(
    pageFoot.props,
    checked('PageFoot', props, pageFootProblems),
  );
  return (
    <footer {...rootAttributes({ className: 'ui-page-foot', 'data-part': 'root' }, attributes)}>
      <span data-part="name">{name}</span>
      {version && (
        <span data-part="version">
          {versionPieces(version.text).map((piece, at) => (
            <Fragment key={at}>{pieceOf(piece, version)}</Fragment>
          ))}
        </span>
      )}
      {topLabel !== undefined && topHref !== undefined && (
        <Link href={topHref} label={topLabel} data-part="top" />
      )}
    </footer>
  );
}

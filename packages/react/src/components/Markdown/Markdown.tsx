'use client';

import '@odere-pro/ui-components-kit-css/components/markdown.css';
import { Fragment, type ComponentProps, type ReactNode } from 'react';
import {
  givenProps,
  markdown,
  markdownProblems,
  rootAttributes,
  type MarkdownProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import {
  groupSections,
  type MarkdownOptions,
  type MarkdownTree,
} from '@odere-pro/ui-components-kit-markdown';
import { checked } from '../../checked.ts';
import Blocks from '../../markdown/Blocks.tsx';
import {
  headingLinkName,
  sourceProblems,
  withoutTitle,
  type MarkdownComponents,
} from '../../markdown/draw.ts';
import Inlines from '../../markdown/Inlines.tsx';
import { useTextOnPage } from '../../markdown/use-text-on-page.ts';
import Link from '../Link/Link.tsx';
import List from '../List/List.tsx';
import Section from '../Section/Section.tsx';

type Own = ContractProps & {
  tree?: MarkdownTree;
  resolve?: MarkdownOptions['resolve'];
  components?: MarkdownComponents;
  slotContent?: (name: string) => ReactNode;
};
export type MarkdownProps = Own & Omit<ComponentProps<'article'>, keyof Own>;

export default function Markdown(props: MarkdownProps) {
  const {
    text = '',
    tree,
    texts,
    part,
    omitTitle,
    level = 1,
    idPrefix,
    figureHosts,
    resolve,
    components = {},
    slotContent,
    ...attributes
  } = checked('Markdown', givenProps(markdown.props, props), (given) => [
    ...markdownProblems(given),
    ...sourceProblems(given),
  ]);
  const read = useTextOnPage({
    text,
    tree,
    ...(idPrefix === undefined ? {} : { idPrefix }),
    ...(figureHosts === undefined ? {} : { figureHosts }),
    ...(resolve === undefined ? {} : { resolve }),
  });
  const context = { texts, components, slotContent, level };
  const blocks = omitTitle === true ? withoutTitle(read) : read.children;
  const groups =
    components.heading === undefined ? groupSections(blocks) : [{ children: [...blocks] }];
  const title = blocks.find((node) => node.type === 'heading' && node.level === 1);
  const rootProps = rootAttributes(
    {
      className: 'ui-markdown',
      tabIndex: part === undefined ? undefined : -1,
      'data-part': part,
      'aria-labelledby': title?.type === 'heading' ? title.id : undefined,
      'aria-label': title === undefined && read.title !== '' ? read.title : undefined,
    },
    attributes,
  );

  return (
    <article {...rootProps}>
      {groups.map(({ heading, children }, i) =>
        heading === undefined ? (
          <Blocks key={i} nodes={children} context={context} />
        ) : (
          <Section
            key={i}
            id={heading.id}
            title={heading.label}
            level={level === 1 ? 2 : 3}
            linkLabel={headingLinkName(heading, context)}
            titleContent={<Inlines nodes={heading.children} context={context} />}
          >
            <Blocks nodes={children} context={context} />
          </Section>
        ),
      )}
      {read.notes.length > 0 && (
        <div role="group" aria-label={texts.footnotes}>
          <List
            numbered
            itemsContent={read.notes.map((note) => (
              <li key={note.id} id={note.id} tabIndex={-1}>
                <Blocks nodes={note.children} context={context} />
                <p>
                  {note.back.map((id, index) => (
                    <Fragment key={id}>
                      {index > 0 && ' '}
                      <Link
                        href={`#${id}`}
                        label={index === 0 ? texts.back : `${texts.back} ${index + 1}`}
                      />
                    </Fragment>
                  ))}
                </p>
              </li>
            ))}
          />
        </div>
      )}
    </article>
  );
}

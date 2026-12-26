import { frame, markdown } from '@odere-pro/ui-components-kit-core';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import { StrictMode, Suspense, use, type ReactElement, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot, type Root } from 'react-dom/client';
import Frame from '../components/Frame/Frame.tsx';
import Markdown from '../components/Markdown/Markdown.tsx';
import { PageTexts } from '../markdown/PageTexts.tsx';

export type Row = { key: string; text?: string; idPrefix?: string; tree?: string };
export type Place = 'shared' | 'alone' | 'frames';

const { texts } = markdown.fixtures.default;
const text = '# A\n\n[b](#b)\n\n## B';

function TextOfRow({ row }: { row: Row }) {
  const options = row.idPrefix === undefined ? {} : { idPrefix: row.idPrefix };
  if (row.tree !== undefined)
    return <Markdown texts={texts} tree={parseMarkdown(row.tree, options)} />;
  return <Markdown texts={texts} text={row.text ?? ''} {...options} />;
}

const placed = (rows: readonly Row[], place: Place): ReactNode => {
  if (place === 'frames')
    return rows.map((row) => (
      <Frame key={row.key} {...frame.fixtures.default}>
        <TextOfRow row={row} />
      </Frame>
    ));
  const all = rows.map((row) => <TextOfRow key={row.key} row={row} />);
  return place === 'shared' ? <PageTexts>{all}</PageTexts> : all;
};

export const pageOf = (rows: readonly Row[], place: Place, strict = true): ReactElement =>
  strict ? <StrictMode>{placed(rows, place)}</StrictMode> : <>{placed(rows, place)}</>;

function AfterGate({ gate, children }: { gate: Promise<void>; children: ReactNode }) {
  use(gate);
  return children;
}

export const requestPage = (gate: Promise<void>): ReactElement => (
  <PageTexts>
    <Markdown texts={texts} text={text} />
    <Suspense>
      <AfterGate gate={gate}>
        <Markdown texts={texts} text={text} />
      </AfterGate>
    </Suspense>
  </PageTexts>
);

let root: Root | undefined;
let shown: { place: Place; strict: boolean } = { place: 'shared', strict: true };

const emptyPlace = (): HTMLElement => {
  root?.unmount();
  root = undefined;
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  return place;
};

export const change = (rows: readonly Row[]): void => {
  flushSync(() => root?.render(pageOf(rows, shown.place, shown.strict)));
};

export const show = (rows: readonly Row[], place: Place, strict = true): void => {
  root = createRoot(emptyPlace());
  shown = { place, strict };
  change(rows);
};

export const hydrate = async (
  html: string,
  rows: readonly Row[],
  place: Place,
): Promise<string[]> => {
  const element = emptyPlace();
  element.innerHTML = html;
  const errors: string[] = [];
  shown = { place, strict: true };
  root = hydrateRoot(element, pageOf(rows, place), {
    onRecoverableError: (error) => errors.push(`recovered: ${String(error)}`),
    onUncaughtError: (error) => errors.push(`uncaught: ${String(error)}`),
  });
  await new Promise((done) => setTimeout(done, 20));
  return errors;
};

const shownTexts = (): Element[] => [...document.querySelectorAll('.ui-markdown')];

const hrefsOf = (element: Element): string[] =>
  [...element.querySelectorAll('a[href^="#"]')].map((link) => link.getAttribute('href') ?? '');

export const idsByText = (): string[][] =>
  shownTexts().map((element) => [...element.querySelectorAll('[id]')].map(({ id }) => id));

export const linksByText = (): string[][] => shownTexts().map(hrefsOf);

export const linksWithError = (): string[] =>
  shownTexts().flatMap((element) =>
    hrefsOf(element).filter(
      (href) => element.querySelector(`[id="${CSS.escape(href.slice(1))}"]`) === null,
    ),
  );

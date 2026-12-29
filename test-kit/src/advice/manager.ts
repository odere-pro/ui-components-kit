import { createElement as h, useEffect, useState, type MouseEvent } from 'react';
import { AddonPanel } from 'storybook/internal/components';
import { addons, types, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { useTheme } from 'storybook/theming/emotion';
import { ADVICE_FILE, componentAt, piecesOf, storyOf, type Advice, type Piece } from './advice.ts';

const PANEL = 'ui-components-kit/advice';

type AllAdvice = Readonly<Record<string, Advice>>;
type Loaded = AllAdvice | 'failed' | undefined;

const PAGE = { display: 'grid', gap: 20, padding: 16, fontSize: 13, lineHeight: '20px' };
const GRID = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
  gap: '20px 32px',
};
const LIST = { margin: 0, paddingInlineStart: 18, display: 'grid', gap: 6 };
const CODE = { fontFamily: 'monospace', overflowWrap: 'anywhere' as const };
const TEXT = { margin: 0, maxWidth: 672 };

const loadAdvice = async (): Promise<AllAdvice> => {
  const answer = await fetch(ADVICE_FILE, { cache: 'no-cache' });
  if (!answer.ok) throw new Error(`${ADVICE_FILE}: ${answer.status}`);
  return (await answer.json()) as AllAdvice;
};

const useAdvice = (name: string | undefined, active: boolean): Loaded => {
  const [loaded, setLoaded] = useState<Loaded>();
  useEffect(() => {
    if (!active || name === undefined) return undefined;
    let isShown = true;
    loadAdvice().then(
      (advice) => isShown && setLoaded(advice),
      () => isShown && setLoaded('failed'),
    );
    return () => void (isShown = false);
  }, [active, name]);
  return loaded;
};

const PartLink = ({ text, id }: { text: string; id: string }) => {
  const api = useStorybookApi();
  const { color } = useTheme();
  const open = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    api.selectStory(id);
  };
  return h(
    'a',
    { href: `?path=/story/${id}`, onClick: open, style: { color: color.secondary } },
    text,
  );
};

const Words = ({ text, own, names }: { text: string; own: string; names: readonly string[] }) => {
  const { index } = useStorybookState();
  const entries = Object.values(index ?? {});
  const draw = (piece: Piece, key: number) => {
    if (piece.kind === 'code') return h('code', { key, style: CODE }, piece.text);
    const id =
      piece.kind === 'part' && piece.name !== own ? storyOf(piece.name, entries) : undefined;
    return id === undefined ? piece.text : h(PartLink, { key, text: piece.text, id });
  };
  return piecesOf(text, names).map(draw);
};

const AdvicePage = ({ name, advice }: { name: string; advice: AllAdvice }) => {
  const names = Object.keys(advice);
  const { description, sections } = advice[name] ?? { description: '', sections: [] };
  return h(
    'div',
    { style: PAGE },
    h('p', { style: TEXT }, h(Words, { text: description, own: name, names })),
    h(
      'div',
      { style: GRID },
      ...sections.map(({ title, items }) =>
        h(
          'section',
          { key: title },
          h('h2', { style: { margin: '0 0 8px', fontSize: 14, fontWeight: 700 } }, title),
          h(
            'ul',
            { style: LIST },
            ...items.map((item) =>
              h('li', { key: item }, h(Words, { text: item, own: name, names })),
            ),
          ),
        ),
      ),
    ),
  );
};

const Line = ({ text }: { text: string }) => h('p', { style: { padding: 16 } }, text);

const AdvicePanel = ({ active }: { active: boolean }) => {
  const api = useStorybookApi();
  useStorybookState();
  const story = api.getCurrentStoryData() as { importPath?: string } | undefined;
  const name = componentAt(story?.importPath);
  const loaded = useAdvice(name, active);
  if (story === undefined) return null;
  if (name !== undefined && loaded === undefined) return null;
  if (name !== undefined && loaded === 'failed')
    return h(Line, { text: 'The advice did not load. Load the page again.' });
  if (name === undefined || typeof loaded !== 'object' || !(name in loaded))
    return h(Line, { text: 'This page shows no component of the kit, so it has no advice.' });
  return h(AdvicePage, { name, advice: loaded });
};

addons.register(PANEL, () => {
  addons.add(PANEL, {
    type: types.PANEL,
    title: 'When to use',
    render: ({ active = false }) => h(AddonPanel, { active, children: h(AdvicePanel, { active }) }),
  });
});

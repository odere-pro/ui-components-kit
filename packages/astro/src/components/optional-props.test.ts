import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import {
  agentParts,
  components,
  layouts,
  type Contract,
  type Field,
} from '@odere-pro/ui-components-kit-core';
import { withPlaces } from '../test/made-ids.ts';
import {
  casesOf,
  requiredPlaces,
  valueAt,
  withoutValue,
  withValue,
  type Case,
  type Needs,
  type Props,
} from '../test/optional-props.ts';

type AstroComponent = Parameters<AstroContainer['renderToString']>[0];

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const files = import.meta.glob<{ default: AstroComponent }>('./*/*.astro', { eager: true });
const container = await AstroContainer.create();

const NO_TARGET = 'an item has a href or a value';
const NO_VIEW = 'an item needs a panel or a href';
const REFUSED: Readonly<Record<string, string>> = {
  'Figure.src': 'a picture from src needs alt text',
  'Field.min': 'the type "text" has no min',
  'Field.max': 'the type "text" has no max',
  'Field.showLabel': 'the type "text" hides no text',
  'Field.step': 'the type "text" has no step',
  'TaskCard.agent': 'the name of an agent needs its hidden word',
  'Breadcrumbs.items.0.href': 'each item before the last one needs an address',
  'AppNav.appName': NO_TARGET,
  'AppNav.moreLabel': NO_TARGET,
  'AppNav.items.0.href': NO_TARGET,
  'AppNav.items.0.value': NO_TARGET,
  'AppNav.items.0.icon': NO_TARGET,
  'AppNav.items.0.count': NO_TARGET,
  'AppNav.items.0.current': NO_TARGET,
  'Breadcrumbs.inBar': 'each item before the last one needs an address',
  'List.items.0.checked': 'a task needs a word for its state',
  'BarList.rows.0.tone': 'a tone needs a note',
  'SearchDialog.groups.0.items.0.mark': 'a mark needs a markLabel',
  'SearchDialog.groups.0.items.0.macKeys': 'macKeys need keys',
  'StatusBar.items.0.expanded': 'expanded needs a value',
  'BarList.markedLabel': 'no row is marked',
  'AppNav.items.0.group': 'an item with no group is after a group',
  'StatusBar.items.0.keys': 'keys need a href or a value',
  'StatusBar.items.0.macKeys': 'macKeys need keys',
  'Composer.maxLength': 'a text limit needs limitLabel',
  'Composer.limitLabel': 'there is no maxLength',
  'Table.sortDirection': 'the direction needs sortColumn',
  'Table.markedRow': 'a marked row needs markedLabel',
  'Table.markedLabel': 'no row is marked',
  'Table.barColumn': 'the bars need barColumn',
  'Table.bars': 'the bars need barColumn',
  'Table.bars.0.limit': 'the bars need barColumn',
  'Table.loading': 'a table that loads needs loadingLabel',
  'Tabs.items.0.panel': NO_VIEW,
  'Tabs.items.0.href': NO_VIEW,
  'Tabs.items.0.icon': NO_VIEW,
  'Tabs.items.0.count': NO_VIEW,
  'Tabs.items.0.closable': NO_VIEW,
  'Tabs.current': NO_VIEW,
  'Tabs.closeHint': NO_VIEW,
  'Tabs.closeLabel': NO_VIEW,
};

const SAMPLES: Props = {
  'ReviewPanel.currentFile': 'src/report.test.ts',
  'Markdown.texts.headingLink': 'Link to {heading}',
  'PartMenu.items.0.items': [{ id: 'shelf', label: 'Shelf' }],
  'StatTiles.tiles.0.verdict': { label: 'Goal met', tone: 'pass' },
};

const NEEDED: Readonly<Record<string, Props>> = {
  FilterBar: { table: 'orders' },
  ProgressBar: { value: 30 },
};
const large = { caption: 'The steps', closeLabel: 'Close' };
const START = { previous: { href: '#start', label: 'Previous: Start' } };
const USE = { next: { href: '#use', label: 'Next: Use it' } };
const LIST_TEXTS = { emptyLabel: 'No city matches.', countLabel: '{count} cities' };
const CARD_TEXTS = {
  earlierLabel: 'Move {card} earlier',
  laterLabel: 'Move {card} later',
  removeLabel: 'Remove {card}',
  movedText: '{card}: {place} of {total}',
  removedText: '{card} is removed',
};
const TYPES = { filters: [{ value: '', label: 'All' }] };
const ACTIONS = { actionsLabel: 'Actions' };
const CUT = { cutText: '{shown} of {total}' };

const CLOSE = { closeLabel: 'Close' };
const PAIR = { confirmLabel: 'Send it', cancelLabel: 'Cancel' };

const DONE = { value: 30 };
const COUNTED = { ...DONE, detail: 'Start', detailTemplate: 'Part {part} of {total}' };

const NEEDS: Needs = {
  'ProgressBar.value': { bare: { indeterminate: true } },
  'ProgressBar.indeterminate': { alone: DONE, bare: DONE },
  'ProgressBar.max': { alone: DONE, bare: DONE },
  'ProgressBar.stopLabel': { alone: DONE, bare: DONE },
  'ProgressBar.template': { alone: DONE, bare: DONE },
  'ProgressBar.detail': { alone: DONE, bare: DONE },
  'ProgressBar.detailTemplate': { alone: DONE, bare: DONE },
  'ProgressBar.variant': { alone: DONE, bare: DONE },

  'Dialog.text': { alone: CLOSE, bare: CLOSE },
  'Dialog.confirmLabel': { alone: { cancelLabel: 'Cancel' }, bare: CLOSE },
  'Dialog.cancelLabel': { alone: { confirmLabel: 'Send it' }, bare: CLOSE },
  'Dialog.closeLabel': { bare: PAIR },
  'Dialog.destructive': { alone: PAIR, bare: PAIR },
  'Dialog.open': { alone: CLOSE, bare: CLOSE },
  'Dialog.wide': { alone: CLOSE, bare: CLOSE },
  'SearchDialog.total': { alone: CUT, bare: CUT },
  'SearchDialog.filterKeys': { alone: TYPES, bare: TYPES },
  'SearchDialog.groups.0.items.0.actions': { alone: ACTIONS, bare: ACTIONS },
  'SearchDialog.groups.0.items.0.actions.0.icon': { alone: ACTIONS, bare: ACTIONS },
  'Figure.openLabel': { alone: large, bare: large },
  'PageFoot.topLabel': { alone: { topHref: '#top' }, bare: { topHref: '#top' } },
  'Figure.wide': { alone: { caption: 'The steps' }, bare: { caption: 'The steps' } },
  'TagField.suggestions': { alone: LIST_TEXTS, bare: LIST_TEXTS },
  'BarList.marked': { alone: { markedLabel: 'Your store' }, bare: {} },
  'CardGrid.arrange': { alone: CARD_TEXTS, bare: CARD_TEXTS },
  'Pager.sizes': { alone: { sizeLabel: 'Rows' }, bare: { sizeLabel: 'Rows' } },
  'Pager.size': {
    alone: { sizes: [100], sizeLabel: 'Rows' },
    bare: { sizes: [100], sizeLabel: 'Rows' },
  },
  'ProgressBar.detailStart': { alone: COUNTED, bare: COUNTED },
  'PartEnd.previous': { bare: USE },
  'PartEnd.next': { bare: START },
  'PartEnd.source': { bare: USE },
  'Button.sending': {
    alone: { sendingLabel: 'Saving' },
    bare: { sendingLabel: 'Saving' },
  },
  'Frame.leftRail': { alone: { sideControls: true }, bare: { sideControls: true } },
  'Frame.rightOverlay': { alone: { sideControls: true }, bare: { sideControls: true } },
  'FilterBar.table': { bare: { list: 'tasks' } },
  'FilterBar.list': { bare: { table: 'orders' } },
  'FilterBar.searchField': { alone: { table: 'orders' }, bare: { table: 'orders' } },
};

const emptyValues = [undefined, null, '', ' ', Number.NaN, [], {}];
const emptyFor = (field: Field) =>
  meaningOf(field) !== undefined ? [undefined, null] : emptyValues;

const meaningOf = (field: Field) =>
  field.type === 'string' || field.type === 'list' ? field.emptyMeans : undefined;

const emptyRequired = (field: Field): unknown[] => {
  if (field.type === 'list') return [[]];
  if (field.type === 'number') return [Number.NaN];
  if (field.type === 'shape' || field.type === 'map') return [{}];
  if (field.type === 'boolean') return [];
  return meaningOf(field) === undefined ? ['', ' '] : [''];
};

const render = async (contract: Contract, props: unknown): Promise<string> => {
  const file = files[`./${contract.name}/${contract.name}.astro`];
  if (file === undefined) throw new Error(`${contract.name}: no component`);
  try {
    return withPlaces(
      await container.renderToString(file.default, { props: { ...(props as Props) } }),
    );
  } catch (error) {
    return String(error);
  }
};

const cases = contracts.flatMap((contract) =>
  casesOf(contract, SAMPLES, NEEDS).map((one) => [one.name, contract, one] as const),
);

const fullOf = (contract: Contract, { path }: Case): Props[] =>
  (Object.values(contract.fixtures) as Props[])
    .filter((fixture) => valueAt(fixture, path) !== undefined)
    .slice(0, 1)
    .map((fixture) => withoutValue(fixture, path));

describe('an optional prop never breaks a part', () => {
  it.each(cases)('%s: an empty value gives the markup of no value', async (_, contract, one) => {
    for (const props of [one.bare, ...fullOf(contract, one)]) {
      const without = await render(contract, props);
      for (const empty of emptyFor(one.field))
        expect(await render(contract, withValue(props, one.path, empty)), String(empty)).toBe(
          without,
        );
    }
  });

  it.each(cases)('%s: the prop alone draws the part', async (name, contract, one) => {
    const html = await render(contract, one.alone);
    const refused = REFUSED[name];
    if (refused !== undefined) return expect(html).toContain(refused);
    expect(html).not.toMatch(/^\w*Error/);
    expect(html).not.toMatch(/\b(undefined|null|NaN)\b/);
    expect(await render(contract, one.bare)).not.toMatch(/^\w*Error/);
  });
});

describe('a required prop with no value stops the build', () => {
  const required = contracts.flatMap((contract) =>
    requiredPlaces(contract.props)
      .filter(({ path }) => valueAt(contract.fixtures.default, path) !== undefined)
      .map(({ path, field }) => ({
        name: `${contract.name}.${path.join('.')}`,
        contract,
        path,
        field,
      })),
  );
  const given = required.flatMap((one) =>
    emptyRequired(one.field).map((empty) => ({ ...one, empty })),
  );
  const allowed = given.filter(({ field }) => meaningOf(field) !== undefined);
  const refused = given.filter(({ field }) => meaningOf(field) === undefined);

  it.each(required)('$name: no value', async ({ contract, path }) => {
    const props = withValue(contract.fixtures.default, path, null);
    expect(await render(contract, props)).toMatch(new RegExp(`^Error: ${contract.name}: `));
  });

  it.each(refused)('$name: the empty value $empty', async ({ contract, path, empty }) => {
    const props = withValue(contract.fixtures.default, path, empty);
    expect(await render(contract, props)).toMatch(new RegExp(`^Error: ${contract.name}: `));
  });

  it.each(allowed)('$name: an empty value draws the part', async ({ contract, path, empty }) => {
    const alone = Object.entries(contract.fixtures.default).filter(
      ([name]) => name === path[0] || contract.props[name]?.optional !== true,
    );
    const props = { ...NEEDED[contract.name], ...Object.fromEntries(alone) };
    const html = await render(contract, withValue(props, path, empty));
    expect(html).not.toMatch(/^\w*Error/);
  });
});

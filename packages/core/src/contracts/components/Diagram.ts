import { defineContract, fits, mapOf, oneOf, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { drawingProblems } from '../../behaviours/svg-tree.ts';

export const diagramRoles = [
  'text',
  'muted',
  'line',
  'ground',
  'raised',
  'pass',
  'fail',
  'model',
  'pass-wash',
  'fail-wash',
  'model-wash',
] as const;

export type DiagramRole = (typeof diagramRoles)[number];

const colours = {
  '#111111': 'text',
  '#666666': 'muted',
  '#cccccc': 'line',
  '#ffffff': 'ground',
  '#f4f4f4': 'raised',
  '#008040': 'pass',
  '#c03030': 'fail',
  '#7050b0': 'model',
  '#e0f0e8': 'pass-wash',
  '#f8e4e4': 'fail-wash',
  '#ece8f6': 'model-wash',
} as const satisfies Record<string, DiagramRole>;

const arrow =
  '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#666666"/></marker></defs>';

const box = (x: number, fill: string, edge: string, label: string): string =>
  `<rect x="${x}" y="40" width="160" height="60" rx="8" fill="${fill}" stroke="${edge}" stroke-width="1.5"/><text x="${x + 80}" y="75" text-anchor="middle" font-weight="600">${label}</text>`;

const drawing = (title: string, width: number, height: number, parts: string): string =>
  `<svg viewBox="0 0 ${width} ${height}" font-size="15" fill="#111111">\n<title>${title}</title>\n${arrow}\n<rect width="${width}" height="${height}" fill="#ffffff"/>\n${parts}\n</svg>\n`;

const line = (from: number, to: number): string =>
  `<path d="M${from} 70H${to}" fill="none" stroke="#666666" stroke-width="1.5" marker-end="url(#arrow)"/>`;

const steps = drawing(
  'An order goes from the cart to the store',
  460,
  140,
  [
    box(20, '#f4f4f4', '#cccccc', 'Cart'),
    line(180, 278),
    '<text x="229" y="60" text-anchor="middle" fill="#666666">order</text>',
    box(280, '#e0f0e8', '#008040', 'Store'),
  ].join('\n'),
);

const roles = drawing(
  'A model reads an order, and a check gives the result',
  720,
  240,
  [
    box(20, '#ece8f6', '#7050b0', 'Model'),
    line(180, 278),
    box(280, '#e0f0e8', '#008040', 'Check'),
    line(440, 538),
    box(540, '#f8e4e4', '#c03030', 'Refused'),
    '<path d="M100 100V160H360V104" fill="none" stroke="#c03030" stroke-width="1.5" stroke-dasharray="5 4"/>',
    '<text x="230" y="180" text-anchor="middle" fill="#c03030">no answer</text>',
    '<path d="M20 210H700" stroke="#cccccc"/>',
    '<text x="20" y="230" fill="#666666">The check decides, not the model.</text>',
  ].join('\n'),
);

export const diagram = defineContract({
  name: 'Diagram',
  group: 'component',
  props: {
    svg: string(),
    colours: mapOf(oneOf(diagramRoles)),
    caption: optional(string()),
  },
  fixtures: {
    default: { svg: steps, colours, caption: 'Figure 1: the steps of one order.' },
    noCaption: { svg: steps, colours },
    roles: { svg: roles, colours, caption: 'Figure 2: the colour of each role.' },
  },
});

export type DiagramProps = PropsOf<typeof diagram>;

export const diagramProblems = problemsOf(diagram.props, (props) => {
  const problems = fits({ colours: diagram.props.colours }, { colours: props.colours }, '');
  return problems.length > 0
    ? problems.map((problem) => problem.replace(/^\./, ''))
    : drawingProblems(props.svg, props.colours);
});

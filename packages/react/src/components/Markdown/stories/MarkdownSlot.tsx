import Button from '../../Button/Button.tsx';
import StatTiles from '../../StatTiles/StatTiles.tsx';
import Markdown from '../Markdown.tsx';
import { report, texts, tiles } from './report.ts';

const parts = new Map([
  ['numbers', <StatTiles key="numbers" tiles={tiles} />],
  ['action', <Button key="action" label="Read the orders" />],
]);

export default function MarkdownSlot({ text = report }) {
  return <Markdown text={text} texts={texts} slotContent={(name) => parts.get(name)} />;
}

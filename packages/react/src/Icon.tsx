import type { SVGAttributes } from 'react';

export type IconProps = { svg: string };

const SVG = /^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/;
const ATTRIBUTE = /([\w:-]+)="([^"]*)"/g;

const nameOf = (name: string): string => {
  if (name === 'class') return 'className';
  return /^(aria|data)-/.test(name)
    ? name
    : name.replace(/[:-](\w)/g, (_, letter: string) => letter.toUpperCase());
};

export default function Icon({ svg }: IconProps) {
  const [, attributes, drawing] = SVG.exec(svg) ?? [];
  if (attributes === undefined || drawing === undefined)
    throw new Error('Icon: svg: the text is not an <svg> element');
  const given = Object.fromEntries(
    [...attributes.matchAll(ATTRIBUTE)].map(([, name = '', value = '']) => [nameOf(name), value]),
  ) as SVGAttributes<SVGSVGElement>;
  return <svg {...given} dangerouslySetInnerHTML={{ __html: drawing }} />;
}

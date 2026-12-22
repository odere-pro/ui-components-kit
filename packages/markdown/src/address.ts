import type { AddressUse, MarkdownOptions } from './types.ts';

const BASE = 'https://relative.invalid';
const LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);
const FIGURE_PROTOCOLS = new Set(['http:', 'https:']);

export type Address = { href: string; external: boolean };

const parse = (address: string): URL | undefined => {
  try {
    return new URL(address, BASE);
  } catch {
    return undefined;
  }
};

const hasProtocol = (address: string): boolean =>
  /^[a-z][a-z\d+.-]*:/i.test(address.replace(/[\s\p{Cc}]/gu, ''));

const isRelative = (address: string, url: URL): boolean =>
  url.origin === BASE && !hasProtocol(address);

export function readAddress(
  address: string,
  use: AddressUse,
  options: MarkdownOptions,
): Address | undefined {
  if (/^#./.test(address))
    return use === 'link'
      ? { href: `#${options.idPrefix ?? ''}${address.slice(1)}`, external: false }
      : undefined;
  const written = parse(address);
  if (written === undefined || address.trim() === '') return undefined;
  const href =
    isRelative(address, written) && options.resolve
      ? options.resolve(address, use)
      : address.trim();
  const url = parse(href);
  if (url === undefined || href.trim() === '') return undefined;
  if (!(use === 'link' ? LINK_PROTOCOLS : FIGURE_PROTOCOLS).has(url.protocol)) return undefined;
  if (isRelative(href, url)) return { href, external: false };
  if (use === 'figure' && !(options.figureHosts ?? []).includes(url.host)) return undefined;
  return { href, external: url.protocol !== 'mailto:' };
}

const ID = /\sid="(ui-[^"]+)"/g;
const NAME = /\bui-[\w-]+/g;

export const withCountedIds = (html: string): string => {
  const ids = [...html.matchAll(ID)].map(([, id]) => id);
  return html.replace(NAME, (name) => (ids.includes(name) ? `#${ids.indexOf(name)}` : name));
};

export const shownHtml = (html: string): string =>
  withCountedIds(html)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\bsvelte-[a-z0-9]{5,7}\b/g, 'svelte-own')
    .replace(/\bdata-astro-cid-[a-z0-9]+/g, 'data-astro-own')
    .replace(/(src|href)="\/[^"]*\/([\w-]+\.svg)/g, '$1="$2')
    .replace(/\s+/g, ' ')
    .replace(/ ?(<[^>]*>) ?/g, '$1')
    .trim();

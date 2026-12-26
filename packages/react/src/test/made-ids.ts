export const madeIds = (html: string): string[] =>
  [...html.matchAll(/\sid="(ui-[^"]+)"/g)].map((match) => match[1] ?? '');

export const withPlaces = (html: string): string =>
  madeIds(html).reduce(
    (text, id, place) => text.replace(new RegExp(`${id}(?=["\\s)])`, 'g'), `id-${place}`),
    html,
  );

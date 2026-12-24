const OWN_PATH = /'(?:\.\.\/)+components\/\w+\/(\w+\.svelte)'/g;

export const shownCode = (source: string): string =>
  source.replaceAll(OWN_PATH, "'@odere-pro/svelte/$1'").trim();

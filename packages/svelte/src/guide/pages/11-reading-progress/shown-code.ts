const OWN_PATH = /'(?:\.\.\/)+components\/\w+\/(\w+\.svelte)'/g;

export const shownCode = (source: string): string =>
  source.replaceAll(OWN_PATH, "'@odere-pro/ui-components-kit-svelte/$1'").trim();

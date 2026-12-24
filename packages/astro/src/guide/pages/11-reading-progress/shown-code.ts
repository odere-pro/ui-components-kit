const OWN_PATH = /'(?:\.\.\/)+components\/\w+\/(\w+\.astro)'/g;

export const shownCode = (source: string): string =>
  source.replaceAll(OWN_PATH, "'@odere-pro/astro/$1'").trim();

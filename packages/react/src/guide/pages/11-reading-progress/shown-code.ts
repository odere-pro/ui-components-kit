const COMPONENT = /'(?:\.\.\/)+components\/\w+\/(\w+)\.tsx'/g;
const ICON = /'(?:\.\.\/)+Icon\.tsx'/g;
const OWN = /'(\.\/\w+)\.tsx'/g;
const PACKAGE = '@odere-pro/ui-components-kit-react';

export const shownCode = (source: string): string =>
  source
    .replaceAll(COMPONENT, `'${PACKAGE}/$1'`)
    .replaceAll(ICON, `'${PACKAGE}/Icon'`)
    .replaceAll(OWN, "'$1'")
    .trim();

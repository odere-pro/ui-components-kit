const NAMES = ['--ui-font-sans', '--ui-font-mono', '--ui-type-button-weight'];

const valueOf = (css: string, name: string) => {
  const value = new RegExp(`${name}:\\s*([^;]+);`).exec(css)?.[1];
  if (value === undefined) throw new Error(`guide: the default theme has no ${name}`);
  return value;
};

export const guideFontStyle = (defaultTokens: string) =>
  `:root {\n${NAMES.map((name) => `  ${name}: ${valueOf(defaultTokens, name)};`).join('\n')}\n}`;

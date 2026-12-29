const NAME = /^[a-z0-9+#_-]+$/;

export const languageClass = (language: string): string | undefined => {
  const name = language.toLowerCase();
  return NAME.test(name) ? `language-${name}` : undefined;
};

export const library = 'Svelte';

export const tabTitle = (title: string): string => {
  if (title === library || title.startsWith(`${library} ⋅ `)) return title;
  const story = title.replace(/(^| ⋅ )Storybook$/, '');
  return story === '' ? library : `${library} ⋅ ${story}`;
};

export const nameTheTab = (page: Document): void => {
  const rename = () => {
    const wanted = tabTitle(page.title);
    if (page.title !== wanted) page.title = wanted;
  };
  rename();
  new MutationObserver(rename).observe(page.head, {
    childList: true,
    characterData: true,
    subtree: true,
  });
};

export type PagerItem = number | 'gap';

export const shownPage = (page: number, pages: number): number =>
  Math.min(Math.max(page, 1), Math.max(pages, 1));

export const pagerItems = (page: number, pages: number): PagerItem[] => {
  const current = shownPage(page, pages);
  const near = [1, current - 1, current, current + 1, pages].filter(
    (number) => number >= 1 && number <= pages,
  );
  return [...new Set(near)].flatMap((number, index, numbers): PagerItem[] => {
    const missing = number - (numbers[index - 1] ?? 0) - 1;
    if (missing === 0) return [number];
    return [missing === 1 ? number - 1 : 'gap', number];
  });
};

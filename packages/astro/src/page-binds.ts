type Stop = () => void;

type PageOptions = { restore?: () => void; page?: EventTarget };

export function bindOnPages(
  bind: () => Stop,
  { restore, page = document }: PageOptions = {},
): void {
  let stop: Stop | undefined;
  const start = (): void => {
    stop ??= bind();
  };
  page.addEventListener('astro:before-swap', () => {
    stop?.();
    stop = undefined;
  });
  page.addEventListener('astro:after-swap', () => restore?.());
  page.addEventListener('astro:page-load', start);
  restore?.();
  start();
}

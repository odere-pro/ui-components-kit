import { placeList } from './place.ts';

const px = (value: number): string => `${String(value)}px`;

export type FollowOptions = { fillsControl?: boolean };

const putNextTo = (
  control: HTMLElement,
  layer: HTMLElement,
  { fillsControl = false }: FollowOptions,
): void => {
  const { style, scrollTop } = layer;
  const page = layer.ownerDocument.documentElement;
  const gap = Number.parseFloat(getComputedStyle(layer).scrollMarginTop) || 0;
  style.maxBlockSize = '';
  if (fillsControl)
    style.minInlineSize = px(Math.min(control.offsetWidth, page.offsetWidth - gap * 2));
  const { left, top, side, room } = placeList(
    control.getBoundingClientRect(),
    { width: layer.offsetWidth, height: layer.offsetHeight },
    { width: page.offsetWidth, height: page.clientHeight },
    gap,
  );
  style.left = px(left);
  style.top = px(top);
  style.maxBlockSize = px(room);
  layer.dataset.side = side;
  layer.scrollTop = scrollTop;
};

export function followControl(
  control: HTMLElement,
  layer: HTMLElement,
  options: FollowOptions = {},
): () => void {
  const page = layer.ownerDocument;
  let frame = 0;
  const place = (): void => putNextTo(control, layer, options);
  const onScroll = (event: Event): void => {
    if (!(event.target instanceof Node) || !layer.contains(event.target)) place();
  };
  const sizes = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  });
  place();
  sizes.observe(layer);
  if (options.fillsControl) sizes.observe(control);
  page.addEventListener('scroll', onScroll, true);
  page.defaultView?.addEventListener('resize', place);
  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    page.removeEventListener('scroll', onScroll, true);
    page.defaultView?.removeEventListener('resize', place);
  };
}

import type { experimental_AstroContainer as Container } from 'astro/container';

type Part = Parameters<Container['renderToString']>[0];
type Args = Readonly<Record<string, unknown>>;
type Slot = { component: Part; props?: Args; slots?: Args };

const isPart = (value: unknown): value is Part => typeof value === 'function';

const slotHtml = async (container: Container, value: unknown): Promise<string> => {
  if (Array.isArray(value))
    return (await Promise.all(value.map((item) => slotHtml(container, item)))).join('');
  if (typeof value === 'string') return value;
  if (isPart(value)) return storyHtml(container, value, {});
  const { component, props = {}, slots = {} } = value as Slot;
  return storyHtml(container, component, { ...props, slots });
};

export const storyHtml = async (
  container: Container,
  component: Part,
  { slots = {}, ...props }: Args,
): Promise<string> => {
  const given = Object.entries(slots as Args).filter(([, value]) => value !== undefined);
  const html = await Promise.all(
    given.map(async ([name, value]) => [name, await slotHtml(container, value)] as const),
  );
  return container.renderToString(component, { props, slots: Object.fromEntries(html) });
};

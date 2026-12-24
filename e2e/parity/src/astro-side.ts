import { experimental_AstroContainer as AstroContainer } from 'astro/container';

type Factory = Parameters<
  Awaited<ReturnType<typeof AstroContainer.create>>['renderToString']
>[0] & { moduleId?: string };
type Node = { component: Factory; props?: Record<string, unknown>; slots?: Slots };
type Slots = Record<string, string | Factory | Node | undefined>;

export const isFactory = (value: unknown): value is Factory =>
  typeof value === 'function' && typeof (value as Factory).moduleId === 'string';

export const astroHtml = async (
  component: Factory,
  { slots = {}, ...props }: Record<string, unknown>,
): Promise<string> => {
  const container = await AstroContainer.create();
  const drawn: Record<string, string> = {};
  for (const [name, value] of Object.entries(slots as Slots)) {
    if (value === undefined) continue;
    if (typeof value === 'string') drawn[name] = value;
    else if (isFactory(value)) drawn[name] = await astroHtml(value, {});
    else drawn[name] = await astroHtml(value.component, { ...value.props, slots: value.slots });
  }
  return container.renderToString(component, { props, slots: drawn });
};

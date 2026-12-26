import { StrictMode, useEffect, type ComponentType, type ReactNode } from 'react';

export type PageProps = { name: string; others?: Promise<void> | undefined };
type PageModule = { default: ComponentType<PageProps>; names?: readonly string[] };
export type Shown = PageProps & { Page: ComponentType<PageProps>; visits: number };

const modules = import.meta.glob<PageModule>('./pages/**/*.tsx');

const partsOf = (path: string) => {
  const [kind = 'index', name = ''] = path.split('/').filter(Boolean);
  return { kind, name };
};

export const fileOf = (path: string): string => {
  const { kind, name } = partsOf(path);
  const own = `./pages/${kind}/${name}.tsx`;
  return (own in modules ? own : `./pages/${kind}.tsx`).slice(2);
};

export const titleOf = (path: string): string =>
  ['Fixture app', ...path.split('/').filter(Boolean)].join(' ');

const load = (file: string): Promise<PageModule> => {
  const page = modules[`./${file}`];
  if (page === undefined) throw new Error(`site: no page ${file}`);
  return page();
};

export const pageOf = async (path: string) => ({
  Page: (await load(fileOf(path))).default,
  name: partsOf(path).name,
});

export const paths = async (): Promise<string[]> => {
  const lists = await Promise.all(
    Object.keys(modules).map(async (key) => {
      const own = key.slice('./pages/'.length, -'.tsx'.length);
      if (own === 'index') return ['/'];
      const { names } = await load(key.slice(2));
      return names === undefined ? [`/${own}/`] : names.map((name) => `/${own}/${name}/`);
    }),
  );
  return lists.flat();
};

function Visit({ visits, children }: { visits: number; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.dataset.visits = String(visits);
  }, [visits]);
  return children;
}

export const view = ({ Page, visits, ...props }: Shown) => (
  <StrictMode>
    <Visit visits={visits}>
      <Page {...props} />
    </Visit>
  </StrictMode>
);

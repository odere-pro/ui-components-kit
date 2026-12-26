'use client';

import { createContext, useContext, useState, type Context, type ReactNode } from 'react';

type Texts = Map<string, readonly string[]>;

const KEY: unique symbol = Symbol.for('@odere-pro/ui-components-kit-react/page-texts');
const shared = globalThis as { [KEY]?: Context<Texts | undefined> };

export const PageTextsContext = (shared[KEY] ??= createContext<Texts | undefined>(undefined));

export function PageTexts({ children }: { children?: ReactNode }) {
  const outer = useContext(PageTextsContext);
  const [own] = useState<Texts>(() => new Map());
  return <PageTextsContext value={outer ?? own}>{children}</PageTextsContext>;
}

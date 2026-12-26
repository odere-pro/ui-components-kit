import { createContext, runInContext } from 'node:vm';

const CONST = /^const (\w+)(?:: [^=\n]+)? = (.*;$|[\s\S]*?^[\])}].*;$)/gm;

export type Scope = ReturnType<typeof createContext>;

export const constsOf = (source: string): Scope => {
  const scope = createContext({});
  for (const [, name = '', text = ''] of source.matchAll(CONST)) {
    try {
      runInContext(`var ${name} = ${text}`, scope, { timeout: 100 });
    } catch {
      continue;
    }
  }
  return scope;
};

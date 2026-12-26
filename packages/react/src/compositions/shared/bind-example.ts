export type Stop = () => void;
export type Bind = (scope: ParentNode) => Stop;

const rootOf = (scope: ParentNode, name: string): HTMLElement | null => {
  const selector = `[data-example="${name}"]`;
  return scope instanceof HTMLElement && scope.matches(selector)
    ? scope
    : scope.querySelector<HTMLElement>(selector);
};

export const bindExample =
  (name: string, bind: (root: HTMLElement, signal: AbortSignal) => void): Bind =>
  (scope) => {
    const root = rootOf(scope, name);
    if (root === null || root.dataset.exampleBound !== undefined) return () => undefined;
    const life = new AbortController();
    root.dataset.exampleBound = '';
    bind(root, life.signal);
    return () => {
      life.abort();
      delete root.dataset.exampleBound;
    };
  };

type Stop = () => void;

const nothing: Stop = () => undefined;

export function bindOnce(root: HTMLElement, bind: () => Stop | undefined, mark = 'uiBound'): Stop {
  if (root.dataset[mark] !== undefined) return nothing;
  const stop = bind();
  if (!stop) return nothing;
  root.dataset[mark] = '';
  let bound = true;
  return () => {
    if (!bound) return;
    bound = false;
    stop();
    delete root.dataset[mark];
  };
}

export function rootsOf<T extends HTMLElement>(scope: ParentNode, selector: string): T[] {
  const found = [...scope.querySelectorAll<T>(selector)];
  return scope instanceof HTMLElement && scope.matches(selector) ? [scope as T, ...found] : found;
}

export function bindEach<T extends HTMLElement>(
  scope: ParentNode,
  selector: string,
  bind: (root: T) => Stop,
): Stop {
  const stops = rootsOf<T>(scope, selector).map((root) => bind(root));
  return () => stops.forEach((stop) => stop());
}

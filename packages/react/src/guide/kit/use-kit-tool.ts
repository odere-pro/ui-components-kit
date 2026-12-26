import { useRoot, useShown } from '../../use-root.ts';
import { bindKitTool } from './bind.ts';

export const useKitTool = <T extends HTMLElement = HTMLDivElement>(
  again?: string,
): ((node: T) => () => void) => {
  const { root, ref } = useRoot<T>();
  useShown(root, bindKitTool, again);
  return ref;
};

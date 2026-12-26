export type Bind<T extends HTMLElement> = (root: T) => () => void;

export type BindShown = <T extends HTMLElement>(bind: Bind<T>, root: T) => () => void;

export const bindShown: BindShown = (bind, root) => bind(root);

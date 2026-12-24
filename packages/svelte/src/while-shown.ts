import type { Attachment } from 'svelte/attachments';

export type Bind<T extends HTMLElement> = (root: T) => () => void;

export type WhileShown = <T extends HTMLElement>(bind: Bind<T>, again?: unknown) => Attachment<T>;

export const whileShown: WhileShown = (bind) => (root) => bind(root);

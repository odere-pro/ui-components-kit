import type { GivenOf } from './schema.ts';
import type { menu } from './components/Menu.ts';

type Item = GivenOf<typeof menu>['items'][number];

export type MenuEntry = {
  readonly value: string;
  readonly label: string;
  readonly icon: string | undefined;
  readonly isCurrent: boolean;
  readonly attributes: {
    readonly role: 'menuitem' | 'menuitemradio';
    readonly 'data-value': string;
    readonly 'aria-checked': 'true' | 'false' | undefined;
    readonly 'aria-current': 'true' | undefined;
    readonly 'aria-disabled': 'true' | undefined;
  };
};

export type MenuPart = {
  readonly set: string | undefined;
  readonly hasLine: boolean;
  readonly entries: readonly MenuEntry[];
};

const entryOf = ({ value, label, icon, set, disabled, current }: Item): MenuEntry => {
  const isCurrent = current === true;
  const isChoice = set !== undefined;
  return {
    value,
    label,
    icon,
    isCurrent,
    attributes: {
      role: isChoice ? 'menuitemradio' : 'menuitem',
      'data-value': value,
      'aria-checked': isChoice ? (isCurrent ? 'true' : 'false') : undefined,
      'aria-current': isCurrent && !isChoice ? 'true' : undefined,
      'aria-disabled': disabled === true ? 'true' : undefined,
    },
  };
};

export const menuParts = (items: readonly Item[]): readonly MenuPart[] => {
  const parts: { set: string | undefined; hasLine: boolean; entries: MenuEntry[] }[] = [];
  items.forEach((item, index) => {
    const last = parts.at(-1);
    if (item.set !== undefined && last?.set === item.set) last.entries.push(entryOf(item));
    else
      parts.push({
        set: item.set,
        hasLine: item.divider === true && index > 0,
        entries: [entryOf(item)],
      });
  });
  return parts;
};

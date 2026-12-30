const NAMES: Readonly<Record<string, string>> = {
  ctrl: 'Control',
  '⌃': 'Control',
  cmd: 'Meta',
  command: 'Meta',
  '⌘': 'Meta',
  option: 'Alt',
  '⌥': 'Alt',
  '⇧': 'Shift',
  esc: 'Escape',
  '↵': 'Enter',
  '⇥': 'Tab',
  '↑': 'ArrowUp',
  '↓': 'ArrowDown',
  '←': 'ArrowLeft',
  '→': 'ArrowRight',
};

const nameOf = (key: string): string => {
  const sign = key.trim();
  return NAMES[sign.toLowerCase()] ?? (sign.length === 1 ? sign.toUpperCase() : sign);
};

export const keyShortcuts = (...sets: readonly (readonly string[] | undefined)[]) => {
  const texts = sets.flatMap((keys) => (keys ? [keys.map(nameOf).join('+')] : []));
  return texts.length === 0 ? undefined : [...new Set(texts)].join(' ');
};

export type GivenKeys = { keys?: readonly string[]; macKeys?: readonly string[] };
export type KeySet = { signs: readonly string[]; mac: 'true' | 'false' | undefined };

export const keySetsOf = ({ keys, macKeys }: GivenKeys): KeySet[] => {
  if (keys === undefined) return [];
  if (macKeys === undefined) return [{ signs: keys, mac: undefined }];
  return [
    { signs: keys, mac: 'false' },
    { signs: macKeys, mac: 'true' },
  ];
};

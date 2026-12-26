export type Store = Pick<Storage, 'getItem' | 'setItem'>;

export function browserStorage(win: Window): Store | undefined {
  try {
    return win.localStorage;
  } catch {
    return undefined;
  }
}

export function readStored(storage: Store | undefined, key: string): string | null {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function writeStored(storage: Store | undefined, key: string, value: string): void {
  try {
    storage?.setItem(key, value);
  } catch {
    return;
  }
}

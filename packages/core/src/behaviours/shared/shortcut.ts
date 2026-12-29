const INPUT_METHOD = 229;

export const onMac = (platform: string = navigator.platform): boolean =>
  /mac|iphone|ipad|ipod/i.test(platform);

const isLatin = (key: string): boolean => /^[ -\u024f]$/.test(key);

const codeOf = (key: string): string =>
  /\d/.test(key) ? `Digit${key}` : `Key${key.toUpperCase()}`;

const isTaken = (event: KeyboardEvent): boolean =>
  event.defaultPrevented || event.isComposing || event.keyCode === INPUT_METHOD;

export const isShortcut = (event: KeyboardEvent, key: string, mac: boolean): boolean => {
  if (isTaken(event)) return false;
  if (event.altKey || event.shiftKey) return false;
  if (mac ? !event.metaKey || event.ctrlKey : !event.ctrlKey || event.metaKey) return false;
  return isLatin(event.key) ? event.key.toLowerCase() === key : event.code === codeOf(key);
};

export const isSlash = (event: KeyboardEvent): boolean =>
  event.key === '/' && !isTaken(event) && !(event.ctrlKey || event.metaKey || event.altKey);

export const shortcutsText = (key: string | undefined, slash: boolean, mac: boolean): string =>
  [
    ...(key === undefined ? [] : [`${mac ? 'Meta' : 'Control'}+${key.toUpperCase()}`]),
    ...(slash ? ['/'] : []),
  ].join(' ');

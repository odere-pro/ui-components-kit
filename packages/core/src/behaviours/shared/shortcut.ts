const INPUT_METHOD = 229;

export const onMac = (platform: string = navigator.platform): boolean =>
  /mac|iphone|ipad|ipod/i.test(platform);

const isLatin = (key: string): boolean => /^[ -\u024f]$/.test(key);

const codeOf = (key: string): string =>
  /\d/.test(key) ? `Digit${key}` : `Key${key.toUpperCase()}`;

export const isShortcut = (event: KeyboardEvent, key: string, mac: boolean): boolean => {
  if (event.defaultPrevented || event.isComposing || event.keyCode === INPUT_METHOD) return false;
  if (event.altKey || event.shiftKey) return false;
  if (mac ? !event.metaKey || event.ctrlKey : !event.ctrlKey || event.metaKey) return false;
  return isLatin(event.key) ? event.key.toLowerCase() === key : event.code === codeOf(key);
};

export const shortcutText = (key: string, mac: boolean): string =>
  `${mac ? 'Meta' : 'Control'}+${key.toUpperCase()}`;

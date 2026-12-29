export const comeBack = ({ persisted }: { persisted: boolean }): boolean =>
  window.dispatchEvent(Object.assign(new Event('pageshow'), { persisted }));

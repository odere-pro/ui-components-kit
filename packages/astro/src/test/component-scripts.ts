export const stopComponentScripts = (): void => {
  document.dispatchEvent(new Event('astro:before-swap'));
};

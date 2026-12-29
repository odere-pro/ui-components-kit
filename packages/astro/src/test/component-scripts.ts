export const stopComponentScripts = (): void => {
  document.dispatchEvent(new Event('astro:before-swap'));
};

export const startComponentScripts = (): void => {
  stopComponentScripts();
  document.dispatchEvent(new Event('astro:page-load'));
};

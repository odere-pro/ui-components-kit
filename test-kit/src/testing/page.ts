export const clearPage = (): void => {
  document.head.querySelectorAll('style[data-test]').forEach((style) => style.remove());
  document.body.replaceChildren();
  document.body.style.margin = '0';
};

export const addStyle = (css: string): void => {
  const style = document.createElement('style');
  style.dataset.test = '';
  style.textContent = css;
  document.head.append(style);
};

export const addHtml = (html: string): HTMLElement => {
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.append(root);
  return root;
};

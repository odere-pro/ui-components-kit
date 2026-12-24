type Modifier = { metaKey: boolean; ctrlKey: boolean };

export function clickForNewTab(link: HTMLElement, modifier: Modifier): void {
  const target = link.getAttribute('target');
  link.setAttribute('target', '_blank');
  link.dispatchEvent(
    new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, ...modifier }),
  );
  if (target === null) link.removeAttribute('target');
  else link.setAttribute('target', target);
}

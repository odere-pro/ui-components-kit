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

type NewTabSetup = {
  input: HTMLElement;
  marked: () => HTMLElement | undefined;
  mac: boolean;
  signal: AbortSignal;
};

export const bindNewTab = ({ input, marked, mac, signal }: NewTabSetup): void => {
  const onKey = (event: KeyboardEvent): void => {
    const { metaKey, ctrlKey } = event;
    const isNewTab = mac ? metaKey && !ctrlKey : ctrlKey && !metaKey;
    if (event.key !== 'Enter' || !isNewTab || event.altKey || event.shiftKey) return;
    const link = marked();
    if (event.defaultPrevented || event.isComposing || !link?.hasAttribute('href')) return;
    event.preventDefault();
    if (!event.repeat) clickForNewTab(link, { metaKey, ctrlKey });
  };
  input.addEventListener('keydown', onKey, { signal });
};

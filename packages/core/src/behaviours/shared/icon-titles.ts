const HIDDEN_WIDTH = 1;

export function bindIconTitles(root: HTMLElement): () => void {
  const onOver = ({ target }: Event): void => {
    const icon =
      target instanceof Element ? target.closest<HTMLElement>('[data-part="icon"]') : null;
    const words = [...(icon?.parentElement?.querySelectorAll('span') ?? [])].filter(
      (word) => word !== icon,
    );
    if (!icon || !words[0]) return;
    if (words[0].offsetWidth > HIDDEN_WIDTH) icon.removeAttribute('title');
    else icon.title = words.map(({ textContent }) => (textContent ?? '').trim()).join(', ');
  };
  root.addEventListener('pointerover', onOver);
  return () => {
    root.removeEventListener('pointerover', onOver);
    for (const icon of root.querySelectorAll('[data-part="icon"]')) icon.removeAttribute('title');
  };
}

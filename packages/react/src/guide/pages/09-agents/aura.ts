export const bindAuraExample = (root: HTMLElement): (() => void) => {
  const onChange = (event: Event): void => {
    const working = (event.target as HTMLInputElement).checked;
    for (const aura of root.querySelectorAll('.ui-agent-aura'))
      aura.toggleAttribute('data-working', working);
    for (const words of root.querySelectorAll<HTMLElement>('[data-aura-words]'))
      words.hidden = !working;
  };
  const box = root.querySelector('input[name="aura-works"]');
  box?.addEventListener('change', onChange);
  return () => box?.removeEventListener('change', onChange);
};

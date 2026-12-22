export function percentRead(y: number, height: number, view: number): number {
  const room = height - view;
  if (room <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((100 * y) / room)));
}

export function bindProgress(box: HTMLElement): (percent: number) => void {
  const bar = box.querySelector('progress');
  const out = box.querySelector('[data-ui-progress-text]');
  const text = box.dataset.text ?? '{percent}';
  return (percent) => {
    if (bar) bar.value = (percent * bar.max) / 100;
    if (out) out.textContent = text.replace('{percent}', String(percent));
  };
}

export function watchProgress(root: ParentNode, win: Window): () => void {
  const paints = [...root.querySelectorAll<HTMLElement>('[data-ui-progress]')].map(bindProgress);
  const update = (): void => {
    const percent = percentRead(
      win.scrollY,
      win.document.documentElement.scrollHeight,
      win.innerHeight,
    );
    paints.forEach((paint) => paint(percent));
  };
  let frame = 0;
  const onScroll = (): void => {
    if (frame) return;
    frame = win.requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('resize', update);
  update();
  return () => {
    win.cancelAnimationFrame(frame);
    win.removeEventListener('scroll', onScroll);
    win.removeEventListener('resize', update);
  };
}

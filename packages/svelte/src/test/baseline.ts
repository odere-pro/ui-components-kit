export const baselineOf = (element: Element): number => {
  const probe = document.createElement('span');
  probe.style.display = 'inline-block';
  element.prepend(probe);
  const { bottom } = probe.getBoundingClientRect();
  probe.remove();
  return bottom;
};

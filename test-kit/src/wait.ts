export const nextFrame = (): Promise<void> =>
  new Promise((done) => {
    requestAnimationFrame(() => done());
  });

export const settled = async (element: Element): Promise<void> => {
  await Promise.allSettled(element.getAnimations().map((animation) => animation.finished));
};

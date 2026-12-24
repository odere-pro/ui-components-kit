export type StoryResult = {
  storyId: string;
  status: string;
  reporters: { type: string; status: string; result?: { violations?: { id: string }[] } }[];
};

type Events = {
  storyFinished: StoryResult;
  storyRenderPhaseChanged: { storyId: string; newPhase: string };
};

type Preview = {
  channel?: {
    emit: (event: string, detail: object) => void;
    last: <Name extends keyof Events>(event: Name) => Events[Name][] | undefined;
  };
};

declare global {
  interface Window {
    __STORYBOOK_PREVIEW__?: Preview;
  }
}

export const hearNoFrame = (): void =>
  window.addEventListener(
    'message',
    (event) => {
      if (event.source !== window) event.stopImmediatePropagation();
    },
    true,
  );

export const endMotion = (page: Document = document): void => {
  for (const animation of page.getAnimations())
    if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
};

const lastResultIn = (view: Window): StoryResult | undefined => {
  const channel = view.__STORYBOOK_PREVIEW__?.channel;
  const [phase] = channel?.last('storyRenderPhaseChanged') ?? [];
  if (phase?.newPhase === 'completing') endMotion(view.document);
  return channel?.last('storyFinished')?.[0];
};

export const resultOf = (id: string): StoryResult | false => {
  const last = lastResultIn(window);
  return last?.storyId === id && last;
};

export const framesAreDone = (): boolean =>
  [...document.querySelectorAll('iframe')].every((frame) => {
    frame.loading = 'eager';
    return frame.contentWindow !== null && lastResultIn(frame.contentWindow) !== undefined;
  });

export const sizesFollow = async (): Promise<void> => {
  for (let frame = 0; frame < 2; frame += 1) await new Promise(requestAnimationFrame);
};

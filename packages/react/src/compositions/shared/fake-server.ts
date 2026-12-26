export const answerAfter = (seconds: number) => (): Promise<void> =>
  new Promise((done) => {
    setTimeout(done, seconds * 1000);
  });

export const heldAnswer = (): { answer: () => Promise<void>; send: () => void } => {
  let send = (): void => undefined;
  const held = new Promise<void>((done) => {
    send = done;
  });
  return { answer: () => held, send: () => send() };
};

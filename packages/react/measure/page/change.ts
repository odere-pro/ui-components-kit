type Args = Record<string, unknown>;
type Shown = { storyId: string; files?: readonly { name: string; code: string }[] };
type ArgTypes = Record<string, { type?: { name?: string } } | undefined>;

type Store = {
  args: { get: (id: string) => Args };
  loadStory: (story: { storyId: string }) => Promise<{ argTypes: ArgTypes }>;
};

type Tools = {
  storyStoreValue: Store;
  channel: {
    emit: (event: string, detail: object) => void;
    on: (event: string, hear: (shown: Shown) => void) => void;
  };
};

export type Change = { key: string; html: string; code: string; before: string };

const SHOWN = 'ui-components-kit/code/shown';
const ASKED = 'ui-components-kit/code/asked';
const WORD = 'Changed word';
const TEXT =
  /^(?:label|title|text|caption|heading|name|summary|message|author|task|tool|dark)$|Label$/;
const LIMIT = 5000;

type Found = { key: string; value: unknown };

const changedIn = (value: unknown): Found | undefined => {
  if (value === null || typeof value !== 'object' || 'component' in value) return undefined;
  const entries = Object.entries(value).filter(([key]) => key !== 'texts');
  const text = entries.find(
    ([key, item]) => TEXT.test(key) && typeof item === 'string' && item !== '',
  );
  if (text !== undefined) return { key: text[0], value: { ...value, [text[0]]: WORD } };
  for (const [key, item] of entries) {
    const inner = changedIn(item);
    if (inner === undefined) continue;
    const copy = Array.isArray(value)
      ? value.map((old: unknown, at) => (String(at) === key ? inner.value : old))
      : { ...value, [key]: inner.value };
    return { key, value: copy };
  }
  return undefined;
};

const tools = (): Tools =>
  (window as unknown as { __STORYBOOK_PREVIEW__: Tools }).__STORYBOOK_PREVIEW__;
const rootHtml = (): string => document.querySelector('#storybook-root')?.innerHTML ?? '';

const until = async (isDone: () => boolean): Promise<void> => {
  const end = performance.now() + LIMIT;
  while (!isDone() && performance.now() < end) await new Promise((done) => setTimeout(done, 20));
};

const heard: { shown?: Shown } = {};

const codeWhen = async (id: string, isRight: (code: string) => boolean): Promise<string> => {
  const read = () =>
    heard.shown?.storyId === id ? (heard.shown.files ?? []).map(({ code }) => code).join('\n') : '';
  await until(() => read() !== '' && isRight(read()));
  return read();
};

export const changeText = async (id: string): Promise<Change | undefined> => {
  const { channel, storyStoreValue: store } = tools();
  channel.on(SHOWN, (shown) => {
    heard.shown = shown;
  });
  channel.emit(ASKED, {});
  await store.loadStory({ storyId: id });
  const args = store.args.get(id);
  const found = changedIn(args);
  if (found === undefined) return undefined;
  const { key } = found;
  const before = await codeWhen(id, () => true);
  channel.emit('updateStoryArgs', {
    storyId: id,
    updatedArgs: { [key]: (found.value as Args)[key] },
  });
  await until(() => rootHtml().includes(WORD));
  const code = await codeWhen(id, (text) => text.includes(WORD));
  return { key, html: rootHtml(), code, before };
};

export const setArgs = (id: string, updatedArgs: Args): void =>
  tools().channel.emit('updateStoryArgs', { storyId: id, updatedArgs });

export const resetArgs = (id: string): void =>
  tools().channel.emit('resetStoryArgs', { storyId: id });

export const controlsOf = async (id: string): Promise<string[]> => {
  const { argTypes } = await tools().storyStoreValue.loadStory({ storyId: id });
  return Object.keys(argTypes);
};

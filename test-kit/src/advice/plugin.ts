import { ADVICE_FILE, adviceOf } from './advice.ts';

const COMPONENT = /^([A-Z]\w*)\.md$/;

type Facts = () => ReadonlyMap<string, string>;
type Answer = {
  setHeader: (name: string, value: string) => unknown;
  end: (body: string) => unknown;
};
type Handle = (request: { url?: string }, answer: Answer, next: () => void) => void;
type Server = { middlewares: { use: (handle: Handle) => unknown } };
type Build = { emitFile: (file: { type: 'asset'; fileName: string; source: string }) => unknown };

const adviceJson = (facts: Facts): string =>
  JSON.stringify(
    Object.fromEntries(
      [...facts()].flatMap(([file, page]) => {
        const name = COMPONENT.exec(file)?.[1];
        return name === undefined ? [] : [[name, adviceOf(page)]];
      }),
    ),
  );

export const advicePlugin = (facts: Facts) => ({
  name: 'advice',
  configureServer(server: Server) {
    server.middlewares.use((request, answer, next) => {
      if (request.url?.split('?')[0] !== `/${ADVICE_FILE}`) return next();
      answer.setHeader('Content-Type', 'application/json');
      answer.setHeader('Cache-Control', 'no-store');
      answer.end(adviceJson(facts));
    });
  },
  generateBundle(this: Build) {
    this.emitFile({ type: 'asset', fileName: ADVICE_FILE, source: adviceJson(facts) });
  },
});

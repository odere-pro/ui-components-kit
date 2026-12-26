import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const PACKAGE = '@odere-pro/ui-components-kit-react/';
const OWN_PART = /^@odere-pro\/ui-components-kit-react\/(\w+)$/;

const optionsOf = (): ts.CompilerOptions => {
  const { config } = ts.readConfigFile(`${root}tsconfig.json`, ts.sys.readFile) as {
    config: object;
  };
  return ts.parseJsonConfigFileContent({ ...config, include: [], files: [] }, ts.sys, root).options;
};

const sourceOf = (name: string): string =>
  name === 'Icon' ? `${root}src/Icon.tsx` : `${root}src/components/${name}/${name}.tsx`;

export const typeProblems = (
  files: readonly string[],
  drafts: ReadonlyMap<string, string> = new Map(),
): ReadonlyMap<string, readonly string[]> => {
  const options = optionsOf();
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (path) => drafts.has(path) || fileExists(path);
  host.readFile = (path) => drafts.get(path) ?? readFile(path);
  host.getSourceFile = (path, version, ...rest) => {
    const draft = drafts.get(path);
    return draft === undefined
      ? getSourceFile(path, version, ...rest)
      : ts.createSourceFile(path, draft, version, true);
  };
  host.resolveModuleNameLiterals = (names, from) =>
    names.map(({ text }) => {
      const [, name] = OWN_PART.exec(text) ?? [];
      if (name === undefined) return ts.resolveModuleName(text, from, options, host);
      const path = sourceOf(name);
      return {
        resolvedModule: fileExists(path)
          ? { resolvedFileName: path, extension: ts.Extension.Tsx }
          : undefined,
      };
    });
  const own = [...files, ...drafts.keys()];
  const program = ts.createProgram([`${root}src/env.d.ts`, ...own], options, host);
  return new Map(
    own.map((path) => {
      const source = program.getSourceFile(path);
      const found =
        source === undefined
          ? []
          : [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)];
      const texts = found.map(({ messageText }) =>
        ts.flattenDiagnosticMessageText(messageText, ' '),
      );
      return [path, source === undefined ? [`${path} is not there`] : texts];
    }),
  );
};

const IMPORT = /^import (\w+) from '([^']+)';$/gm;
const NEEDS_CLIENT = /\bon[A-Z]\w*=\{|\buse[A-Z]\w*[<(]/;

export const formProblems = (source: string): string[] => {
  const wrongNames = [...source.matchAll(IMPORT)]
    .filter(([, name, path = '']) => path.startsWith(PACKAGE) && path !== `${PACKAGE}${name}`)
    .map(([, name, path]) => `${name} comes from ${path}`);
  const isMarked = source.startsWith("'use client';\n");
  if (NEEDS_CLIENT.test(source) === isMarked) return wrongNames;
  return [...wrongNames, isMarked ? "'use client' is not needed" : "'use client' is missing"];
};

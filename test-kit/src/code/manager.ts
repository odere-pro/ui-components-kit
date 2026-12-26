import { createElement as h, useEffect, useState, type ReactNode } from 'react';
import { AddonPanel, SyntaxHighlighter } from 'storybook/internal/components';
import { addons, types, useStorybookApi, useStorybookState } from 'storybook/manager-api';
import { useTheme } from 'storybook/theming/emotion';
import { CODE_ASKED, CODE_SHOWN, PANEL } from './events.ts';
import type { CodeFile, ShownCode } from './types.ts';
import { writeFilesCommand } from './write-files.ts';

type Shown = Partial<ShownCode> & { readonly storyId: string };

type Language = 'bash' | 'css' | 'html' | 'md' | 'tsx' | 'typescript';

const LANGUAGES: Readonly<Record<string, Language>> = {
  css: 'css',
  md: 'md',
  sh: 'bash',
  ts: 'typescript',
  tsx: 'tsx',
};
const languageOf = (name: string): Language => LANGUAGES[name.split('.').at(-1) ?? ''] ?? 'html';

const TEXT = { margin: 0 };
const COLUMN = { display: 'grid', gap: 20, alignContent: 'start', minWidth: 0 };
const PAGE = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
  gap: 24,
  padding: 16,
  fontSize: 13,
};

const CopyButton = ({ text, label }: { text: string; label: string }) => {
  const { color } = useTheme();
  const [isCopied, setIsCopied] = useState(false);
  useEffect(() => {
    if (!isCopied) return undefined;
    const timer = setTimeout(() => setIsCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [isCopied]);
  return h(
    'button',
    {
      type: 'button',
      onClick: () => void navigator.clipboard.writeText(text).then(() => setIsCopied(true)),
      style: {
        background: color.secondary,
        color: color.lightest,
        border: 0,
        borderRadius: 4,
        padding: '6px 12px',
        font: 'inherit',
        fontWeight: 700,
        cursor: 'pointer',
        flex: 'none',
      },
    },
    isCopied ? 'Copied' : label,
  );
};

const Code = ({ name, code }: CodeFile) =>
  h(SyntaxHighlighter, {
    language: languageOf(name),
    copyable: true,
    bordered: true,
    padded: true,
    wrapLongLines: true,
    children: code,
  });

const Step = ({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children?: ReactNode;
}) =>
  h(
    'section',
    { style: { display: 'grid', gap: 8 } },
    h(
      'div',
      {
        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
      },
      h('h2', { style: { margin: 0, fontSize: 14 } }, title),
      action,
    ),
    children,
  );

const FileList = ({ files }: { files: readonly CodeFile[] }) =>
  files.map((file, index) =>
    h(
      'details',
      { key: file.name, open: index === 0 },
      h('summary', { style: { cursor: 'pointer', padding: '4px 0', fontWeight: 700 } }, file.name),
      h(Code, file),
    ),
  );

const Page = ({ install, layout, needs, files, folder }: ShownCode) => {
  const [first] = files;
  const isAlone = files.length === 1;
  const copy = isAlone
    ? h(CopyButton, { text: first?.code ?? '', label: 'Copy the code' })
    : h(CopyButton, {
        text: writeFilesCommand(folder, files),
        label: `Copy 1 command for ${files.length} files`,
      });
  const setup = h(
    'div',
    { style: COLUMN },
    h(
      Step,
      { title: '1. Once for your app' },
      h(Code, { name: 'install.sh', code: install }),
      h('p', { style: TEXT }, 'Put this line in the layout of your app:'),
      h(Code, { name: 'layout.ts', code: layout }),
    ),
    h(
      Step,
      { title: '2. What this needs' },
      ...needs.map((need) => h('p', { key: need, style: TEXT }, need)),
    ),
  );
  const paste = h(
    'div',
    { style: COLUMN },
    h(
      Step,
      {
        title: isAlone ? '3. Paste this' : '3. Paste the command in the folder of your app',
        action: copy,
      },
      isAlone && first !== undefined
        ? h(Code, { key: first.code, ...first })
        : h(
            'p',
            { style: TEXT },
            `It writes the files to ${folder}/. Then use ${first?.name ?? ''} in a page.`,
          ),
      isAlone ? null : h(FileList, { files }),
    ),
  );
  return h('div', { style: PAGE }, setup, paste);
};

const isComplete = (shown: Shown | undefined): shown is ShownCode => shown?.files !== undefined;

const CodePanel = () => {
  const api = useStorybookApi();
  const { storyId } = useStorybookState();
  const [shown, setShown] = useState<Shown>();
  useEffect(() => {
    const stop = api.on(CODE_SHOWN, setShown);
    api.emit(CODE_ASKED);
    return stop;
  }, [api]);
  if (shown?.storyId !== storyId) return null;
  return isComplete(shown)
    ? h(Page, shown)
    : h(
        'p',
        { style: { padding: 16 } },
        'This page is a part of the guide. It has no code to copy.',
      );
};

addons.register(PANEL, () => {
  addons.add(PANEL, {
    type: types.PANEL,
    title: 'Code',
    render: ({ active = false }) => h(AddonPanel, { active, children: h(CodePanel) }),
  });
});
addons.setConfig({ selectedPanel: PANEL });

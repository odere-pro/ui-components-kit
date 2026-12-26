import {
  parseMarkdown,
  type MarkdownOptions,
  type MarkdownTree,
} from '@odere-pro/ui-components-kit-markdown';
import { useContext, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { freePrefix } from './draw.ts';
import { joinPage, type TextOnPage } from './page-ids.ts';
import { PageTextsContext } from './PageTexts.tsx';

type Source = MarkdownOptions & { text: string; tree?: MarkdownTree | undefined };

const readFree = (text: string, options: MarkdownOptions, used: ReadonlySet<string>) => {
  const plain = parseMarkdown(text, options);
  const prefix = freePrefix(text, options, plain.ids, used);
  const isPlain = prefix === (options.idPrefix ?? '');
  const { ids } = isPlain ? plain : parseMarkdown(text, { ...options, idPrefix: prefix });
  return { prefix, ids };
};

const optionsOf = ({ idPrefix, figureHosts, resolve }: Source): MarkdownOptions => ({
  ...(idPrefix === undefined ? {} : { idPrefix }),
  ...(figureHosts === undefined ? {} : { figureHosts }),
  ...(resolve === undefined ? {} : { resolve }),
});

const usedBefore = (
  texts: ReadonlyMap<string, readonly string[]>,
  key: string,
): ReadonlySet<string> => {
  const entries = [...texts];
  const at = entries.findIndex(([each]) => each === key);
  return new Set(entries.slice(0, at < 0 ? entries.length : at).flatMap(([, ids]) => ids));
};

export const useTextOnPage = (source: Source): MarkdownTree => {
  const { text, tree, idPrefix, figureHosts, resolve } = source;
  const texts = useContext(PageTextsContext);
  const key = useId();
  const [auto, setAuto] = useState(() => {
    if (tree !== undefined || texts === undefined) return '';
    const { prefix, ids } = readFree(text, optionsOf(source), usedBefore(texts, key));
    texts.set(key, ids);
    return prefix;
  });
  const chosen = useRef(auto);
  const latest = useRef(source);
  const onPage = useRef<TextOnPage>(null);
  const hasTree = tree !== undefined;

  useLayoutEffect(() => {
    latest.current = source;
  });

  useLayoutEffect(() => {
    const joined = joinPage(document, (used) => {
      const newest = latest.current;
      if (newest.tree !== undefined) {
        texts?.set(key, []);
        return [];
      }
      const { prefix, ids } = readFree(newest.text, optionsOf(newest), used);
      texts?.set(key, ids);
      if (prefix !== chosen.current) {
        chosen.current = prefix;
        setAuto(prefix);
      }
      return ids;
    });
    onPage.current = joined;
    return () => {
      texts?.delete(key);
      joined.leave();
    };
  }, [texts, key]);

  useLayoutEffect(() => {
    onPage.current?.settle();
  }, [text, idPrefix, hasTree]);

  const prefix = idPrefix !== undefined && idPrefix !== '' ? idPrefix : auto;
  const hosts = figureHosts && JSON.stringify(figureHosts);

  return useMemo(
    () =>
      tree ??
      parseMarkdown(text, {
        idPrefix: prefix,
        ...(hosts === undefined ? {} : { figureHosts: JSON.parse(hosts) as string[] }),
        ...(resolve === undefined ? {} : { resolve }),
      }),
    [tree, text, prefix, hosts, resolve],
  );
};

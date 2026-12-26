'use client';

import './contrast.css';
import type { CSSProperties } from 'react';
import Badge from '../../components/Badge/Badge.tsx';
import { needOf, type Use } from './contrast.ts';
import { cssVariable, pathOf } from './tokens.ts';
import { useKitTool } from './use-kit-tool.ts';

type Props = { text: string; ground: string; pair: string; use?: Use };

export default function KitContrast({ text, ground, pair, use = 'text' }: Props) {
  const ref = useKitTool([text, ground, use].join());
  const style = {
    '--kit-front': cssVariable(text),
    '--kit-behind': cssVariable(ground),
  } as CSSProperties;
  return (
    <div
      className="kit-contrast"
      data-kit-contrast={text}
      data-ground={ground}
      data-use={use}
      ref={ref}
    >
      <div className="kit-contrast-sample" style={style} data-use={use} aria-hidden="true">
        <div>
          {use === 'mark' ? (
            <>
              <span />
              <span />
            </>
          ) : (
            <span>Read me</span>
          )}
        </div>
      </div>
      <div className="kit-contrast-pair">
        <strong>{pair}</strong>
        <code data-kit-codes="" />
        <code>{`${pathOf(text)} on ${pathOf(ground)}`}</code>
      </div>
      <p className="kit-contrast-ratio" data-kit-ratio="" />
      <div className="kit-contrast-verdict">
        <span data-kit-result="pass" hidden>
          <Badge label="Pass" tone="pass" />
        </span>
        <span data-kit-result="fail" hidden>
          <Badge label="Fail" tone="fail" />
        </span>
        <span>{needOf(use)}</span>
      </div>
    </div>
  );
}

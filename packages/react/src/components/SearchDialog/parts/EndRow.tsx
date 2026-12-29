import type { SearchDialogProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';

type Hint = NonNullable<SearchDialogProps['hints']>[number];
type Props = {
  id: string;
  menuId: string;
  hints: readonly Hint[];
  actionsLabel: string | undefined;
  composeLabel: string | undefined;
  altKey: string | undefined;
};

function Hints({ hints }: { hints: readonly Hint[] }) {
  if (hints.length === 0) return null;
  return (
    <p data-part="hints">
      {hints.map((hint, i) => (
        <span key={i} data-part="hint">
          {`${hint.label} `}
          <span data-part="keys">
            {hint.keys.map((cap, j) => (
              <kbd key={j}>{cap}</kbd>
            ))}
          </span>
        </span>
      ))}
    </p>
  );
}

function ActionsButton({
  label,
  menuId,
  altKey,
}: {
  label: string;
  menuId: string;
  altKey: string | undefined;
}) {
  return (
    <div className="ui-menu">
      <Button
        label={label}
        aria-haspopup="menu"
        aria-expanded="false"
        aria-controls={menuId}
        aria-disabled="true"
        labelContent={
          <>
            <span data-part="label">{label}</span>
            {altKey !== undefined && (
              <span data-part="keys">
                <kbd data-ui-mac="true" hidden>
                  ⌥
                </kbd>
                <kbd data-ui-mac="false">{altKey}</kbd>
                <kbd>↵</kbd>
              </span>
            )}
          </>
        }
      />
      <div id={menuId} role="menu" popover="manual" aria-label={label} />
    </div>
  );
}

export default function EndRow({ id, menuId, hints, actionsLabel, composeLabel, altKey }: Props) {
  if (actionsLabel === undefined && composeLabel === undefined) return <Hints hints={hints} />;
  return (
    <div data-part="end-row" id={id}>
      <Hints hints={hints} />
      {actionsLabel !== undefined && (
        <ActionsButton label={actionsLabel} menuId={menuId} altKey={altKey} />
      )}
      {composeLabel !== undefined && (
        <Button
          label={composeLabel}
          value="compose"
          labelContent={
            <>
              <span data-part="label">{composeLabel}</span>
              <span data-part="keys">
                <kbd>⇥</kbd>
              </span>
            </>
          }
        />
      )}
    </div>
  );
}

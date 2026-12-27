import { StrictMode, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import Checkbox from '../components/Checkbox/Checkbox.tsx';
import ErrorSummary from '../components/ErrorSummary/ErrorSummary.tsx';
import Field from '../components/Field/Field.tsx';

type Errors = { name: string; text: string }[];

export type FormPartsState = {
  value: string;
  filled: string | undefined;
  all: boolean;
  some: boolean;
  errors: Errors;
  found: Errors;
  refuses: boolean;
};

const first: FormPartsState = {
  value: '7',
  filled: 'Filled by agent-2',
  all: false,
  some: true,
  errors: [],
  found: [{ name: 'held', text: 'Held: Write 6 or less.' }],
  refuses: false,
};

let state = first;
let give: (next: FormPartsState) => void = () => undefined;
let root: Root | undefined;

const change = (next: Partial<FormPartsState>): void => {
  state = { ...state, ...next };
  give(state);
};

function FormParts() {
  const [shown, setShown] = useState(first);
  useLayoutEffect(() => {
    give = setShown;
  }, []);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        change({ errors: state.found });
      }}
    >
      <ErrorSummary label={`Error: ${String(shown.errors.length)}`} errors={shown.errors} />
      <Field
        label="Held"
        name="held"
        help="Help"
        value={shown.value}
        filledLabel={shown.filled}
        onChange={(_, value) => change({ value, filled: '' })}
      />
      <Field
        label="Free"
        name="free"
        help="Help"
        defaultValue="7"
        filledLabel="Filled by agent-2"
      />
      <Checkbox
        label="Held stores"
        name="held-all"
        checked={shown.all}
        indeterminate={shown.some}
        onChange={(_, all) => {
          if (!state.refuses) change({ all, some: false });
        }}
      />
      <Checkbox label="Free stores" name="free-all" indeterminate />
      <button type="submit">Send</button>
      <button type="reset">Reset</button>
    </form>
  );
}

export const show = (): void => {
  flushSync(() => root?.unmount());
  state = first;
  const target = document.createElement('div');
  document.body.replaceChildren(target);
  root = createRoot(target);
  flushSync(() =>
    root?.render(
      <StrictMode>
        <FormParts />
      </StrictMode>,
    ),
  );
};

export const now = (): FormPartsState => state;

export const set = (next: Partial<FormPartsState>): void => flushSync(() => change(next));

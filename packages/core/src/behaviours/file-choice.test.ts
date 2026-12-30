// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { bindFileChoices, sortFiles, takesFile } from './file-choice.ts';

const orders = new File(['store'], 'Orders.CSV', { type: 'text/csv' });
const photo = new File(['shelf'], 'shelf.png', { type: 'image/png' });
const second = new File(['store'], 'more.csv', { type: 'text/csv' });

const draw = (drop = '<p data-part="drop" hidden>Drop a file here.</p>') => {
  document.body.innerHTML = `<div data-ui-file-field><div data-part="box">
    <input type="file" data-part="control" accept=".csv" />${drop}</div></div>`;
  const [root, control] = [document.querySelector('div'), document.querySelector('input')];
  if (!root || !control) throw new Error('no FileField');
  return { root, control, words: document.querySelector<HTMLElement>('p') };
};

let stop = (): void => undefined;
afterEach(() => stop());

describe('Q-3 the files that a drop takes', () => {
  it('takes a file by its ending, its type or its group of types', () => {
    expect(takesFile('.csv', orders)).toBe(true);
    expect(takesFile('text/csv', orders)).toBe(true);
    expect(takesFile('.pdf, image/*', photo)).toBe(true);
    expect(takesFile('.csv,text/csv', photo)).toBe(false);
  });

  it('takes each file with no accept', () => {
    expect(takesFile('', photo)).toBe(true);
    expect(takesFile(' , ', photo)).toBe(true);
  });

  it('takes 1 file, or each file with multiple, and gives the refused files', () => {
    const files = [photo, orders, second];
    expect(sortFiles(files, '.csv', false)).toEqual({ files: [orders], refused: [photo, second] });
    expect(sortFiles(files, '.csv', true)).toEqual({ files: [orders, second], refused: [photo] });
    expect(sortFiles([], '.csv', true)).toEqual({ files: [], refused: [] });
  });
});

describe('Q-3 the event of a FileField', () => {
  it('sends chooseFiles when the control changes, and stops after the cleanup', () => {
    const { control } = draw('');
    const heard: unknown[] = [];
    document.body.addEventListener('chooseFiles', (event) =>
      heard.push((event as CustomEvent).detail),
    );
    stop = bindFileChoices(document);
    control.dispatchEvent(new Event('change', { bubbles: true }));
    expect(heard).toEqual([{ files: [], refused: [] }]);
    stop();
    control.dispatchEvent(new Event('change', { bubbles: true }));
    expect(heard).toHaveLength(1);
  });

  it('shows the words of the drop area only while the script runs', () => {
    const { words } = draw();
    stop = bindFileChoices(document);
    expect(words?.hidden).toBe(false);
    stop();
    expect(words?.hidden).toBe(true);
  });
});

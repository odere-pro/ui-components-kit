import { bindEach, bindOnce } from './shared/bind.ts';

export const keyboard = [
  { key: 'Tab', does: 'Moves to the control' },
  { key: 'Space', does: 'Opens the window of the system' },
];

export type FileChoice = { files: File[]; refused: File[] };

export function takesFile(accept: string, file: { name: string; type: string }): boolean {
  const rules = accept.split(',').flatMap((rule) => rule.trim().toLowerCase() || []);
  const [name, type] = [file.name.toLowerCase(), file.type.toLowerCase()];
  return (
    rules.length === 0 ||
    rules.some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      return rule.endsWith('/*') ? type.startsWith(rule.slice(0, -1)) : type === rule;
    })
  );
}

export function sortFiles(files: readonly File[], accept: string, isMultiple: boolean): FileChoice {
  const taken = files.filter((file) => takesFile(accept, file));
  const kept = isMultiple ? taken : taken.slice(0, 1);
  return { files: kept, refused: files.filter((file) => !kept.includes(file)) };
}

const holdsFiles = (event: DragEvent): boolean =>
  event.dataTransfer?.types.includes('Files') === true;

const fill = (control: HTMLInputElement, files: readonly File[]): void => {
  const list = new DataTransfer();
  files.forEach((file) => list.items.add(file));
  control.files = list.files;
};

export function bindFileChoice(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    const box = root.querySelector<HTMLElement>(':scope > [data-part="box"]');
    const control = box?.querySelector<HTMLInputElement>(':scope > input[type="file"]');
    if (!box || !control) return undefined;
    const words = box.querySelector<HTMLElement>(':scope > [data-part="drop"]');
    let refused: File[] = [];

    const tell = (detail: FileChoice): void => {
      root.dispatchEvent(new CustomEvent('chooseFiles', { bubbles: true, detail }));
    };
    const onChange = (): void => {
      tell({ files: [...(control.files ?? [])], refused });
      refused = [];
    };
    const mark = (isOver: boolean): void => {
      box.toggleAttribute('data-over', isOver);
    };
    const onOver = (event: DragEvent): void => {
      if (!holdsFiles(event) || !event.dataTransfer) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = control.matches(':disabled') ? 'none' : 'copy';
      mark(!control.matches(':disabled'));
    };
    const onLeave = (event: DragEvent): void => {
      if (!box.contains(event.relatedTarget as Node | null)) mark(false);
    };
    const onDrop = (event: DragEvent): void => {
      if (!holdsFiles(event)) return;
      event.preventDefault();
      mark(false);
      if (control.matches(':disabled')) return;
      const choice = sortFiles(
        [...(event.dataTransfer?.files ?? [])],
        control.accept,
        control.multiple,
      );
      if (choice.files.length === 0) return tell(choice);
      refused = choice.refused;
      fill(control, choice.files);
      control.dispatchEvent(new Event('input', { bubbles: true }));
      control.dispatchEvent(new Event('change', { bubbles: true }));
    };

    control.addEventListener('change', onChange);
    if (words) {
      box.addEventListener('dragover', onOver);
      box.addEventListener('dragleave', onLeave);
      box.addEventListener('drop', onDrop);
      words.hidden = false;
    }
    return () => {
      control.removeEventListener('change', onChange);
      box.removeEventListener('dragover', onOver);
      box.removeEventListener('dragleave', onLeave);
      box.removeEventListener('drop', onDrop);
      mark(false);
      if (words) words.hidden = true;
    };
  });
}

export const bindFileChoices = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-file-field]', bindFileChoice);

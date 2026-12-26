import Markdown from '@odere-pro/ui-components-kit-react/Markdown';

const guide = `# Count the orders

Run the report **after** the last order of the day.

## Steps

1. Open the [list of reports](/reports).
2. Run the command.

> [!WARNING]
> A second run writes over the first report.

| Command | Time (s) |
|---|--:|
| Count | 40 |
| Check | 3 |
`;

export default function MarkdownExample() {
  return (
    <Markdown
      text={guide}
      texts={{
        copy: {
          label: 'Copy',
          done: 'Copied',
          error: 'Select the text and copy it',
          errorLabel: 'Error',
        },
        externalHint: '(opens in a new tab)',
        table: 'Table',
        footnotes: 'Footnotes',
        footnote: 'Footnote',
        back: 'Back to the text',
        done: 'Done:',
        open: 'Open:',
        added: 'Added',
        removed: 'Removed',
      }}
    />
  );
}

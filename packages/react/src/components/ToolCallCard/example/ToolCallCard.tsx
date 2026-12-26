import ToolCallCard from '@odere-pro/ui-components-kit-react/ToolCallCard';

export default function ToolCallCardExample() {
  return (
    <ToolCallCard
      tool="read_file"
      state="done"
      stateLabel="Done"
      inputLabel="Input"
      input="src/report.ts"
      outputLabel="Output"
      output="const total = orders.length;"
      outputIsCode
    />
  );
}

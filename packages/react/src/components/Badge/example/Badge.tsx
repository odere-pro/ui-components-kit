import Badge from '@odere-pro/ui-components-kit-react/Badge';

export default function BadgeExample() {
  return (
    <ul>
      <li>
        Report 41 <Badge label="Pass" tone="pass" />
      </li>
      <li>
        Report 42 <Badge label="Fail" tone="fail" />
      </li>
      <li>
        Report 43 <Badge label="Review" tone="warn" />
      </li>
      <li>
        Report 44 <Badge label="Draft" />
      </li>
    </ul>
  );
}

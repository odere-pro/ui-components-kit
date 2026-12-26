import VisuallyHidden from '@odere-pro/ui-components-kit-react/VisuallyHidden';

export default function VisuallyHiddenExample() {
  return (
    <p>
      Orders of this week: <span aria-hidden="true">+12%</span>{' '}
      <VisuallyHidden text="12% more than last week" />
    </p>
  );
}

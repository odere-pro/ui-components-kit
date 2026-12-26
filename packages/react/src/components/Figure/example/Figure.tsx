import BarChart from '@odere-pro/ui-components-kit-react/BarChart';
import Figure from '@odere-pro/ui-components-kit-react/Figure';

const picture =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='80'%3E%3Crect width='160' height='80' fill='gray'/%3E%3C/svg%3E";

export default function FigureExample() {
  return (
    <>
      <Figure
        src={picture}
        alt="An order goes from the cart to the store, then to the door"
        caption="Figure 1: the steps of one order."
      />
      <Figure caption="Figure 2: the render step takes the most time.">
        <BarChart
          title="Load time of each step"
          steps={[
            { label: 'Fetch', value: 0.4 },
            { label: 'Render', value: 1.1 },
          ]}
          marked={1}
          unit="s"
          texts={{ budget: 'Time of each step' }}
        />
      </Figure>
    </>
  );
}

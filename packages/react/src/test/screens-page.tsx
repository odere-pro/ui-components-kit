import { StrictMode, type ComponentType } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import AgentTasks from '../screens/agent-tasks/AgentTasks.tsx';
import Assistant from '../screens/assistant/Assistant.tsx';
import NewDelivery from '../screens/new-delivery/NewDelivery.tsx';
import Order from '../screens/order/Order.tsx';
import Orders from '../screens/orders/Orders.tsx';
import Overview from '../screens/overview/Overview.tsx';
import WeeklyReport from '../screens/weekly-report/WeeklyReport.tsx';

const screens = { AgentTasks, Assistant, NewDelivery, Order, Orders, Overview, WeeklyReport };

export type ScreenName = keyof typeof screens;
type Values = Record<string, string>;

let root: Root | undefined;
let shown: ScreenName = 'Orders';

export const draw = (values: Values = {}): void => {
  const Screen = screens[shown] as ComponentType<Values>;
  flushSync(() =>
    root?.render(
      <StrictMode>
        <Screen {...values} />
      </StrictMode>,
    ),
  );
};

export const show = (name: ScreenName, values: Values = {}): void => {
  root?.unmount();
  const place = document.createElement('div');
  document.body.replaceChildren(place);
  root = createRoot(place);
  shown = name;
  draw(values);
};

export const leave = (): number => {
  root?.unmount();
  root = undefined;
  return document.body.firstElementChild?.childNodes.length ?? 0;
};

import { scrollspy } from '@odere-pro/ui-components-kit-core';

type Stop = () => void;

let users = 0;
let stop: Stop | undefined;

export const bindPageScrollspy = (): Stop => {
  users += 1;
  stop?.();
  stop = scrollspy.bindPageScrollspy(window);
  return () => {
    users -= 1;
    if (users > 0) return;
    stop?.();
    stop = undefined;
  };
};

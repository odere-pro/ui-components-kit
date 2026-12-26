import '@odere-pro/ui-components-kit-css/theme.css';
import { flushSync } from 'react-dom';
import { hydrateRoot } from 'react-dom/client';
import { startNavigation } from './navigation.ts';
import { pageOf, titleOf, view } from './site.tsx';

const place = document.getElementById('root');
if (place === null) throw new Error('client: the page has no root');

let visits = 1;
const root = hydrateRoot(place, view({ ...(await pageOf(location.pathname)), visits }));

startNavigation(async (path) => {
  const page = await pageOf(path);
  return () => {
    visits += 1;
    document.title = titleOf(path);
    flushSync(() => root.render(view({ ...page, visits })));
  };
});

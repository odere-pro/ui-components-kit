import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';
import { library, nameTheTab } from './library-name.ts';

const brandTitle = `<span style="font-size: 20px; line-height: 28px">${library} components</span>`;

addons.setConfig({ theme: { ...themes.normal, brandTitle } });
nameTheTab(document);

# @odere-pro/ui-components-kit-react

The React components of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): controls, tables, charts, page layouts and parts for work with an agent. The package needs React 19. It renders on the server and hydrates in the browser.

## Components

<!-- components:start -->
<!-- components:end -->

## Install

```bash
npm install @odere-pro/ui-components-kit-react @odere-pro/ui-components-kit-css @odere-pro/ui-components-kit-icons @odere-pro/ui-components-kit-core
```

Your app installs each package that its files import:

- `css` holds the theme and the fonts. Each app needs it.
- `icons` holds the icons, for example for a Button with an icon.
- `core` holds the behaviour code that your own scripts call, for example to open a Toast.

## Use

Import the theme once in the layout of your app, then each component from its own path:

```tsx
import '@odere-pro/ui-components-kit-css/theme.css';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Section from '@odere-pro/ui-components-kit-react/Section';

export default function Page() {
  return (
    <main>
      <Section id="start" title="Start">
        <Button label="Save" seal onClick={() => save()} />
      </Section>
    </main>
  );
}
```

Each component imports its own style. A component throws an error with a message when its props have a problem, such as an empty label. The props are the same as in `@odere-pro/ui-components-kit-astro`. A slot of the Astro component is a prop here, and it takes any React content. The default slot is `children`.

If your server loads the package without a bundler, tell your tool to bundle it, because Node cannot import a `.css` file. In Vite, write `ssr: { noExternal: [/^@odere-pro\/ui-components-kit-/] }`.

## Icons

An icon of `@odere-pro/ui-components-kit-icons` is the text of an SVG. `Icon` draws it as an element:

```tsx
import { add16 } from '@odere-pro/ui-components-kit-icons';
import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export const AddButton = () => (
  <Button label="Add a store">
    <Icon svg={add16} />
  </Button>
);
```

`Icon` writes the text of the SVG on the page as it is. Give it only an icon that you trust.

## Form controls and your data

Give `value` and `onChange` to keep a form control and your data equal. `onChange` gets the event, then the new value:

```tsx
import { useState } from 'react';
import Checkbox from '@odere-pro/ui-components-kit-react/Checkbox';
import Field from '@odere-pro/ui-components-kit-react/Field';

export default function Order() {
  const [name, setName] = useState('');
  const [copy, setCopy] = useState(false);
  return (
    <>
      <Field
        label="Name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Checkbox
        label="Send a copy"
        name="copy"
        value="yes"
        checked={copy}
        onChange={(_, isOn) => setCopy(isOn)}
      />
    </>
  );
}
```

- `defaultValue` and `defaultChecked` give only the first value. The browser then holds the value.
- `value` or `checked` with no `onChange` is also only the first value.
- A form reset gives back the last value that your app itself gave, and it calls `onChange`.
- The event is an event of the browser, not of React. `event.target` is the form control.

## Events and refs

A component sends its own events, such as `confirm` of the Dialog. Listen with a prop such as `onConfirm`. The types give the detail of each event:

```tsx
<Dialog
  id="remove"
  title="Remove the report?"
  confirmLabel="Remove"
  cancelLabel="Keep"
  onConfirm={remove}
/>
```

Call `event.preventDefault()` to keep the component as it is, for example until your server answers. The `ref` of a component gives its root element.

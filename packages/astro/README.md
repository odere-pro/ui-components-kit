# @odere-pro/astro

The Astro components of the design library: controls, tables, charts, page layouts and parts for work with an agent. The package needs Astro 7.

## Install

```bash
npm install @odere-pro/astro @odere-pro/css
```

## Use

Import the theme once, then each component from its own path:

```astro
---
import '@odere-pro/css/theme.css';
import Button from '@odere-pro/astro/Button.astro';
import Section from '@odere-pro/astro/Section.astro';
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Example</title>
  </head>
  <body>
    <main>
      <Section id="start" title="Start">
        <Button label="Save" seal />
      </Section>
    </main>
  </body>
</html>
```

Each component imports its own style. The build stops with a message when the props of a component have a problem, such as an empty label.

## Page changes

The components work with the Astro `ClientRouter`, after a page change and after Back. Your page needs no code for it.

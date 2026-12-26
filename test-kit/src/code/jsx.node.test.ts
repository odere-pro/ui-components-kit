import { expect, test } from 'vitest';
import { componentText, jsxOf } from './jsx.ts';

test('class, for and the other HTML names become the React names', () => {
  expect(jsxOf('<label class="a b" for="q" tabindex="0">Name</label>')).toBe(
    '<label className="a b" htmlFor="q" tabIndex="0">Name</label>',
  );
  expect(jsxOf('<p aria-label="x" data-row-id="1">y</p>')).toBe(
    '<p aria-label="x" data-row-id="1">y</p>',
  );
});

test('a style text becomes a style object, and a custom property keeps its name', () => {
  expect(jsxOf('<p style="margin-top: 4px; --gap-size: 2px;">x</p>')).toBe(
    `<p style={{ marginTop: "4px", '--gap-size': "2px" }}>x</p>`,
  );
});

test('an entity in a style is the character that it stands for', () => {
  expect(jsxOf('<p style="font-family: &quot;A &amp; B&quot;; color: red">x</p>')).toBe(
    String.raw`<p style={{ fontFamily: "\"A & B\"", color: "red" }}>x</p>`,
  );
  expect(jsxOf('<p style="content: &#39;&#x41;&#39;">x</p>')).toBe(
    `<p style={{ content: "'A'" }}>x</p>`,
  );
});

test('a boolean attribute stays on, and an empty text stays empty', () => {
  expect(jsxOf('<button disabled>x</button>')).toBe('<button disabled>x</button>');
  expect(jsxOf('<button disabled="">x</button>')).toBe('<button disabled>x</button>');
  expect(jsxOf('<input readonly="" required="" value="">')).toBe(
    '<input readOnly required value="" />',
  );
  expect(jsxOf('<img alt="" src="a.png">')).toBe('<img alt="" src="a.png" />');
  expect(jsxOf('<video autoplay="" muted=""></video>')).toBe('<video autoPlay muted></video>');
  expect(jsxOf('<input autofocus="">')).toBe('<input autoFocus />');
});

test('an SVG attribute takes its React name, and viewBox stays', () => {
  expect(jsxOf('<svg viewBox="0 0 16 16" stroke-width="2"><path d="M0 0"/></svg>')).toBe(
    '<svg viewBox="0 0 16 16" strokeWidth="2"><path d="M0 0" /></svg>',
  );
});

test('each void element closes itself', () => {
  const names = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta'];
  for (const name of [...names, 'source', 'track', 'wbr'])
    expect(jsxOf(`<${name}>`)).toBe(`<${name} />`);
  expect(jsxOf('<br/>')).toBe('<br />');
});

test('braces in text stay text, an entity stays, and an HTML comment goes', () => {
  expect(jsxOf('<p>{a} &amp; b<!-- note --></p>')).toBe("<p>{'{'}a{'}'} &amp; b</p>");
});

test('a component name stays, also when it is the name of a void element', () => {
  expect(jsxOf('<Card />')).toBe('<Card />');
  expect(jsxOf('<Link href="#">Go</Link>')).toBe('<Link href="#">Go</Link>');
});

test('a component file returns a short body on 1 line, and a long body in brackets', () => {
  const lines = ["import Card from './Card';"];
  expect(componentText('CardExample', lines, '<Card />')).toBe(
    "import Card from './Card';\n\nexport default function CardExample() {\n  return <Card />;\n}\n",
  );
  expect(componentText('CardExample', lines, '<Card>\n  x\n</Card>')).toContain(
    '  return (\n    <Card>\n      x\n    </Card>\n  );\n',
  );
});

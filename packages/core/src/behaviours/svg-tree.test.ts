import { describe, expect, it } from 'vitest';
import { MAX_LEVELS, drawingOf, drawingProblems, type DrawingElement } from './svg-tree.ts';

const colours = { '#111111': 'text', '#ffffff': 'ground', '#00aa00': 'pass' } as const;
const wrap = (inner: string, attributes = '') =>
  `<svg viewBox="0 0 10 10"${attributes}><title>The steps</title>${inner}</svg>`;
const problems = (svg: string) => drawingProblems(svg, colours);
const draw = (svg: string) => drawingOf(svg, colours, 'one');
const elements = (node: DrawingElement): DrawingElement[] => [
  node,
  ...node.children.flatMap((child) => (typeof child === 'string' ? [] : elements(child))),
];
const find = (root: DrawingElement, tag: string): DrawingElement => {
  const found = elements(root).find((node) => node.tag === tag);
  if (found === undefined) throw new Error(`no ${tag}`);
  return found;
};

describe('DG-1 a drawing becomes a tree of plain data', () => {
  it('keeps the elements, the attributes and the words in their order', () => {
    const root = draw(wrap('<g><text x="1" y="2">A &amp; B &#8594; <tspan>C</tspan></text></g>'));
    expect(root.tag).toBe('svg');
    expect(root.attributes['viewBox']).toBe('0 0 10 10');
    const text = find(root, 'text');
    expect(text.attributes).toEqual({ x: '1', y: '2' });
    expect(text.children[0]).toBe('A & B → ');
    expect(find(text, 'tspan').children).toEqual(['C']);
  });

  it('drops the line ends between the elements, and keeps each space between the words', () => {
    const root = draw(wrap('\n<g>\n<text>A<tspan>B</tspan> <tspan>C</tspan></text>\n</g>\n'));
    expect(root.children.filter((child) => typeof child === 'string')).toEqual([]);
    expect(find(root, 'text').children[2]).toBe(' ');
  });

  it('reads the file form: the XML line, comments, both quotes and white space at the end', () => {
    const svg = `<?xml version="1.0"?>\n<!-- made by a tool -->\n${wrap("<rect width='4' height='4'/>")}\n`;
    expect(problems(svg)).toEqual([]);
    expect(find(draw(svg), 'rect').attributes).toEqual({ width: '4', height: '4' });
  });

  it('is an image with a name for a screen reader', () => {
    expect(draw(wrap('')).attributes['role']).toBe('img');
    expect(draw(wrap('')).attributes['aria-label']).toBe('The steps');
    const named = draw(wrap('', ' aria-label="Its own name"'));
    expect(named.attributes['aria-label']).toBe('Its own name');
  });

  it('leaves out xmlns, which an inline drawing does not need', () => {
    expect(draw(wrap('', ' xmlns="svg"')).attributes).not.toHaveProperty('xmlns');
  });
});

describe('DG-2 each colour becomes a role', () => {
  it('puts the role of a fill and a stroke in place of the colour, in any case of the letters', () => {
    const root = draw(wrap('<rect fill="#FFFFFF" stroke="#00AA00"/>'));
    expect(find(root, 'rect').attributes).toEqual({ 'data-fill': 'ground', 'data-stroke': 'pass' });
  });

  it('gives the drawing the text colour when its root has no fill, so no part is black by default', () => {
    expect(draw(wrap('')).attributes['data-fill']).toBe('text');
    expect(draw(wrap('', ' fill="none"')).attributes).not.toHaveProperty('data-fill');
    expect(draw(wrap('', ' fill="none"')).attributes['fill']).toBe('none');
  });

  it('names a colour with no role one time, so the build can stop', () => {
    const svg = wrap('<rect fill="#abcdef"/><rect stroke="#ABCDEF"/><rect fill="red"/>');
    expect(problems(svg)).toEqual([
      'svg: the colour #abcdef has no role in colours',
      'svg: the colour red has no role in colours',
    ]);
  });

  it('does not take a name of Object.prototype as a role', () => {
    expect(problems(wrap('<rect fill="constructor"/>'))).toHaveLength(1);
  });
});

describe('DG-3 2 drawings on a page do not share an id', () => {
  it('gives each id a number after the key of the page, and changes each use of it', () => {
    const root = draw(
      wrap(
        '<g id="words of the author"/><defs><marker id="a"><path d="M0 0" fill="#111111"/></marker></defs><path d="M0 0" marker-end="url(#a)"/>',
      ),
    );
    expect(find(root, 'marker').attributes['id']).toBe('one-1');
    const paths = elements(root).filter((node) => node.tag === 'path');
    expect(paths[1]?.attributes['marker-end']).toBe('url(#one-1)');
  });

  it('refuses an id that 2 parts have', () => {
    expect(problems(wrap('<g id="a"/><g id="a"/>'))).toEqual([
      'svg: the drawing has the id a more than 1 time',
    ]);
  });

  it('refuses a use of an id that the drawing does not have', () => {
    expect(problems(wrap('<path d="M0 0" marker-end="url(#b)"/>'))).toEqual([
      'svg: marker-end points to the id b, which the drawing does not have',
    ]);
  });
});

describe('DG-4 a drawing is safe on a page with a strict security policy', () => {
  it.each([
    ['a script', '<script>1</script>', 'svg: the element script is not permitted'],
    ['foreign HTML', '<foreignObject/>', 'svg: the element foreignObject is not permitted'],
    ['a picture of another file', '<image/>', 'svg: the element image is not permitted'],
    ['a link', '<a/>', 'svg: the element a is not permitted'],
    ['a style element', '<style/>', 'svg: the element style is not permitted'],
    ['an event handler', '<rect onclick="x()"/>', 'svg: the attribute onclick is not permitted'],
    ['a style attribute', '<rect style="fill:red"/>', 'svg: the attribute style is not permitted'],
    ['an address', '<rect href="other"/>', 'svg: the attribute href is not permitted'],
    [
      'a marker of another file',
      '<path marker-end="url(other#c)"/>',
      'svg: marker-end must be none or url(#id)',
    ],
  ])('refuses %s', (_, inner, problem) => {
    expect(problems(wrap(inner))).toContain(problem);
  });
});

describe('DG-5 a text that is not a drawing stops with a reason', () => {
  it.each([
    ['no svg element', '<g/>', 'svg: the first element must be svg'],
    ['no element', 'words', 'svg: the text is not a correct SVG at character 0'],
    ['an empty text', ' ', 'svg: the first element must be svg'],
    ['a wrong end', '<svg><g></svg>', 'svg: the element g is not closed'],
    ['an open element', '<svg><g></g>', 'svg: the element svg is not closed'],
    ['a second root', `${wrap('')}<svg/>`, 'svg: the text has more than 1 element at its top'],
    [
      'a document type',
      '<!DOCTYPE svg><svg/>',
      'svg: the text is not a correct SVG at character 0',
    ],
    ['no quotes', '<svg a=1/>', 'svg: the text is not a correct SVG at character 0'],
    [
      'an attribute 2 times',
      '<svg x="1" x="2"/>',
      'svg: the element svg has the attribute x 2 times',
    ],
    ['an unknown entity', wrap('<text>&nbsp;</text>'), 'svg: the entity &nbsp; is not known'],
    ['no name', '<svg viewBox="0 0 1 1"/>', 'svg: the drawing needs a title or an aria-label'],
    [
      'no viewBox',
      '<svg><title>A</title></svg>',
      'svg: the drawing needs a viewBox with 4 numbers, so it can take the width of the page',
    ],
  ])('refuses %s', (_, svg, problem) => {
    expect(problems(svg)).toContain(problem);
  });

  it('refuses a drawing that is too deep, so a hostile text cannot fill the stack', () => {
    const deep = '<g>'.repeat(5000) + '</g>'.repeat(5000);
    expect(problems(wrap(deep))).toEqual(['svg: the drawing has more than 60 levels']);
  });

  it('throws the first problem when a caller did not check', () => {
    expect(() => draw('<g/>')).toThrow('svg: the first element must be svg');
  });
});

describe('DG-1 to DG-5 the edges of the SVG reader', () => {
  it.each(["url('#a.b')", 'url("#a.b")', 'url( #a.b )', 'url(#a.b)'])(
    'reads the reference %s',
    (use) => {
      const quote = use.includes('"') ? "'" : '"';
      const svg = wrap(`<marker id="a.b"/><path d="M0 0" marker-end=${quote}${use}${quote}/>`);
      expect(problems(svg)).toEqual([]);
      expect(find(draw(svg), 'path').attributes['marker-end']).toBe('url(#one-0)');
    },
  );

  it('takes the name from the words in a title, also when the label is empty', () => {
    const svg = '<svg viewBox="0 0 1 1" aria-label=""><title>A <tspan>b</tspan></title></svg>';
    expect(draw(svg).attributes['aria-label']).toBe('A b');
  });

  it.each(['', 'none', '0 0 10', '0 0 0 10', '0 0 10 -1', '0 0 10 a'])(
    'refuses the viewBox "%s"',
    (box) => {
      expect(problems(`<svg viewBox="${box}"><title>A</title></svg>`)).toEqual([
        'svg: the drawing needs a viewBox with 4 numbers, so it can take the width of the page',
      ]);
    },
  );

  it('leaves out the font of the author, because the words use the font of the system', () => {
    const text = find(draw(wrap('<text font-family="Georgia" font-size="4">A</text>')), 'text');
    expect(text.attributes).toEqual({ 'font-size': '4' });
  });

  it('refuses an attribute with a name of Object.prototype', () => {
    expect(problems(wrap('<g __proto__="x"/>'))).toEqual([
      'svg: the attribute __proto__ is not permitted',
    ]);
  });

  it('permits the last level and refuses the next', () => {
    const deep = (levels: number) => wrap('<g>'.repeat(levels - 1) + '</g>'.repeat(levels - 1));
    expect(problems(deep(MAX_LEVELS))).toEqual([]);
    expect(problems(deep(MAX_LEVELS + 1))).toEqual([
      `svg: the drawing has more than ${MAX_LEVELS} levels`,
    ]);
  });
});

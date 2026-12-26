import { describe, expect, it } from 'vitest';
import { plainHtml } from './plain-html.ts';

describe('the HTML of React in the form of Astro', () => {
  it.each([
    [
      'moves name and value to after type',
      '<input data-part="control" type="range" min="1" aria-describedby="help" name="agents" value="4"/>',
      '<input data-part="control" type="range" name="agents" value="4" min="1" aria-describedby="help">',
    ],
    [
      'moves a value with a dollar sign and quotes as it is',
      '<input type="text" id="a" name="$&amp;" value="$1 &quot;b&quot;"/>',
      '<input type="text" name="$&amp;" value="$1 &quot;b&quot;" id="a">',
    ],
    [
      'keeps an input with no name and no value',
      '<input type="file" accept=".csv" id="a"/>',
      '<input type="file" accept=".csv" id="a">',
    ],
    [
      'keeps an empty value',
      '<input type="text" id="a" value=""/>',
      '<input type="text" value="" id="a">',
    ],
    [
      'keeps data-value and data-name in their place',
      '<input type="text" id="a" data-value="1" data-name="b" name="town"/>',
      '<input type="text" name="town" id="a" data-value="1" data-name="b">',
    ],
    [
      'keeps an input that is in the order of Astro',
      '<input data-part="control" type="checkbox" name="town" value="yes" checked>',
      '<input data-part="control" type="checkbox" name="town" value="yes" checked>',
    ],
    [
      'keeps an input with no type',
      '<input id="a" name="town" value="b">',
      '<input id="a" name="town" value="b">',
    ],
    [
      'keeps the order of another element',
      '<button type="button" id="a" name="town" value="b">Go</button>',
      '<button type="button" id="a" name="town" value="b">Go</button>',
    ],
    [
      'writes popovertarget in lower case',
      '<button type="button" popoverTarget="panel">Open</button>',
      '<button type="button" popovertarget="panel">Open</button>',
    ],
  ])('%s', (_, react, astro) => {
    expect(plainHtml(react)).toBe(astro);
  });
});

export const WORDS: readonly (readonly [RegExp, string])[] = [
  [
    /a script that asks the server for the Pager of the new page, and gives its `nav` to `pageChoice\.showPage\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'the new `page` and `range` from `$state`, on the same Pager.',
  ],
  [/^- `default`:/gm, '- `children`:'],
  [
    /^- `\{value\}`: the content of 1 card\. The name of the slot is the `value` of the item\./gm,
    '- `card`: the content of 1 card. The snippet gets the item.',
  ],
  [/\bdefault slot\b/g, 'snippet `children`'],
  [/\b(left|right) slot\b/g, 'snippet `$1`'],
  [/`set:html`/g, '`{@html}`'],
  [/\beach side slot\b/g, 'each side column'],
  [
    /\bgive the part in a slot with the name `orders`/g,
    'give the part when the snippet gets the name `orders`',
  ],
  [/\bslot(s?)\b(?!: \w+ -->)/g, 'snippet$1'],
  [/\bThe build stops\b/g, 'The component throws an error'],
  [/\bfails the build\b/g, 'makes the component throw an error'],
  [/, or a `tree` in Astro\b/g, ', or a `tree`'],
  [/\bfills at build time\b/g, 'fills'],
  [/\bThe build makes the table\b/g, 'The server makes the table'],
  [/^The page `[^`]+` is this pattern.*\n*/gm, ''],
  [
    /call `formMessages\.setMessage\(control, text\)` of `@odere-pro\/ui-components-kit-core`\. A call with no text takes the message away\./g,
    'give the text to the prop `message` from `$state`. The value `undefined` takes the message away.',
  ],
  [
    /set `filledLabel`, which can be empty, and call `filledLine\.setFilled\([^`]*\)` of `@odere-pro\/ui-components-kit-core` after the new value\./g,
    'set `filledLabel` together with the new value. With `bind:filledLabel`, the text gets empty when the user changes the value.',
  ],
  [
    /a script that calls `errorLinks\.showErrors\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'give new values to the props `label` and `errors` from `$state`.',
  ],
  [
    /call `buttonSending\.setSending\(button, true\)` of `@odere-pro\/ui-components-kit-core`, and then `false`\. In the event `submit`, `event\.submitter` is the Button\./g,
    'set the prop `sending` to `true` from your state, and to `false` when the answer comes.',
  ],
  [
    /call `stateChange\.setAgentState\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\. `places` can be a list of \w+ and \w+ together\./g,
    'give the new values to the props from `$state`. A TaskCard and an AgentState can read the same value.',
  ],
  [
    /A script that calls `toastMessages\.showToast\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'The prop `message` from `$state`. Set it to show the Toast. Set it to `undefined` in the listeners for `action` and `dismiss`.',
  ],
  [
    /A script that calls `compose\.setWorking\([^`]*\)` of `@odere-pro\/ui-components-kit-core` when the agent starts\./g,
    'The prop `working` from `$state`: a text when the agent starts, and `undefined` when it stops.',
  ],
  [
    /your script changes `aria-pressed` on each click/g,
    'change the value of `pressed` on each click',
  ],
  [/, and call `compose\.setWorking`/g, ', and set its prop `working`'],
  [
    /Call `aura\.setWorking\([^`]*\)` when the agent starts, and `aura\.setWorking\([^`]*\)` when/g,
    'Set the prop `working` to `true` when the agent starts, and to `false` when',
  ],
  [
    /calls `compose\.setWorking\(composer, text\)` of `@odere-pro\/ui-components-kit-core`/g,
    'sets the prop `working` of the Composer to a text',
  ],
  [/calls `compose\.setWorking\(composer, undefined\)`/g, 'sets the prop `working` to `undefined`'],
  [
    /A new render for each new step\. The log has no script that adds a step\./g,
    'The list `steps` from `$state`. Add each new step to it.',
  ],
  [/that sets `aria-expanded` of the line/g, 'that sets the prop `open` of the line'],
  [/does not set `aria-expanded`/g, 'does not set `open`'],
  [
    /A task that changes in the browser with no script of the page\. The bar keeps the value of the build\./g,
    'A task that changes, and a `value` that is not in `$state`. The bar keeps the first value.',
  ],
  [
    /A script that changes only `value` of the `progress` element\. Change `aria-valuetext` and the visible text too\./g,
    'A change of `value` with the same `text`. The reader sees and hears the old text.',
  ],
];

export const svelteWords = (text: string): string =>
  WORDS.reduce((words, [from, to]) => words.replace(from, to), text);

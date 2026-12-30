export const SCRIPT_WORDS: readonly (readonly [RegExp, string])[] = [
  [
    /a script that asks the server for the Pager of the new page, and gives its `nav` to `pageChoice\.showPage\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'the new `page` and `range` from your state, on the same Pager.',
  ],
  [
    /call `formMessages\.setMessage\(control, text\)` of `@odere-pro\/ui-components-kit-core`\. A call with no text takes the message away\./g,
    'give the text to the prop `message` from your state. The value `undefined` takes the message away.',
  ],
  [
    /set `filledLabel`, which can be empty, and call `filledLine\.setFilled\([^`]*\)` of `@odere-pro\/ui-components-kit-core` after the new value\./g,
    'set `filledLabel` together with the new value, and set it to an empty text in `onChange`.',
  ],
  [
    /a script that calls `errorLinks\.showErrors\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'give new values to the props `label` and `errors` from your state.',
  ],
  [
    /call `buttonSending\.setSending\(button, true\)` of `@odere-pro\/ui-components-kit-core`, and then `false`\. In the event `submit`, `event\.submitter` is the Button\./g,
    'set the prop `sending` to `true` from your state, and to `false` when the answer comes.',
  ],
  [
    /call `stateChange\.setAgentState\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\. `places` can be a list of \w+ and \w+ together\./g,
    'give the new values to the props from your state. A TaskCard and an AgentState can read the same value.',
  ],
  [
    /A script that calls `toastMessages\.showToast\([^`]*\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'The prop `message` from your state. Set it to show the Toast. Set it to `undefined` in `onAction` and `onDismiss`.',
  ],
  [
    /A script that adds the Toast to the page with its message\. A screen reader can miss it, so render the empty Toast first\./g,
    'A Toast that your app draws only when there is a message. A screen reader can miss it, so always draw the Toast, first with no `message`.',
  ],
  [
    /A script that calls `compose\.setWorking\([^`]*\)` of `@odere-pro\/ui-components-kit-core` when the agent starts\./g,
    'The prop `working` from your state: a text when the agent starts, and `undefined` when it stops.',
  ],
  [/A script cannot add the button later\./g, 'The user then cannot stop it.'],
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
    /as text, with `textContent`\. The text is not safe HTML\./g,
    'as a value in the JSX, such as `{text}`. The text is not safe HTML, so never use `dangerouslySetInnerHTML`.',
  ],
  [
    /your script changes `aria-pressed` on each click/g,
    'change the value of `pressed` in `onClick`',
  ],
  [
    /a script that puts `option` elements in the `datalist` of the part\./g,
    'give the new list to the prop `options` from your state.',
  ],
  [
    /Then call `searchWindow\.showResults\(root, groups, text\)` of `@odere-pro\/ui-components-kit-core`\. An answer to an older text changes nothing\. If the server does not answer, call `searchWindow\.showMessage\(root, message\)`\./g,
    'Then give a new array to the prop `groups` from your state. Keep the same array until the answer comes, and drop an answer to an older text. If the server does not answer, call `searchWindow.showMessage(root, message)` of `@odere-pro/ui-components-kit-core`, with the element of the `ref` as `root`.',
  ],
  [
    / Or give the total as the fourth argument of `searchWindow\.showResults\([^`]*\)`\./g,
    ' Give both from your state, together with `groups`.',
  ],
  [
    /A script can call `dialogOpening\.openDialog\(element\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'Your code can also call `dialogOpening.openDialog(element)` of `@odere-pro/ui-components-kit-core`, with the element of the `ref`.',
  ],
  [
    /a script that reads the values and then calls `popoverPanel\.closePopover\(root\)` of `@odere-pro\/ui-components-kit-core`\./g,
    'an `onClick` of a Button that reads the values and then calls `popoverPanel.closePopover(root)` of `@odere-pro/ui-components-kit-core`, with the element of the `ref` as `root`.',
  ],
  [
    /`event\.preventDefault\(\)`, then `reviewFlow\.closeReviewPanel\(element\)` of `@odere-pro\/ui-components-kit-core`\./g,
    '`event.preventDefault()` in `onCommit`, then set the prop `closed` to `true` when the server has the commit.',
  ],
  [
    /- An inline script in the `head` with the text `mode\.prePaint` of `@odere-pro\/ui-components-kit-core`\. It sets the saved mode before the page shows\./g,
    '- On a page that the server renders: `<script dangerouslySetInnerHTML={{ __html: mode.prePaint }} />` in the `head`, and `suppressHydrationWarning` on the `html` element. `mode` comes from `@odere-pro/ui-components-kit-core`. The script sets the saved mode before the page shows.\n- In an app with no server render, the ModeSwitch sets the saved mode when React draws it.',
  ],
  [
    /- With `sideControls`, the script `sideColumns\.prePaint` of `@odere-pro\/ui-components-kit-core` in the `head`\. It sets the saved widths before the first paint\./g,
    '- With `sideControls`, on a page that the server renders: `<script dangerouslySetInnerHTML={{ __html: sideColumns.prePaint }} />` in the `head`, and `suppressHydrationWarning` on the `html` element. `sideColumns` comes from `@odere-pro/ui-components-kit-core`. The script sets the saved widths before the first paint. In an app with no server render, the Frame sets them when React draws it.',
  ],
  [
    /- `sideControls` and no `sideColumns\.prePaint` in the `head`\. The columns/g,
    '- `sideControls` and no `sideColumns.prePaint` in the `head` of a page that the server renders. The columns',
  ],
  [
    /No script in the `head`\. A page with a saved mode/g,
    'No script in the `head` of a page that the server renders. A page with a saved mode',
  ],
  [
    /- An `input` event when a script of the page sets the value\. Without it, the text next to the label stays the same\./g,
    '- To set the value from your code, change the prop `value`. A script that writes in the `input` element must send an `input` event too.',
  ],
  [
    /A `value` from `min` to `max` and on a `step`\./g,
    'A `value` or a `defaultValue`, from `min` to `max` and on a `step`.',
  ],
  [
    /A request to the server at each `input` event\. Listen to `change`: the browser sends it when the user lets go\./g,
    'A request to the server in each `onChange`. It runs at each step while the user moves the Slider. Add a listener for the native event `change` to the element of the `ref`: the browser sends it when the user lets go.',
  ],
  [
    /A new render for each new step\. The log has no script that adds a step\./g,
    'The list `steps` from your state. Give a new list for each new step.',
  ],
  [/that sets `aria-expanded` of the line/g, 'that sets the prop `open` of the line'],
  [/does not set `aria-expanded`/g, 'does not set `open`'],
  [
    /A task that changes in the browser with no script of the page\. The bar keeps the value of the build\./g,
    'A task that changes, and a `value` that is not in your state. The bar keeps the first value.',
  ],
  [
    /A script that changes only `value` of the `progress` element\. Change `aria-valuetext` and the visible text too\./g,
    'A change of `value` with the same `text`. The reader sees and hears the old text.',
  ],
  [/when a script (shows|adds) it later/gi, 'when your app $1 it later'],
  [
    /Don't build the table in a script\. The text and the data must show with no JavaScript\./g,
    "Don't build the table in an effect. The text and the data must be in the HTML of the server.",
  ],
];

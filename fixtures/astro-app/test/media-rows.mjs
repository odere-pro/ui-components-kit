const band = '.ui-agent-state[data-state="working"] > span:last-child';
const title = '.ui-progress-log summary[data-state="working"] > [data-part="title"]';
const cards = '.ui-card, .ui-change-preview, .ui-review-panel, .ui-task-card';
const page = '.ui-app-nav a[aria-current="page"]';
const railCount = (item) =>
  `[data-ui-left-rail] .ui-app-nav a${item}:has(> [data-part="count"])::after`;
const pressed = ':not(.ui-mode-switch) > .ui-button[aria-pressed="true"]';
const darkMode = '.ui-mode-switch > .ui-button[aria-pressed="true"]';
const openLine = '.ui-work-summary[aria-expanded="true"]';
const current = '.ui-review-panel > ul > li > .ui-button[aria-current="true"]';
const currentLink =
  '.ui-link[aria-current="page"], .ui-link[aria-current="location"]:not(.ui-part-nav *)';
const currentPart = '.ui-part-nav .ui-link[aria-current="location"]';
const grip = '.ui-frame > [role="separator"]';
const swatch = '[data-ui-swatch]';
const bar = '.ui-progress-bar > progress';
const message = '.ui-chat-bubble > [data-part="bubble"]';
const newMessage = '.ui-chat-bubble[data-new] > [data-part="bubble"]';
const checkBox = '.ui-checkbox > input';
const radio = '.ui-option > input';
const fileButton = '.ui-file-field [data-part="control"]::file-selector-button';
const auraEdge = '.ui-agent-aura[data-working] > [data-part="aura"]::before';
const auraLight = '.ui-agent-aura[data-working] > [data-part="aura"]::after';
const writing = '.ui-composer > [data-part="working-text"] > span';
const dottedBar = '.ui-progress-bar[data-variant="dotted"] > progress:not(:indeterminate)';
const openBar = `${bar}:indeterminate`;
const dropArea = '.ui-file-field > [data-part="box"]:has(> [data-part="drop"]:not([hidden]))';
const sort = '.ui-table [data-ui-sort]';

const openSelect = '.ui-multi-select button[data-part="control"][aria-expanded="true"]';
const barOf = (rows, rect) => `.ui-bar-list [data-part="row"]${rows} [data-part="bar"] > ${rect}`;
const tabItem = '.ui-tabs [data-part="item"]';
const isCurrent = ':has(> :is([aria-selected="true"], [aria-current="page"]))';
const dataRow = '.ui-table tbody > tr:not([data-part="detail-row"])';

const openTrigger = '.ui-disclosure[open] > [data-part="trigger"]';
const pageNumber = '.ui-pager [data-part="number"]';
const openItem = '.ui-status-bar [data-part="item"] > button[aria-expanded="true"]';
const entry = '.ui-tag-field [data-part="entry"] > .ui-button';

const command = 'button.ui-inline-command > [data-part="command"]';

const hidden = [
  '.ui-page-foot > [data-part="top"]',
  '.ui-part-end',
  '.ui-pager > [data-part="pages"]',
  '.ui-pager > [data-part="size"]',
  '.ui-status-bar',
  '.ui-tag-field:has([data-part="entry"]) > [data-part="box"]',
  '.ui-tag-field [data-part="add"]',
  `${entry} > svg`,
  '.ui-link[data-part="heading-link"]',
  '.ui-breadcrumbs [data-part="back"]',
  '.ui-card-grid [data-part="tools"]',
  '.ui-figure > [data-part="open"]',
  '.ui-table [data-ui-chevron]',
  '.ui-table [data-part="detail-row"] > td > [data-value="dismiss"]',
  `${tabItem}:not(${isCurrent})`,
  `${tabItem} [data-part="count"]`,
  `${tabItem} > [data-part="close"]`,
  '.ui-card > [data-part="actions"]',
  '.ui-change-preview > [data-ui-actions]:not([hidden])',
  '.ui-composer',
  '.ui-copy-button > button',
  '.ui-empty-state > .ui-button',
  '.ui-error-note > [data-part="body"] > .ui-button',
  '.ui-field > [data-part="box"] > [data-part="show"]',
  '.ui-file-field > [data-part="box"] > [data-part="drop"]',
  '.ui-progress-bar > .ui-button',
  '.ui-dialog:modal',
  '.ui-frame > a',
  '.ui-frame > [data-slot="top"]',
  '.ui-frame > aside',
  '.ui-frame > [data-part$="-toggle"]:not([hidden])',
  '.ui-frame > [data-part$="-handle"]:not([hidden])',
  '.ui-inline-diff [data-ui-actions]:not([hidden])',
  '.ui-menu',
  '.ui-mode-switch',
  '.ui-page-title > [data-part="mesh"]',
  '.ui-part-menu',
  '.ui-popover',
  '.ui-multi-select [data-part="panel"]:popover-open',
  '.ui-autocomplete [data-part="panel"]',
  '.ui-review-panel > [data-ui-actions]:not([hidden])',
  '.ui-search-dialog',
  '.ui-task-card > .ui-button',
  '.ui-toast[data-open]',
  '.ui-tooltip > [role="tooltip"]',
  '.ui-work-summary > svg',
];

export const rows = {
  print: [
    [command, 'text-decoration-line', 'none'],
    [entry, 'padding-left', '0px'],
    [entry, 'border-top-width', '0px'],
    [entry, 'min-height', '0px'],
    ['.ui-app-nav', 'display', 'none'],
    ...hidden.map((selector) => [selector, 'display', 'none']),
    [cards, 'border-top-width', '1px'],
    [cards, 'border-top-style', 'solid'],
    [cards, 'padding-left', '20px'],
    [message, 'border-top-width', '1px'],
    [message, 'border-top-style', 'solid'],
    [message, 'padding-left', '12px'],
    [message, 'padding-top', '4px'],
    [newMessage, 'animation-name', 'none', 'bare'],
    [dropArea, 'border-top-width', '0px'],
    [dropArea, 'padding-left', '0px'],
    ['.ui-frame', 'display', 'block'],
    ['.ui-frame', 'min-height', '0px'],
    ['.ui-frame > main', 'padding-left', '0px'],
    ['.ui-page-title', 'padding-left', '0px'],
    ['.ui-part > header > :is(h1, h2)', 'break-after', 'avoid'],
    ['.ui-callout > p:first-child', 'break-after', 'avoid'],
    ['.ui-markdown :is(h1, h2, h3, h4, h5, h6)', 'break-after', 'avoid'],
    ['.ui-breadcrumbs .ui-link', 'color', 'rgb(13, 13, 13)'],
    ['.ui-card-grid > [data-part="grid"]', 'grid-template-columns', '900px'],
    ['.ui-card-grid [data-part="cell"]', 'break-inside', 'avoid'],
    ['.ui-figure [data-part="scroll-box"] > *', 'min-width', '0px'],
    ['.ui-table', 'overflow-x', 'visible'],
    ['.ui-table > table > thead th', 'position', 'static'],
    ['.ui-table tfoot', 'display', 'table-row-group'],
    ['.ui-tabs', 'border-bottom-width', '0px'],
    ['.ui-tabs > [data-part="row"]', 'overflow-x', 'visible'],
    ['.ui-tabs > [data-part="row"]', 'mask-image', 'none'],
    [`${tabItem}${isCurrent}::after`, 'content', 'none'],
    ['.ui-tabs [data-part="tab"] > span:not([data-part])', 'white-space', 'normal'],
    [auraEdge, 'display', 'none'],
    [auraLight, 'display', 'none'],
    [band, 'background-image', 'none'],
    [band, 'color', 'rgb(13, 13, 13)'],
    [band, 'animation-name', 'none', 'bare'],
    [title, 'background-image', 'none'],
    [title, 'color', 'rgb(13, 13, 13)'],
    [title, 'animation-name', 'none', 'bare'],
    ['.ui-progress-log summary > [data-part="title"]', 'white-space', 'normal'],
    ['.ui-progress-log summary > [data-part="command"]', 'white-space', 'normal'],
    [':root', 'scroll-behavior', 'auto'],
    [':root', 'scrollbar-gutter', 'auto'],
    [':root', 'background-color', 'rgb(255, 255, 255)'],
    ['[data-probe]', 'transition-property', 'none'],
    ['[data-probe]', 'animation-name', 'none'],
  ],
  'forced-colors': [
    ['.ui-frame > :is([data-slot="top"], [data-slot="left"])', 'backdrop-filter', 'none'],
    ['.ui-search-dialog [data-part="mark"][data-tone]', 'background-color', 'CanvasText'],
    [openTrigger, 'background-color', 'Highlight'],
    [openTrigger, 'color', 'HighlightText'],
    [`${pageNumber}:not([aria-current])`, 'border-top-color', 'Canvas'],
    [`${pageNumber}[aria-current="page"]:not([aria-disabled])`, 'border-top-color', 'Highlight'],
    [
      '.ui-status-bar [data-part="item"] > :not([aria-expanded="true"]) > [data-part="mark"]',
      'background-color',
      'CanvasText',
    ],
    [openItem, 'background-color', 'Highlight'],
    [openItem, 'color', 'HighlightText'],
    [`${openItem} > [data-part="mark"]`, 'background-color', 'HighlightText'],
    [page, 'background-color', 'Highlight'],
    [page, 'color', 'HighlightText'],
    [page, 'outline-color', 'HighlightText'],
    [railCount(':not([aria-current])'), 'background-color', 'CanvasText'],
    [railCount('[aria-current]'), 'background-color', 'HighlightText'],
    ['.ui-agent-state > span[aria-hidden="true"]', 'background-color', 'CanvasText'],
    [swatch, 'border-top-color', 'CanvasText'],
    [band, 'background-image', 'none'],
    [`${band}:not(summary *)`, 'color', 'CanvasText'],
    [`[data-sample]${band}`, '-webkit-text-fill-color', 'CanvasText'],
    [currentLink, 'border-image-source', 'linear-gradient(LinkText 0px, LinkText 0px)', 'focus'],
    [currentPart, 'text-decoration-line', 'underline'],
    ['.ui-frame > [data-slot="top"]', 'border-bottom-width', '1px'],
    ['.ui-frame > [data-slot="top"]', 'border-bottom-style', 'solid'],
    [`${grip}::before`, 'background-color', 'ButtonText'],
    ['.ui-badge > span[aria-hidden="true"]', 'background-color', 'CanvasText'],
    ['.ui-bar-chart [data-part="bar"]:not([data-marked])', 'fill', 'CanvasText'],
    ['.ui-bar-chart [data-part="bar"][data-marked]', 'fill', 'Highlight'],
    ['.ui-bar-chart [data-part="plot"]', 'border-bottom-color', 'CanvasText'],
    ['.ui-bar-chart [data-part="target"]', 'stroke', 'CanvasText'],
    ['.ui-bullet-chart [data-part="bar"]:not([data-marked])', 'fill', 'CanvasText'],
    ['.ui-bullet-chart [data-part="bar"][data-marked]', 'fill', 'Highlight'],
    ['.ui-bullet-chart [data-part="axis"]', 'stroke', 'CanvasText'],
    ['.ui-bullet-chart [data-part="target"]', 'stroke', 'CanvasText'],
    [barOf(':not([data-marked])', 'rect:last-child'), 'fill', 'CanvasText'],
    [barOf('[data-marked]', 'rect:last-child'), 'fill', 'Highlight'],
    [barOf('', 'rect:not(:only-child):first-child'), 'fill', 'Canvas'],
    ['.ui-bar-list [data-part="bar"]:has(rect + rect)', 'outline-style', 'solid'],
    ['.ui-breadcrumbs .ui-link', 'text-decoration-line', 'underline'],
    ['.ui-kbd [data-part="sign"]', 'border-top-color', 'CanvasText'],
    ['.ui-menu [role="separator"]', 'background-color', 'CanvasText'],
    [openSelect, 'background-color', 'Highlight'],
    [openSelect, 'color', 'HighlightText'],
    [`${openSelect} + [data-part="chevron"]`, 'color', 'HighlightText'],
    [`${tabItem}${isCurrent}::after`, 'border-bottom-color', 'Highlight'],
    [pressed, 'background-color', 'Highlight'],
    [pressed, 'color', 'HighlightText'],
    [`${pressed} > svg`, 'color', 'HighlightText'],
    [darkMode, 'color', 'ButtonText'],
    [openLine, 'background-color', 'Highlight'],
    [openLine, 'color', 'HighlightText'],
    [openLine, 'outline-color', 'CanvasText'],
    [message, 'border-top-width', '1px'],
    [message, 'border-top-style', 'solid'],
    [message, 'padding-left', '12px'],
    [message, 'padding-top', '4px'],
    [checkBox, 'appearance', 'auto'],
    [radio, 'appearance', 'auto'],
    [fileButton, 'border-inline-end-width', '1px'],
    [`${checkBox}:checked + svg`, 'visibility', 'hidden'],
    [`${checkBox}:indeterminate + svg + svg`, 'visibility', 'hidden'],
    ['.ui-legend [data-key]:not([data-key="target"])', 'outline-style', 'solid'],
    ['.ui-line-chart [data-part="guide"]', 'stroke', 'GrayText'],
    ['.ui-line-chart [data-part="line"]', 'stroke', 'CanvasText'],
    ['.ui-line-chart [data-part="dot"]', 'fill', 'Highlight'],
    ['.ui-legend [data-key]:not([data-key="target"])', 'outline-color', 'CanvasText'],
    ['.ui-legend [data-key="target"]', 'border-top-color', 'CanvasText'],
    [bar, 'outline-style', 'solid'],
    [`${bar}:not(:indeterminate)`, 'background-color', 'Canvas'],
    [openBar, 'background-image', 'linear-gradient(90deg, CanvasText 8px, Canvas 0px)'],
    [dottedBar, 'background-image', 'none'],
    ['.ui-page-title > [data-part="mesh"]', 'display', 'none'],
    [auraEdge, 'display', 'none'],
    [auraLight, 'display', 'none'],
    [writing, 'background-image', 'none'],
    [writing, 'color', 'CanvasText'],
    [title, 'background-image', 'none'],
    [title, 'animation-name', 'none'],
    [title, 'color', 'CanvasText'],
    ['.ui-toast > [data-part="mark"]', 'background-color', 'CanvasText'],
    [current, 'background-color', 'Highlight'],
    [current, 'color', 'HighlightText'],
  ],
  'reduced-motion': [
    [command, 'transition-property', 'none', 'bare'],
    ['.ui-disclosure > [data-part="trigger"]', 'transition-property', 'none', 'bare'],
    [pageNumber, 'transition-property', 'none', 'bare'],
    ['.ui-status-bar [data-part="item"] > *', 'transition-property', 'none', 'bare'],
    [':root', 'scroll-behavior', 'auto'],
    [':root', '--ui-duration-hover', '0s'],
    ['[data-probe]', 'transition-property', 'none'],
    ['[data-probe]', 'animation-name', 'none'],
    ['.ui-app-nav a', 'transition-property', 'none', 'bare'],
    ['.ui-link', 'transition-property', 'none', 'bare'],
    ['.ui-button', 'transition-property', 'none', 'bare'],
    [dataRow, 'transition-property', 'none', 'bare'],
    [sort, 'transition-property', 'none', 'bare'],
    ['.ui-table [data-ui-choose-row]', 'transition-property', 'none', 'bare'],
    ['.ui-dialog[data-close-only] > button::before', 'transition-property', 'none', 'bare'],
    [openBar, 'animation-name', 'none', 'bare'],
    ['.ui-tabs > [data-part="row"]', 'scroll-behavior', 'auto', 'bare'],
    [tabItem, 'transition-property', 'none', 'bare'],
    [`${tabItem} > [data-part="tab"]`, 'transition-property', 'none', 'bare'],
    [grip, 'transition-property', 'none', 'bare'],
    [checkBox, 'transition-property', 'none', 'bare'],
    [radio, 'transition-property', 'none', 'bare'],
    [fileButton, 'transition-property', 'none', 'bare'],
    [newMessage, 'animation-name', 'none', 'bare'],
    [auraEdge, 'transition-property', 'none', 'bare'],
    [auraLight, 'animation-name', 'none', 'bare'],
    [writing, 'animation-name', 'none', 'bare'],
    ['.ui-progress-log summary', 'transition-property', 'none', 'bare'],
    ['.ui-work-summary', 'transition-property', 'none', 'bare'],
    ['.ui-menu [role="menuitem"]', 'transition-property', 'none', 'bare'],
    ['.ui-autocomplete [role="option"]', 'transition-property', 'none', 'bare'],
    ['.ui-menu > [role="menu"]:popover-open', 'animation-name', 'none', 'bare'],
    ['.ui-popover > [data-part="panel"]:popover-open', 'animation-name', 'none', 'bare'],
    ['.ui-multi-select [data-part="panel"]:popover-open', 'animation-name', 'none', 'bare'],
    ['.ui-autocomplete [data-part="panel"]:popover-open', 'animation-name', 'none', 'bare'],
    ['.ui-dialog:modal', 'animation-name', 'none', 'bare'],
    ['.ui-search-dialog [data-part="result"]', 'transition-property', 'none', 'bare'],
    ['.ui-toast[data-open]', 'animation-name', 'none', 'bare'],
    [band, 'animation-name', 'none', 'bare'],
    [title, 'animation-name', 'none', 'bare'],
    [title, 'background-image', 'none'],
    [title, 'color', 'rgb(13, 13, 13)'],
  ],
};

export const kept = [
  ['[data-ui-swatch] > rect[fill="#bd4d00"]', 'fill', 'rgb(189, 77, 0)'],
  ['[data-ui-swatch]', 'print-color-adjust', 'exact'],
];

export const pixels = {
  print: [['empty', [146, 146, 146]]],
  'forced-colors': [
    ['empty', [255, 255, 255]],
    ['full', [0, 0, 0]],
  ],
  'reduced-motion': [],
};

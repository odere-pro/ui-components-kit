const band = '.ui-agent-state[data-state="working"] > span:last-child';
const title = '.ui-progress-log summary[data-state="working"] > [data-part="title"]';
const cards = '.ui-change-preview, .ui-review-panel, .ui-task-card';
const pressed = '.ui-button[aria-pressed="true"]';
const current = '.ui-review-panel > ul > li > .ui-button[aria-current="true"]';
const currentLink = '.ui-link[aria-current="page"], .ui-link[aria-current="location"]';
const bar = '.ui-progress-bar > progress';
const message = '.ui-chat-bubble > [data-part="bubble"]';
const newMessage = '.ui-chat-bubble[data-new] > [data-part="bubble"]';
const checkBox = '.ui-checkbox > input';
const dottedBar = '.ui-progress-bar[data-variant="dotted"] > progress';

const hidden = [
  '.ui-change-preview > [data-ui-actions]:not([hidden])',
  '.ui-copy-button > button',
  '.ui-frame > a',
  '.ui-frame > aside',
  '.ui-inline-diff [data-ui-actions]:not([hidden])',
  '.ui-mode-switch',
  '.ui-review-panel > [data-ui-actions]:not([hidden])',
  '.ui-task-card > .ui-button',
  '.ui-work-summary > svg',
];

export const rows = {
  print: [
    ...hidden.map((selector) => [selector, 'display', 'none']),
    [cards, 'border-top-width', '1px'],
    [cards, 'border-top-style', 'solid'],
    [cards, 'padding-left', '20px'],
    [message, 'border-top-width', '1px'],
    [message, 'border-top-style', 'solid'],
    [message, 'padding-left', '12px'],
    [message, 'padding-top', '4px'],
    [newMessage, 'animation-name', 'none', 'bare'],
    ['.ui-frame', 'display', 'block'],
    ['.ui-frame', 'min-height', '0px'],
    ['.ui-frame > main', 'padding-left', '0px'],
    ['.ui-part > header > :is(h1, h2)', 'break-after', 'avoid'],
    ['.ui-callout > p:first-child', 'break-after', 'avoid'],
    ['.ui-markdown :is(h1, h2, h3, h4, h5, h6)', 'break-after', 'avoid'],
    ['.ui-table', 'overflow-x', 'visible'],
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
    ['.ui-agent-state > span[aria-hidden="true"]', 'background-color', 'CanvasText'],
    [band, 'background-image', 'none'],
    [`${band}:not(summary *)`, 'color', 'CanvasText'],
    [`[data-sample]${band}`, '-webkit-text-fill-color', 'CanvasText'],
    [currentLink, 'border-image-source', 'linear-gradient(LinkText 0px, LinkText 0px)', 'focus'],
    ['.ui-badge > span', 'background-color', 'CanvasText'],
    ['.ui-bar-chart [data-part="bar"]:not([data-marked])', 'fill', 'CanvasText'],
    ['.ui-bar-chart [data-part="bar"][data-marked]', 'fill', 'Highlight'],
    ['.ui-bar-chart [data-part="plot"]', 'border-bottom-color', 'CanvasText'],
    ['.ui-bar-chart [data-part="target"]', 'stroke', 'CanvasText'],
    ['.ui-bullet-chart [data-part="bar"]:not([data-marked])', 'fill', 'CanvasText'],
    ['.ui-bullet-chart [data-part="bar"][data-marked]', 'fill', 'Highlight'],
    ['.ui-bullet-chart [data-part="axis"]', 'stroke', 'CanvasText'],
    ['.ui-bullet-chart [data-part="target"]', 'stroke', 'CanvasText'],
    [pressed, 'background-color', 'Highlight'],
    [pressed, 'color', 'HighlightText'],
    [`${pressed} > svg`, 'color', 'HighlightText'],
    [message, 'border-top-width', '1px'],
    [message, 'border-top-style', 'solid'],
    [message, 'padding-left', '12px'],
    [message, 'padding-top', '4px'],
    [checkBox, 'appearance', 'auto'],
    [`${checkBox}:checked + svg`, 'visibility', 'hidden'],
    ['.ui-legend [data-key]:not([data-key="target"])', 'outline-style', 'solid'],
    ['.ui-legend [data-key]:not([data-key="target"])', 'outline-color', 'CanvasText'],
    ['.ui-legend [data-key="target"]', 'border-top-color', 'CanvasText'],
    [bar, 'outline-style', 'solid'],
    [bar, 'background-color', 'Canvas'],
    [dottedBar, 'background-image', 'none'],
    [title, 'background-image', 'none'],
    [title, 'animation-name', 'none'],
    [title, 'color', 'CanvasText'],
    [current, 'background-color', 'Highlight'],
    [current, 'color', 'HighlightText'],
  ],
  'reduced-motion': [
    [':root', 'scroll-behavior', 'auto'],
    [':root', '--ui-duration-hover', '0s'],
    ['[data-probe]', 'transition-property', 'none'],
    ['[data-probe]', 'animation-name', 'none'],
    ['.ui-link', 'transition-property', 'none', 'bare'],
    ['.ui-button', 'transition-property', 'none', 'bare'],
    [checkBox, 'transition-property', 'none', 'bare'],
    [newMessage, 'animation-name', 'none', 'bare'],
    ['.ui-progress-log summary', 'transition-property', 'none', 'bare'],
    ['.ui-work-summary', 'transition-property', 'none', 'bare'],
    [band, 'animation-name', 'none', 'bare'],
    [title, 'animation-name', 'none', 'bare'],
    [title, 'background-image', 'none'],
    [title, 'color', 'rgb(13, 13, 13)'],
  ],
};

export const pixels = {
  print: [['empty', [146, 146, 146]]],
  'forced-colors': [
    ['empty', [255, 255, 255]],
    ['full', [0, 0, 0]],
  ],
  'reduced-motion': [],
};

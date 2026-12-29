import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText } from './test/read.ts';

const joined = (text: string): string => text.replace(/\s+/g, ' ').trim();
const title = joined(componentText('page-title'));
const frame = joined(componentText('frame'));

test('Q-11 a tall mesh is as high as the window, and never lower than the PageTitle', () => {
  assert.match(
    title,
    /\.ui-page-title\[data-tall-mesh\] > \[data-part='mesh'\] \{ block-size: max\(100%, 100dvh\); \}/,
  );
});

test('C-6 the lead on a tall mesh has the text colour', () => {
  assert.match(
    title,
    /\.ui-page-title\[data-tall-mesh\] > \.ui-lead \{ color: var\(--ui-color-text\); \}/,
  );
});

test('S-2 a tall mesh changes only its height and the lead, so print, forced colours and a phone keep their rules', () => {
  assert.equal(title.match(/data-tall-mesh/g)?.length, 2);
});

test('Q-10 the Frame paints its content above the slot header, and takes no press for the mesh', () => {
  assert.match(
    frame,
    /\.ui-frame > main > \[data-slot='content'\] \{ position: relative; z-index: 0; /,
  );
  assert.match(title, /\[data-part='mesh'\] \{[^}]*pointer-events: none; \}/);
});

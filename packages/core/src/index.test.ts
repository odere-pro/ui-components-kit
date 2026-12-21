import { test } from 'vitest';
import assert from 'node:assert/strict';
import { classNames } from './index.ts';

test('F-3 classNames joins the parts that are set', () => {
  assert.equal(
    classNames('ui-button', false, undefined, null, 'ui-button--primary'),
    'ui-button ui-button--primary',
  );
  assert.equal(classNames(), '');
});

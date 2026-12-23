import { test } from 'node:test';
import assert from 'node:assert/strict';
import { main, touchesPlugins } from './plugins-changed.mjs';

const check = () => 7;

test('a change of a plugin, the marketplace or their tools counts', () => {
  assert.equal(touchesPlugins(['plugins/astro-kit/README.md']), true);
  assert.equal(touchesPlugins(['.claude-plugin/marketplace.json']), true);
  assert.equal(touchesPlugins(['tests/test_marketplace.py']), true);
  assert.equal(touchesPlugins(['packages/core/package.json', 'uv.lock']), true);
});

test('a change of a package or a document does not count', () => {
  assert.equal(touchesPlugins(['packages/core/package.json', 'docs/plugins/x.md']), false);
  assert.equal(touchesPlugins([]), false);
});

test('the check is skipped when no plugin changed', () => {
  assert.equal(main(['packages/core/index.ts'], check), 0);
});

test('the check runs when a plugin changed, and its exit code is kept', () => {
  assert.equal(main(['plugins/astro-kit/README.md'], check), 7);
});

test('the check runs when git does not know the base', () => {
  assert.equal(main(null, check), 7);
});

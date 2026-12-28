import test from 'node:test';
import assert from 'node:assert/strict';
import { nextPage } from './gallery.mjs';

const photos = [1, 2, 3, 4];

test('the first page links to the second', () => {
  assert.equal(nextPage(photos, 0, 2), 1);
});

test('a partial last page has no Next link', () => {
  assert.equal(nextPage(photos, 1, 3), null);
});

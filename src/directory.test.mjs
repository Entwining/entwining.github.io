import assert from 'node:assert/strict';
import test from 'node:test';
import { directory, publicTools } from './directory.mjs';
import { rank } from './search.mjs';

const repo = (name, stars, overrides) => ({
  name, visibility: 'public', fork: false, archived: false, description: null, stargazers_count: stars, ...overrides,
});

test('a root guide promotes a repository without a second list of projects', () => {
  const tools = publicTools([
    repo('zeta', 3), repo('alpha', 3), repo('new-tool', 20, { description: 'Ship v1.2 today. More details.' }),
    repo('fork', 30, { fork: true }), repo('old', 30, { archived: true }),
    repo('internal', 30, { visibility: 'internal' }), repo('.github', 30), repo('entwining.github.io', 30),
  ]);
  const { extras } = directory(tools, [{ path: 'new-tool/example', title: 'Example' }]);
  assert.deepEqual(extras.map(row => row.id), ['new-tool', 'alpha', 'zeta']);
  assert.equal(extras[0].summary, 'Ship v1.2 today.');
  assert.equal(extras[0].rest, 'More details.');
  assert.equal(extras[1].summary, '');
  const promoted = directory(tools, [{ path: 'new-tool', title: 'New Tool' }]);
  assert.equal(promoted.projects[0].name, 'New Tool');
  assert.deepEqual(promoted.extras.map(row => row.id), ['alpha', 'zeta']);
});

test('an empty or overlapping API result cannot replace the snapshot', () => {
  assert.throws(() => publicTools([]));
  assert.throws(() => publicTools([repo('same', 1), repo('same', 2)]));
});

test('names rank ahead of visible descriptions and hidden terms', () => {
  assert.equal(rank(['pi-extensions', 'add tools', 'package'], ['pi']), 0);
  assert.equal(rank(['other', 'works with pi', ''], ['pi']), 1);
  assert.equal(rank(['other', 'works with agents', 'pi'], ['agents', 'pi']), 2);
  assert.equal(rank(['other', 'works with agents', 'pi'], ['missing']), -1);
});

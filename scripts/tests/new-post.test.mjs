import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const command = path.join(root, 'scripts/new-post.mjs');

test('new-post rejects slugs that could escape the posts directory', () => {
	const result = spawnSync(process.execPath, [command,
		'--title', 'A valid test title',
		'--category', 'style',
		'--author', 'nadra-nichols',
		'--standfirst', 'A valid standfirst for the command.',
		'--hero-credit', 'Test credit',
		'--hero', path.join(root, 'src/assets/og-default.png'),
		'--slug', '../escape',
		'--body-stdin',
	], { cwd: root, input: 'Body text.\n', encoding: 'utf8' });

	assert.equal(result.status, 1);
	assert.match(result.stderr, /--slug must be a kebab-case path segment/);
});

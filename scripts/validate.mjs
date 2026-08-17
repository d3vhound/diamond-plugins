import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootURL = new URL('../', import.meta.url);
const root = fileURLToPath(rootURL);
const endpoint = 'https://app.facetra.design/mcp';
const forbidden = ['won' + 'der', 'pa' + 'per', 'dia' + 'mond'];
const placeholderPattern = new RegExp('\\[' + 'TO' + 'DO:', 'i');

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.flatMap(async (entry) => {
    if (entry.name === '.git' || entry.name === 'node_modules') return [];
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  }))).flat();
}

const paths = await files(root);
const textExtensions = new Set(['', '.json', '.md', '.mdc', '.mjs', '.svg', '.yaml', '.yml']);
for (const path of paths) {
  if (!textExtensions.has(extname(path))) continue;
  const text = await readFile(path, 'utf8');
  assert.doesNotMatch(text, placeholderPattern, `${relative(root, path)} contains a placeholder.`);
  for (const word of forbidden) {
    assert.equal(text.toLowerCase().includes(word), false, `${relative(root, path)} contains forbidden branding.`);
  }
  if (extname(path) === '.json') JSON.parse(text);
}

for (const configPath of ['plugins/facetra/.mcp.json', 'plugins/facetra/mcp.json']) {
  const config = JSON.parse(await readFile(new URL(configPath, rootURL), 'utf8'));
  assert.deepEqual(config, {
    mcpServers: {
      facetra: { type: 'http', url: endpoint },
    },
  });
}

for (const skill of ['design-to-code', 'code-to-design']) {
  const source = await readFile(new URL(`plugins/facetra/skills/${skill}/SKILL.md`, rootURL), 'utf8');
  assert.match(source, new RegExp(`^---\\nname: ${skill}\\ndescription: .+\\n---`, 's'));
  assert.match(source, /get_screenshot/);
}

const cursorManifest = JSON.parse(await readFile(new URL('plugins/facetra/.cursor-plugin/plugin.json', rootURL), 'utf8'));
assert.equal(cursorManifest.rules, './rules/');
const cursorRule = await readFile(new URL('plugins/facetra/rules/native-mcp-only.mdc', rootURL), 'utf8');
assert.match(cursorRule, /^---\ndescription: .+\nalwaysApply: true\n---/s);
assert.match(cursorRule, /Never call Facetra's `\/mcp` endpoint[\s\S]*hand-written JSON-RPC/i);
assert.match(cursorRule, /exact immutable asset or font URLs returned by `get_fill_image` or `get_font_family_info`/i);

process.stdout.write('Validated Facetra plugin repository.\n');

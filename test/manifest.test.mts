import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);

test('plugin manifests, capabilities.json, and site metadata keep matching name and semver version', () => {
  const files = [
    '.claude-plugin/plugin.json',
    '.codex-plugin/plugin.json',
    '.antigravity-plugin/plugin.json',
    'package.json',
    'site/package.json',
    'site/plugin.site.json',
  ];
  const parsed = files.map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')) as { version: string; name: string });
  const caps = JSON.parse(fs.readFileSync(path.join(ROOT, 'capabilities.json'), 'utf8')) as { version: string; plugin: string };
  assert.equal(new Set([...parsed.map((p) => p.version), caps.version]).size, 1);
  assert.equal(parsed[0]?.name, 'northstar');
  assert.equal(caps.plugin, 'northstar');
});

test('package.json maintains zero runtime or dev dependencies', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as Record<string, unknown>;
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

test('vendor.json lists only valid runtime paths including capabilities.json and excludes test/, site/, and bin/', () => {
  const vendor = JSON.parse(fs.readFileSync(path.join(ROOT, 'vendor.json'), 'utf8')) as { enabled: boolean; output: string[] };
  assert.equal(vendor.enabled, true);
  assert.ok(vendor.output.includes('capabilities.json'), 'vendor.json must include capabilities.json');
  assert.ok(!vendor.output.includes('test'));
  assert.ok(!vendor.output.includes('site'));
  assert.ok(!vendor.output.includes('bin'));
  for (const rel of vendor.output) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `vendor.json output path missing: ${rel}`);
  }
});

test('lib/core/*.mts stays 100% browser-native with zero node:* imports', () => {
  const coreDir = path.join(ROOT, 'lib', 'core');
  const files = fs.readdirSync(coreDir).filter((f) => f.endsWith('.mts'));
  assert.ok(files.length >= 8);
  for (const f of files) {
    const src = fs.readFileSync(path.join(coreDir, f), 'utf8');
    assert.doesNotMatch(src, /from\s+['"]node:/, `${f} must remain browser-native without node:* imports`);
  }
});

test('all bundled skills have valid YAML frontmatter name and description', () => {
  const skillsRoot = path.join(ROOT, 'skills');
  const dirs = fs.readdirSync(skillsRoot, { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.ok(dirs.length >= 6, 'expected at least 6 northstar skills including northstar-webhooks');
  for (const d of dirs) {
    const skillPath = path.join(skillsRoot, d.name, 'SKILL.md');
    assert.ok(fs.existsSync(skillPath), `missing SKILL.md for ${d.name}`);
    const content = fs.readFileSync(skillPath, 'utf8');
    assert.match(content, /^---\n[\s\S]*?\bname:\s+\S+[\s\S]*?\bdescription:\s+.+[\s\S]*?\n---/, `invalid frontmatter in ${d.name}`);
  }
});

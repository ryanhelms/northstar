import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildExtensionPackage } from '../scripts/package-extension.mts';

test('buildExtensionPackage emits verified tarball, extension.json v1 manifest, and checksums.txt', () => {
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'northstar-ext-test-'));
  const tmpUnpack = fs.mkdtempSync(path.join(os.tmpdir(), 'northstar-ext-unpack-'));
  try {
    const res = buildExtensionPackage({ outDir: tmpOut, version: '0.2.0' });
    assert.equal(res.ok, true);
    assert.equal(res.manifest.schema_version, 1);
    assert.equal(res.manifest.protocol_version, 1);
    assert.equal(res.manifest.name, 'northstar-bridge');
    assert.equal(res.manifest.artifact.filename, 'northstar-bridge-v0.2.0.tar.gz');
    assert.match(res.manifest.artifact.sha256, /^[a-f0-9]{64}$/);
    assert.match(res.manifest.artifact.entrypoint_sha256, /^[a-f0-9]{64}$/);

    // Verify checksums.txt matches actual file hashes
    const checksums = fs.readFileSync(res.checksumsPath, 'utf8').trim().split('\n');
    assert.equal(checksums.length, 2);
    for (const line of checksums) {
      const [expectedHash, filename] = line.split(/\s+/);
      const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(tmpOut, filename!))).digest('hex');
      assert.equal(actual, expectedHash, `checksum mismatch for ${filename}`);
    }

    // Verify clean portable tarball entries (no leading /, no .., no macOS ._* metadata, no wrapper dir)
    const tarEntries = execFileSync('tar', ['-tzf', res.archivePath], { encoding: 'utf8' })
      .trim()
      .split('\n')
      .filter(Boolean);
    assert.ok(tarEntries.includes('scripts/northstar.mts'), 'scripts/northstar.mts must be at archive root');
    assert.ok(tarEntries.includes('extension.json'), 'extension.json must be at archive root');
    for (const entry of tarEntries) {
      assert.ok(!entry.startsWith('/'), `absolute path forbidden in tarball: ${entry}`);
      assert.ok(!entry.startsWith('./'), `leading ./ forbidden in tarball: ${entry}`);
      assert.ok(!entry.includes('..'), `parent traversal forbidden in tarball: ${entry}`);
      assert.ok(!path.basename(entry).startsWith('._'), `AppleDouble metadata forbidden in tarball: ${entry}`);
    }

    // Unpack archive and verify unpacked entrypoint runs SubprocessProtocolVersion=1 initialize/shutdown!
    execFileSync('tar', ['-xzf', res.archivePath, '-C', tmpUnpack]);
    assert.ok(fs.existsSync(path.join(tmpUnpack, 'scripts', 'northstar.mts')));
    assert.ok(fs.existsSync(path.join(tmpUnpack, 'extension.json')));

    const rpcInput = [
      JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocol_version: 1, extension: 'northstar-bridge' } }),
      JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'shutdown', params: {} }),
    ].join('\n') + '\n';

    const out = execFileSync(process.execPath, [path.join(tmpUnpack, 'scripts', 'northstar.mts'), 'extension'], {
      input: rpcInput,
      encoding: 'utf8',
    });
    const replies = out.trim().split('\n').map((l) => JSON.parse(l) as { id: number; result: { protocol_version?: number; ok?: boolean } });
    assert.equal(replies.length, 2);
    assert.equal(replies[0]?.result.protocol_version, 1);
    assert.equal(replies[1]?.result.ok, true);
  } finally {
    fs.rmSync(tmpOut, { recursive: true, force: true });
    fs.rmSync(tmpUnpack, { recursive: true, force: true });
  }
});

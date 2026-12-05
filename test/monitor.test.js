import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connections, editedConnection, overrides, secretName } from '../src/connections.js';
import { setLocale } from '../src/i18n.js';
import { statusReading } from '../src/status-bar.js';

test('底栏取最新请求，缺失的指标独立显示', () => {
  setLocale('zh-CN');
  const older = { t: '2026-12-05T09:00:00Z', model: 'old', out: 200, ttft_ms: 1000, ms: 3000 };
  const latest = { t: '2026-12-05T09:01:00Z', served: 'provider/new', source: 'log', ms: 8400 };
  for (const rows of [
    [older, latest],
    [latest, older],
  ]) {
    const reading = statusReading('server', rows);
    assert.equal(reading.text, 'server · new · - token/s · 首/总 -/≈8.4s');
    assert.match(reading.tooltip, /provider\/new/);
  }
  assert.equal(statusReading('server', [older]).text, 'server · old · 100 token/s · 首/总 1/3s');
  assert.equal(statusReading('server', []).text, 'server · 今日暂无请求');
});

test('配置按 Orca 主机 ID 匹配，密钥按主机及服务地址隔离', () => {
  const host = (id) => ({
    id,
    name: '相同名称',
    endpoints: [{ kind: 'websocket', endpoint: 'ws://10.0.0.1:8080' }],
  });
  const settings = overrides(JSON.stringify([{ id: 'a', url: 'https://magpie.example/' }]));
  const [, a, b] = connections([host('a'), host('b')], settings);
  assert.equal(a.origin, 'https://magpie.example');
  assert.equal(b.origin, 'http://10.0.0.1:3425');
  assert.notEqual(secretName(a), secretName({ ...a, id: b.id }));
  const changed = editedConnection(a, { url: 'https://other.example', web: '', key: '' });
  assert.notEqual(secretName(a), secretName(changed));
  assert.equal(secretName(a), secretName(editedConnection(a, { url: a.origin, web: '', key: '' })));
});

test('dashboard links retain their query and fragment while the gateway base stays credential-free', () => {
  const current = connections([], [])[0];
  const web = 'https://magpie.example/ui/?view=usage#/model/';
  const input = { url: current.origin, web, key: '' };
  assert.equal(editedConnection(current, input).web, web);
  assert.equal(overrides(JSON.stringify([{ id: 'local', web }]))[0].web, web);
  assert.throws(() => editedConnection(current, { ...input, url: web }));
  for (const invalid of ['file:///tmp/dashboard', 'https://user:pass@example.com/']) {
    assert.throws(() => editedConnection(current, { ...input, web: invalid }));
  }
});

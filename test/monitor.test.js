import assert from 'node:assert/strict';
import { test } from 'node:test';
import { connections, editedConnection, overrides, secretName } from '../src/connections.js';
import { setLocale } from '../src/i18n.js';
import { statusMetrics, statusReading } from '../src/status-bar.js';

test('底栏取最新请求，默认全显三项指标，开关同步控制正文和 tooltip', () => {
  setLocale('zh-CN');
  const older = {
    t: '2026-12-05T09:00:00Z',
    model: 'old',
    in: 100,
    cache_read: 900,
    cache_write: 0,
    out: 200,
    ttft_ms: 1000,
    ms: 3000,
  };
  const latest = { t: '2026-12-05T09:01:00Z', served: 'provider/new', source: 'log', ms: 8400 };
  for (const rows of [
    [older, latest],
    [latest, older],
  ]) {
    const reading = statusReading('server', rows);
    assert.equal(reading.text, 'server · new · - token/s · 首/总 -/≈8.4s · 命中 -');
    assert.match(reading.tooltip, /provider\/new/);
    assert.match(reading.tooltip, /总耗时 ≈8\.4 秒/);
    assert.match(reading.tooltip, /缓存命中率 无读数/);
  }

  const defaultOlder = statusReading('server', [older]);
  assert.equal(defaultOlder.text, 'server · old · 100 token/s · 首/总 1/3s · 命中 90%');
  assert.match(defaultOlder.tooltip, /输出速度 100 token\/s/);
  assert.match(defaultOlder.tooltip, /首字耗时 1 秒/);
  assert.match(defaultOlder.tooltip, /总耗时 3 秒/);
  assert.match(defaultOlder.tooltip, /缓存命中率 90%/);

  const miss = statusReading('server', [{ ...older, cache_read: 0 }]);
  assert.equal(miss.text, 'server · old · 100 token/s · 首/总 1/3s · 命中 -');
  assert.match(miss.tooltip, /本次请求未命中缓存/);

  const noLatency = statusReading('server', [older], { speed: true, latency: false, cacheHit: true });
  assert.equal(noLatency.text, 'server · old · 100 token/s · 命中 90%');
  assert.match(noLatency.tooltip, /输出速度 100 token\/s/);
  assert.match(noLatency.tooltip, /缓存命中率 90%/);
  assert.doesNotMatch(noLatency.tooltip, /首字耗时|总耗时/);

  const latencyOnly = statusReading('server', [latest], { speed: false, latency: true, cacheHit: false });
  assert.equal(latencyOnly.text, 'server · new · 首/总 -/≈8.4s');
  assert.match(latencyOnly.tooltip, /总耗时 ≈8\.4 秒/);
  assert.doesNotMatch(latencyOnly.tooltip, /输出速度|缓存命中/);

  const allOff = statusReading('server', [older], { speed: false, latency: false, cacheHit: false });
  assert.equal(allOff.text, 'server · old');
  assert.doesNotMatch(allOff.tooltip, /输出速度|首字耗时|总耗时|缓存命中/);

  assert.equal(statusReading('server', []).text, 'server · 今日暂无请求');

  assert.deepEqual(statusMetrics(), { speed: true, latency: true, cacheHit: true });
  assert.deepEqual(
    statusMetrics({ statusShowSpeed: false, statusShowLatency: false, statusShowCacheHit: false }),
    { speed: false, latency: false, cacheHit: false },
  );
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

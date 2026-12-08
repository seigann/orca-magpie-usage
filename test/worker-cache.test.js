import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { test } from 'node:test';
import { setLocale } from '../src/i18n.js';
import { readResource } from '../src/gateway.js';
import activate, { deactivate } from '../src/worker.js';

// Send actual HTTP requests through the worker's gateway adapter; the endpoint controls
// when its first response completes, so the overlapping status and panel reads are deterministic.
test('底栏与面板合并 HTTP 请求，手动刷新更新两处，筛选用量独立缓存', { timeout: 10000 }, async (t) => {
  const firstHit = Promise.withResolvers(),
    release = Promise.withResolvers();
  const counts = { today: 0, '7d': 0, quota: 0, active: 0 };
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    assert.equal(url.searchParams.has('tz'), false);
    assert.equal(req.method, 'GET');
    let packet;
    if (url.pathname === '/v1/magpie/usage/requests') {
      const period = url.searchParams.get('period');
      const n = ++counts[period];
      if (period === 'today' && n === 1) {
        firstHit.resolve();
        await release.promise;
      }
      packet = { rows: [{ t: '2026-12-05T10:00:00Z', model: period + '-' + n }] };
    } else if (url.pathname === '/v1/magpie/quotas') {
      counts.quota++;
      const kept = url.searchParams.get('kept');
      assert.equal(kept, counts.quota === 1 ? '1' : null);
      const remaining = kept ? 65 : 63;
      packet = { data: [{ provider: 'example', windows: [{ remaining }] }] };
    } else {
      assert.equal(url.pathname, '/v1/magpie/route-events/snapshot');
      counts.active++;
      packet = { routes: [] };
    }
    res.end(JSON.stringify(packet));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port;
  const handlers = new Map(),
    status = [],
    todayEvents = [];
  let revision;
  const original = process.env.ORCA_CLI_COMMAND;
  const directory = await mkdtemp(path.join(tmpdir(), 'magpie-hosts-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const cli = path.join(directory, 'orca');
  const hostsFile = path.join(directory, 'hosts.json');
  const setHosts = (environments) => writeFile(hostsFile, JSON.stringify({ result: { environments } }));
  await setHosts([]);
  await writeFile(cli, '#!/bin/sh\ncat "$(dirname "$0")/hosts.json"\n', { mode: 0o755 });
  process.env.ORCA_CLI_COMMAND = process.platform === 'win32' ? process.execPath + '-absent-in-test' : cli;
  t.after(async () => {
    release.resolve();
    deactivate();
    if (original === undefined) delete process.env.ORCA_CLI_COMMAND;
    else process.env.ORCA_CLI_COMMAND = original;
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });
  const stored = new Map([
    ['selected', 'local'],
    ['uiLocale', 'zh-CN'],
  ]);
  let currentSettings = { servers: JSON.stringify([{ id: 'local', url }]) };
  let triggerSettingsChange = () => {};
  let notifyStatusUpdate;
  await activate({
    settings: {
      get: async () => currentSettings,
      onDidChange: (cb) => {
        triggerSettingsChange = cb;
        return { dispose() {} };
      },
    },
    secrets: { get: async () => '' },
    storage: { get: async (key) => stored.get(key), set: async (key, value) => stored.set(key, value) },
    commands: { register() {} },
    host: {
      call: async (name, args) => {
        assert.equal(name, 'statusBar.update');
        status.push(args.text);
        notifyStatusUpdate?.(args.text);
      },
    },
    panels: {
      handle: (name, fn) => handlers.set(name, fn),
      post: (name, event) => {
        if (name === 'monitor.changed') revision = event.revision;
        if (name === 'monitor.today') todayEvents.push(event);
      },
    },
  });
  const read = (extra = {}) =>
    handlers.get('monitor.read')(
      {
        id: 'local',
        revision,
        period: 'today',
        agent: '',
        parts: ['usage', 'quota', 'active'],
        ...extra,
      },
      { signal: new AbortController().signal },
    );
  await firstHit.promise;
  assert.deepEqual(counts, { today: 1, '7d': 0, quota: 0, active: 0 });
  const opening = read();
  release.resolve();
  const first = await opening;
  assert.equal(first.usage.data.rows[0].model, 'today-1');
  assert.match(status.at(-1), /today-1/);
  assert.deepEqual(counts, { today: 1, '7d': 0, quota: 1, active: 1 });
  assert.equal(
    (await read({ mode: 'cached', parts: ['usage'], since: { usage: first.usage.updated } })).usage,
    null,
  );
  await read();
  assert.deepEqual(counts, { today: 1, '7d': 0, quota: 1, active: 1 });
  assert.equal(first.quota.data[0].windows[0].remaining, 65);
  const manual = await read({ mode: 'refresh' });
  assert.equal(manual.quota.data[0].windows[0].remaining, 63);
  assert.deepEqual((await read({ parts: ['quota'] })).quota, manual.quota);
  assert.match(status.at(-1), /today-2/);
  assert.equal(todayEvents.at(-1).updatedAt, manual.usage.updated);
  assert.deepEqual(counts, { today: 2, '7d': 0, quota: 2, active: 2 });
  const weekly = await read({ period: '7d', mode: 'refresh' });
  assert.equal(weekly.usage.data.rows[0].model, '7d-1');
  assert.match(status.at(-1), /today-3/);
  assert.deepEqual(counts, { today: 3, '7d': 1, quota: 3, active: 3 });
  assert.equal(todayEvents.length, 3);
  const liveQuota = await read({ period: '7d', parts: ['quota'], mode: 'live' });
  assert.equal(liveQuota.quota.data[0].windows[0].remaining, 63);
  assert.equal(liveQuota.status, undefined);
  assert.deepEqual(counts, { today: 3, '7d': 1, quota: 4, active: 3 });
  assert.deepEqual((await read({ parts: ['quota'] })).quota, liveQuota.quota);
  assert.deepEqual(counts, { today: 3, '7d': 1, quota: 4, active: 3 });
  for (const [language, name, label] of [
    ['en-GB', 'Local', 'Cache -'],
    ['zh-Hans', '本机', '命中 -'],
  ]) {
    const config = await handlers.get('monitor.config')({ locale: language });
    assert.equal(config.hosts[0].name, name);
    assert.equal(stored.get('uiLocale'), config.locale);
    assert.ok(status.at(-1).includes(label));
    assert.equal(config.revision, revision);
    assert.deepEqual(counts, { today: 3, '7d': 1, quota: 4, active: 3 });
  }
  // Changing status bar display toggles updates status bar directly via onDidChange
  // without refetching usage or accidentally triggering host discovery.
  if (process.platform !== 'win32') await setHosts([{ id: 'new', name: 'Paired while open', endpoints: [] }]);
  currentSettings = {
    ...currentSettings,
    statusShowSpeed: false,
    statusShowLatency: true,
    statusShowCacheHit: false,
  };
  const nextStatus = new Promise((resolve) => {
    notifyStatusUpdate = resolve;
  });
  triggerSettingsChange();
  const updatedText = await nextStatus;
  notifyStatusUpdate = undefined;
  assert.match(updatedText, /首\/总 -\/-/);
  assert.doesNotMatch(updatedText, /token\/s|命中/);
  assert.deepEqual(counts, { today: 3, '7d': 1, quota: 4, active: 3 });
  if (process.platform !== 'win32') {
    const config = handlers.get('monitor.config');
    const originalRevision = revision;
    assert.deepEqual((await config({})).hosts.map(h => h.id), ['local']);
    assert.deepEqual((await config({ refreshHosts: true })).hosts.map(h => h.id), ['local', 'new']);
    await setHosts([]);
    assert.deepEqual((await config({ refreshHosts: true })).hosts.map(h => h.id), ['local']);
    assert.equal(revision, originalRevision);
    assert.deepEqual(counts, { today: 3, '7d': 1, quota: 4, active: 3 });
  }
  // Live usage TTL (9000ms) deduplicates bursts within 9s while preventing a slightly early
  // 10s timer tick from skipping a refresh.
  const realNow = Date.now;
  const baseNow = realNow();
  t.after(() => {
    Date.now = realNow;
  });
  Date.now = () => baseNow + 8000;
  await read({ parts: ['usage'] });
  assert.equal(counts.today, 3);
  Date.now = () => baseNow + 9500;
  await read({ parts: ['usage'] });
  assert.equal(counts.today, 4);
  Date.now = realNow;
});

test('网关遇到非 JSON 或结构异常响应时返回本地化错误', { timeout: 10000 }, async (t) => {
  let body = '<html>login</html>';
  const server = createServer((_req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end(body);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const host = { id: 'local', origin: 'http://127.0.0.1:' + server.address().port };
  t.after(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });
  setLocale('zh-CN');
  const signal = new AbortController().signal;
  await assert.rejects(readResource(host, '', { kind: 'usage', period: 'today', agent: '' }, signal), /不是 Magpie 用量记录/);
  await assert.rejects(readResource(host, '', { kind: 'quota' }, signal), /不是有效的 Magpie 数据/);
  await assert.rejects(readResource(host, '', { kind: 'active' }, signal), /不是有效的 Magpie 数据/);
  body = JSON.stringify({ data: null, routes: 'invalid' });
  await assert.rejects(readResource(host, '', { kind: 'quota' }, signal), /不是有效的 Magpie 数据/);
  await assert.rejects(readResource(host, '', { kind: 'active' }, signal), /不是有效的 Magpie 数据/);
});

test('未配置地址不轮询，断连切换语言立即更新底栏，保存时不重复写密钥', { timeout: 10000 }, async (t) => {
  const handlers = new Map();
  const statusUpdates = [];
  const secretWrites = [];
  let savedServers = '[]';
  let revision;
  const original = process.env.ORCA_CLI_COMMAND;
  const directory = await mkdtemp(path.join(tmpdir(), 'magpie-edge-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const cli = path.join(directory, 'orca');
  const hostsFile = path.join(directory, 'hosts.json');
  await writeFile(
    hostsFile,
    JSON.stringify({ result: { environments: [{ id: 'remote', name: 'Remote Box', endpoints: [] }] } }),
  );
  await writeFile(cli, '#!/bin/sh\ncat "$(dirname "$0")/hosts.json"\n', { mode: 0o755 });
  process.env.ORCA_CLI_COMMAND = process.platform === 'win32' ? process.execPath + '-absent-in-test' : cli;
  t.after(() => {
    deactivate();
    if (original === undefined) delete process.env.ORCA_CLI_COMMAND;
    else process.env.ORCA_CLI_COMMAND = original;
  });
  const stored = new Map([
    ['selected', 'remote'],
    ['uiLocale', 'zh-CN'],
  ]);
  await activate({
    settings: {
      get: async () => ({ servers: savedServers }),
      set: async (key, value) => {
        if (key === 'servers') savedServers = value;
      },
      onDidChange: () => ({ dispose() {} }),
    },
    secrets: {
      get: async () => 'existing-secret',
      set: async (name, value) => secretWrites.push(['set', name, value]),
      delete: async (name) => secretWrites.push(['delete', name]),
    },
    storage: { get: async (key) => stored.get(key), set: async (key, value) => stored.set(key, value) },
    commands: { register() {} },
    host: {
      call: async (_name, args) => statusUpdates.push(args),
    },
    panels: {
      handle: (name, fn) => handlers.set(name, fn),
      post: (name, event) => {
        if (name === 'monitor.changed') revision = event.revision;
      },
    },
  });
  if (process.platform === 'win32') return;
  assert.match(statusUpdates.at(-1).text, /Remote Box · 未连接/);
  assert.match(statusUpdates.at(-1).tooltip, /连接设置/);
  assert.equal(statusUpdates.at(-1).tone, 'warning');
  await handlers.get('monitor.config')({ locale: 'en' });
  assert.match(statusUpdates.at(-1).text, /Remote Box · Disconnected/);
  assert.match(statusUpdates.at(-1).tooltip, /Connection settings/);
  assert.equal(statusUpdates.at(-1).tone, 'warning');

  await handlers.get('monitor.select')({ id: 'local' });
  await handlers.get('monitor.save')({
    id: 'local',
    revision,
    url: 'http://127.0.0.1:3425',
    web: '',
    key: '',
    clearKey: false,
  });
  assert.equal(savedServers, '[]');
  assert.deepEqual(secretWrites, []);
});

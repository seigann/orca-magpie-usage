import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { once } from 'node:events';
import { test } from 'node:test';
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
  await activate({
    settings: {
      get: async () => ({ servers: JSON.stringify([{ id: 'local', url }]) }),
      onDidChange: () => ({ dispose() {} }),
    },
    secrets: { get: async () => '' },
    storage: { get: async (key) => stored.get(key), set: async (key, value) => stored.set(key, value) },
    commands: { register() {} },
    host: {
      call: async (name, args) => {
        assert.equal(name, 'statusBar.update');
        status.push(args.text);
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
  for (const [language, name, label] of [
    ['en-GB', 'Local', 'TTFT/total'],
    ['zh-Hans', '本机', '首/总'],
  ]) {
    const config = await handlers.get('monitor.config')({ locale: language });
    assert.equal(config.hosts[0].name, name);
    assert.equal(stored.get('uiLocale'), config.locale);
    assert.ok(status.at(-1).includes(label));
    assert.equal(config.revision, revision);
    assert.deepEqual(counts, { today: 3, '7d': 1, quota: 3, active: 3 });
  }
  if (process.platform !== 'win32') {
    const config = handlers.get('monitor.config');
    const originalRevision = revision;
    await setHosts([{ id: 'new', name: 'Paired while open', endpoints: [] }]);
    assert.deepEqual((await config({})).hosts.map(h => h.id), ['local']);
    assert.deepEqual((await config({ refreshHosts: true })).hosts.map(h => h.id), ['local', 'new']);
    await setHosts([]);
    assert.deepEqual((await config({ refreshHosts: true })).hosts.map(h => h.id), ['local']);
    assert.equal(revision, originalRevision);
    assert.deepEqual(counts, { today: 3, '7d': 1, quota: 3, active: 3 });
  }
});

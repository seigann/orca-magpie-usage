import assert from 'node:assert/strict';
import { test } from 'node:test';
import { RequestCache } from '../src/request-cache.js';

const host = { id: 'a', origin: 'https://a.test' };
const today = { kind: 'usage', agent: '', period: 'today' };

test('各入口的有效期独立，失败保留上次值并可重试，闲置条目被回收', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: 100000 });
  const cache = new RequestCache();
  let calls = 0;
  const load = () => ++calls;
  const first = await cache.read(host, today, { ttl: 10000 }, load);
  t.mock.timers.tick(6000);
  assert.equal(await cache.read(host, today, { ttl: 10000 }, load), first);
  assert.equal((await cache.read(host, today, { ttl: 5000 }, load)).data, 2);
  cache.invalidate(host);
  await assert.rejects(
    cache.read(host, today, { ttl: 10000 }, () => {
      throw Error('offline');
    }),
    /offline/,
  );
  assert.equal(cache.peek(host, today).data, 2);
  assert.equal((await cache.read(host, today, { ttl: 10000 }, load)).data, 3);
  t.mock.timers.tick(300000);
  await cache.read(host, { kind: 'quota' }, { ttl: 60000 }, load);
  assert.equal(cache.peek(host, today), undefined);
});

test('换主机、改地址或清除密钥缓存时，旧响应不能覆盖新读数', async () => {
  const cache = new RequestCache();
  for (const cancel of [() => cache.cancelPending(), () => cache.clear(host.id)]) {
    const gate = Promise.withResolvers();
    const started = Promise.withResolvers();
    cache.invalidate(host);
    const old = cache.read(host, today, { ttl: 10000 }, (signal) => {
      started.resolve(signal);
      return gate.promise;
    });
    const signal = await started.promise;
    cancel();
    assert.equal(signal.aborted, true);
    const current = await cache.read(host, today, { ttl: 10000 }, () => 'new');
    gate.resolve('late');
    await assert.rejects(old, { name: 'AbortError' });
    assert.equal(cache.peek(host, today), current);
    assert.equal(cache.peek({ ...host, origin: 'https://b.test' }, today), undefined);
    assert.equal(cache.peek({ ...host, id: 'b' }, today), undefined);
  }
});

test('手动刷新等待在途快照，后续读者共享一次主动查询', async () => {
  const cache = new RequestCache();
  const spec = { kind: 'quota' };
  const gate = Promise.withResolvers();
  const started = Promise.withResolvers();
  const calls = [];
  function load(_signal, mode) {
    calls.push(mode);
    started.resolve();
    return mode === 'auto' ? gate.promise : 63;
  }
  const read = (mode) => cache.read(host, spec, { ttl: 60000, mode }, load);
  const snapshot = read('auto');
  await started.promise;
  const readers = [read('refresh'), read('auto'), read('refresh')];
  gate.resolve(65);
  assert.equal((await snapshot).data, 65);
  const latest = await Promise.all(readers);
  assert.ok(latest.every(item => item === cache.peek(host, spec) && item.data === 63));
  assert.deepEqual(calls, ['auto', 'refresh']);
});

test('后台 live 刷新在途时，手动 refresh 共享同一次主动查询', async () => {
  const cache = new RequestCache();
  const spec = { kind: 'quota' };
  const gate = Promise.withResolvers();
  const started = Promise.withResolvers();
  const calls = [];
  function load(_signal, mode) {
    calls.push(mode);
    started.resolve();
    return gate.promise;
  }
  const live = cache.read(host, spec, { ttl: 60000, mode: 'live' }, load);
  await started.promise;
  const manual = cache.read(host, spec, { ttl: 60000, mode: 'refresh' }, load);
  gate.resolve(42);
  const [a, b] = await Promise.all([live, manual]);
  assert.equal(a, b);
  assert.equal(a.data, 42);
  assert.deepEqual(calls, ['live']);
});

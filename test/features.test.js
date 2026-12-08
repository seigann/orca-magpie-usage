import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setLocale } from '../src/i18n.js';
import { compactUsage } from '../src/gateway.js';
import { cacheHitRate, cacheHitTone } from '../src/readings.js';
import {
  prioritizeQuotaAccounts,
  prioritizeQuotaGroups,
  selectCollapsedWindows,
} from '../src/quota-helpers.js';
import { phaseLabel, speedSummary, tokenBreakdown } from '../src/panel/view.js';

test('折叠态额度分组、账户与窗口均优先露出低额度项，其余保持原顺序', () => {
  const groups = [
    { id: 'a', minRemaining: 80 },
    { id: 'b', minRemaining: 50 },
    { id: 'c', minRemaining: 25 },
    { id: 'd', minRemaining: 8 },
    { id: 'e', minRemaining: Infinity },
  ];
  assert.deepEqual(
    prioritizeQuotaGroups(groups).map((g) => g.id),
    ['d', 'c', 'a', 'b', 'e'],
  );

  const accounts = [
    { id: 'acc-1', minRemaining: 70 },
    { id: 'acc-2', minRemaining: 15 },
    { id: 'acc-3', minRemaining: 60 },
    { id: 'acc-4', minRemaining: 5 },
  ];
  assert.deepEqual(
    prioritizeQuotaAccounts(accounts).map((a) => a.id),
    ['acc-4', 'acc-2', 'acc-1', 'acc-3'],
  );

  const windows = [
    { id: 'w1', remaining: 90 },
    { id: 'w2', remaining: 85 },
    { id: 'w3', remaining: 70 },
    { id: 'w4', remaining: 10 },
  ];
  assert.deepEqual(
    selectCollapsedWindows(windows, 3).map((w) => w.id),
    ['w4', 'w1', 'w2'],
  );
});

test('compactUsage 保留非缓存输入、输出、缓存与测速字段，tokenBreakdown 与 speedSummary 与 Magpie 口径一致', () => {
  const usage = compactUsage({
    input: 5560008,
    output: 323698,
    cache_read: 58799688,
    cache_write: 0,
    calls: 810,
    errors: 8,
    cost: 28.78,
    timed: 585,
    ttft_ms: 3889301,
    decode_ms: 2406962,
    decode_out: 255984,
    decode_n: 364,
    rows: [],
  });
  assert.equal(usage.input, 5560008);
  assert.equal(usage.output, 323698);
  assert.equal(usage.cacheRead, 58799688);
  assert.equal(usage.cacheWrite, 0);
  assert.equal(usage.errors, 8);
  assert.equal(usage.tokens, 64683394);
  assert.equal(usage.decodeN, 364);
  assert.equal(usage.timed, 585);

  setLocale('zh-CN');
  const zh = tokenBreakdown(usage);
  assert.equal(zh.ioText, '入 5.6M · 出 323.7K');
  assert.equal(zh.cacheText, '缓存命中 91.4%');
  assert.match(zh.title, /缓存读 58\.8M · 写 0/);

  const zhSpeed = speedSummary(usage);
  assert.equal(zhSpeed.speed, 106);
  assert.equal(zhSpeed.ttftText, '首字均 6.6 秒');
  assert.equal(zhSpeed.ttftTitle, '首字平均 6.6 秒 · 585 次计时');
  assert.equal(zhSpeed.timedText, '364 次计时');

  assert.equal(phaseLabel('streaming'), '输出中');
  assert.equal(phaseLabel('waiting'), '等待首字');
  assert.equal(phaseLabel('thinking'), '思考中');
  assert.equal(phaseLabel('custom_stage'), 'custom_stage');
  assert.equal(phaseLabel(''), '进行中');

  setLocale('en');
  const en = tokenBreakdown(usage);
  assert.equal(en.ioText, 'In 5.6M · Out 323.7K');
  assert.equal(en.cacheText, 'Cache 91.4%');
  assert.match(en.title, /Cache read 58\.8M · write 0/);

  const enSpeed = speedSummary(usage);
  assert.equal(enSpeed.speed, 106);
  assert.equal(enSpeed.ttftText, 'TTFT 6.6 s');
  assert.equal(enSpeed.ttftTitle, 'Avg first token 6.6 s · 585 timed');
  assert.equal(enSpeed.timedText, '364 timed');

  assert.equal(phaseLabel('streaming'), 'Streaming');
  assert.equal(phaseLabel('connecting'), 'Connecting');
  assert.equal(phaseLabel(undefined), 'In progress');

  assert.deepEqual(tokenBreakdown({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }), {
    ioText: '',
    cacheText: '',
    title: '',
  });
  assert.deepEqual(speedSummary({ decodeMs: 0, decodeOut: 0, timed: 0, ttftMs: 0 }), {
    speed: null,
    ttftText: '',
    ttftTitle: '',
    timedText: '',
  });
  assert.equal(cacheHitRate({ in: 100, cache_read: 900, cache_write: 0 }), 90);
  assert.equal(cacheHitRate({ in: 100, cache_read: 850, cache_write: 50 }), 85);
  assert.equal(cacheHitRate({ in: 100, cache_read: 0, cache_write: 50 }), null);
  assert.equal(cacheHitRate({}), null);
  assert.equal(cacheHitRate(null), null);
  assert.equal(cacheHitTone(95), 'high');
  assert.equal(cacheHitTone(94.9), 'medium');
  assert.equal(cacheHitTone(85), 'medium');
  assert.equal(cacheHitTone(84.9), 'low');
  assert.equal(cacheHitTone(null), 'missing');
});

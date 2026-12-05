import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setLocale } from '../src/i18n.js';
import { barTitle, bucketClock, chartBands, chartScale } from '../src/panel/usage-chart.js';

test('bucket labels follow the reporting clock through midnight and a DST transition', () => {
  assert.equal(bucketClock({ time: '2026-12-05T00:00:00+08:00' }, 'day').axis, '12-05');
  for (const offset of ['-04:00', '-05:00']) {
    const point = { time: '2026-11-01T01:00:00' + offset };
    assert.deepEqual(bucketClock(point, 'hour'), { axis: '01:00', detail: '2026-11-01 01:00 UTC' + offset });
  }
  assert.equal(bucketClock({ time: '2026-12-05T00:00:00Z' }, 'hour').axis, '00:00');
});

test('stacked chart accounts for omitted models in each metric and ignores rounding noise', () => {
  const part = { tokens: 10, calls: 1, cost: 0.1 };
  const model = Object.fromEntries(Array.from({ length: 24 }, (_, i) => ['m' + i, part]));
  const bucket = { tokens: 270, calls: 38, cost: 3, by: { model } };
  for (const [metric, missing] of [['tokens', 30], ['calls', 14], ['cost', 0.6]]) {
    const { bands, remainders } = chartBands([], [bucket], metric);
    assert.equal(bands.length, 25);
    assert.ok(Math.abs(remainders[0] - missing) < 1e-12);
    assert.ok(Math.abs(bands.reduce((sum, band) => sum + band.value, 0) - bucket[metric]) < 1e-12);
  }
  assert.deepEqual(chartBands([], [{ ...bucket, cost: 2.400000000000001 }], 'cost').remainders, [0]);
});

test('图表纵轴在小数值下保持整数步长与有效费用精度，悬停文案符合指标语义', () => {
  for (const peak of [1, 2, 5, 10, 25, 100]) {
    const scale = chartScale(peak, 'calls');
    assert.ok(scale >= peak);
    assert.equal((scale / 4) % 1, 0, `peak=${peak}, scale=${scale}`);
  }
  assert.equal(chartScale(0.001, 'cost'), 0.004);
  assert.equal(chartScale(0.05, 'cost'), 0.08);
  setLocale('en');
  assert.equal(barTitle('2026-12-05 10:00 UTC+08:00', 'm1', 0.42, 'cost'), '2026-12-05 10:00 UTC+08:00 · m1 · $0.42');
  assert.equal(barTitle('2026-12-05 10:00 UTC+08:00', 'm1', 1, 'calls'), '2026-12-05 10:00 UTC+08:00 · m1 · 1 request');
  assert.equal(barTitle('2026-12-05 10:00 UTC+08:00', 'm1', 1200, 'tokens'), '2026-12-05 10:00 UTC+08:00 · m1 · 1.2K Tokens');
  setLocale('zh-CN');
  assert.equal(barTitle('2026-12-05 10:00 UTC+08:00', 'm1', 5, 'calls'), '2026-12-05 10:00 UTC+08:00 · m1 · 5 次请求');
});

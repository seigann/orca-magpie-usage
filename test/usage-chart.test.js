import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bucketClock, chartBands } from '../src/panel/usage-chart.js';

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

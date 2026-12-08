import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { locale, setLocale, t } from '../src/i18n.js';
import { statusReading } from '../src/status-bar.js';
import { editedConnection } from '../src/connections.js';

test('支持中英区域变体，其他语言使用英文，动态字段保留原文', () => {
  setLocale('zh-Hant');
  assert.equal(locale, 'zh-CN');
  assert.equal(
    t('chart.accessibleName', { period: '今天', metric: '费用' }),
    '今天按模型统计的费用',
  );
  for (const tag of ['en-GB', 'de-DE']) {
    setLocale(tag);
    assert.equal(locale, 'en');
    assert.equal(t('chart.moreModels', { n: 1 }), '1 more model');
    assert.equal(t('chart.moreModels', { n: 2 }), '2 more models');
    assert.equal(
      t('chart.accessibleName', { period: 'Today', metric: 'Cost' }),
      'Cost by model · Today',
    );
    const sample = statusReading('服务器 A', [{ model: '模型 B', ms: 1200 }]);
    assert.match(sample.text, /服务器 A · 模型 B · - token\/s · TTFT\/total -\/1\.2s · Cache -/);
    assert.throws(() => editedConnection({}, { url: 'invalid' }), /Enter a full HTTP/);
  }
});

test('静态面板使用两份语言资源中共有的 key', async () => {
  const html = await readFile(new URL('../src/panel/index.html', import.meta.url), 'utf8');
  const keys = Array.from(html.matchAll(/data-i18n(?:-title|-aria-label|-placeholder)?="([^"]+)"/g), m => m[1]);
  assert.ok(keys.length > 30);
  for (const tag of ['zh-CN', 'en']) {
    setLocale(tag);
    for (const key of keys) assert.ok(t(key), key);
  }
});

test('中英文资源的 key、复数形式和模板参数一致', async () => {
  const [zh, en] = await Promise.all(['zh-CN', 'en'].map(async tag =>
    JSON.parse(await readFile(new URL('../src/locales/' + tag + '.json', import.meta.url), 'utf8'))
  ));
  const keys = dictionary => Object.keys(dictionary).sort();
  const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
  assert.deepEqual(keys(zh), keys(en));
  for (const key of keys(zh)) {
    assert.match(key, /^[a-zA-Z]+\.[a-zA-Z]+$/);
    assert.equal(typeof zh[key], typeof en[key], key);
    if (typeof zh[key] === 'string') {
      assert.deepEqual(placeholders(zh[key]), placeholders(en[key]), key);
    } else {
      assert.deepEqual(keys(zh[key]), keys(en[key]), key);
      for (const form of keys(zh[key])) {
        assert.deepEqual(placeholders(zh[key][form]), placeholders(en[key][form]), key);
      }
    }
  }
});

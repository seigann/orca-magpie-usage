import assert from 'node:assert/strict';
import { test } from 'node:test';
import path from 'node:path';
import { setLocale } from '../src/i18n.js';
import { ownPluginKey } from '../src/open-panel.js';

test('正式安装和本地插件并存时，底栏打开自己的面板', () => {
  const plugins = ['local.magpie-usage', 'author.magpie-usage'].map(pluginKey => ({ pluginKey }));
  for (const { pluginKey } of plugins) {
    const root = path.resolve('plugins', pluginKey, 'a'.repeat(64));
    assert.equal(ownPluginKey(root, plugins), pluginKey);
  }
  plugins[0] = { ...plugins[0], isDev: true, source: { path: process.cwd() } };
  assert.equal(ownPluginKey(process.cwd(), plugins), 'local.magpie-usage');
  for (const [language, expected] of [['en', /Cannot identify/], ['zh-CN', /无法确定/]]) {
    setLocale(language);
    assert.throws(() => ownPluginKey(path.resolve('test'), plugins), expected);
  }
});

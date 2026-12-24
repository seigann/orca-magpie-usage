import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setLocale } from '../src/i18n.js';
import { ownPluginKey, runOrca } from '../src/open-panel.js';
import activate, { deactivate } from '../src/worker.js';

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

test('Bun AOT 宿主用应用内 CLI 发现配对并打开面板', { skip: process.platform === 'win32' }, async (t) => {
  const directory = await mkdtemp(path.join(tmpdir(), 'magpie-cli-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const emptyPath = path.join(directory, 'empty');
  const aot = path.join(directory, 'bun-aot', 'orcad');
  const contents = path.join(directory, 'Orca Test.app', 'Contents');
  const resources = path.join(contents, 'Resources');
  const resourcesCli = path.join(resources, 'bin', 'orca');
  const cliFixture = `#!/bin/sh
case "$*" in
  'environment list --json')
    printf '%s\\n' '{"result":{"environments":[{"id":"remote","name":"Remote Box","endpoints":[]}]}}';;
  'plugin list --json')
    printf '%s\\n' '{"result":{"plugins":[{"pluginKey":"local.magpie-usage"}]}}';;
  'plugin open local.magpie-usage --panel monitor --json')
    printf '%s\\n' '{"result":{}}';;
  *) exit 1;;
esac
`;
  await mkdir(emptyPath);
  await mkdir(path.dirname(resourcesCli), { recursive: true });
  await writeFile(resourcesCli, cliFixture, { mode: 0o755 });
  for (const [key, value] of Object.entries({ platform: 'darwin', execPath: aot, resourcesPath: undefined })) {
    const original = Object.getOwnPropertyDescriptor(process, key);
    Object.defineProperty(process, key, { configurable: true, value });
    t.after(() => original ? Object.defineProperty(process, key, original) : delete process[key]);
  }
  for (const key of ['PATH', 'ORCA_CLI_COMMAND', 'ORCA_APP_RESOURCES_PATH']) {
    const original = process.env[key];
    t.after(() => {
      if (original === undefined) delete process.env[key];
      else process.env[key] = original;
    });
  }
  process.env.PATH = emptyPath;
  delete process.env.ORCA_CLI_COMMAND;
  process.env.ORCA_APP_RESOURCES_PATH = resources;
  t.mock.method(globalThis, 'fetch', async () => { throw Error('No gateway in CLI fixture'); });

  const handlers = new Map();
  const commands = new Map();
  t.after(deactivate);
  await activate({
    settings: { get: async () => ({}), onDidChange: () => ({ dispose() {} }) },
    storage: { get: async (key) => key === 'selected' ? 'remote' : undefined },
    secrets: { get: async () => '' },
    commands: { register: (name, fn) => commands.set(name, fn) },
    host: { call: async () => {} },
    panels: { handle: (name, fn) => handlers.set(name, fn), post() {} },
  });
  const config = await handlers.get('monitor.config')({ refreshHosts: true });
  assert.equal(config.error, '');
  assert.equal(config.selected, 'remote');
  assert.deepEqual(config.hosts.map((host) => host.id), ['local', 'remote']);
  await commands.get('open-monitor')();

  const pathBin = path.join(directory, 'path');
  await mkdir(pathBin);
  for (const [cli, result] of [[path.join(pathBin, 'orca'), 'path'], [path.join(directory, 'custom CLI'), 'explicit']]) {
    await writeFile(cli, `#!/bin/sh\nprintf '%s\\n' '{"result":"${result}"}'\n`, { mode: 0o755 });
  }
  process.env.ORCA_CLI_COMMAND = path.join(directory, 'custom CLI');
  assert.equal(await runOrca(['environment', 'list']), 'explicit');
  process.env.ORCA_CLI_COMMAND = '';
  assert.deepEqual(await runOrca(['plugin', 'list']), { plugins: [{ pluginKey: 'local.magpie-usage' }] });
  delete process.env.ORCA_CLI_COMMAND;
  delete process.env.ORCA_APP_RESOURCES_PATH;
  process.env.PATH = pathBin;
  assert.equal(await runOrca(['environment', 'list']), 'path');

  const invalid = path.join(directory, 'invalid Resources');
  const invalidCli = path.join(invalid, 'bin', 'orca');
  await mkdir(path.dirname(invalidCli), { recursive: true });
  for (const value of ['', '   ', invalid]) {
    process.env.ORCA_APP_RESOURCES_PATH = value;
    assert.equal(await runOrca(['environment', 'list']), 'path');
  }
  await writeFile(invalidCli, cliFixture, { mode: 0o644 });
  assert.equal(await runOrca(['environment', 'list']), 'path');
  await rm(invalidCli);
  await mkdir(invalidCli);
  assert.equal(await runOrca(['environment', 'list']), 'path');

  delete process.env.ORCA_APP_RESOURCES_PATH;
  const legacy = path.join(contents, 'MacOS', 'Orca');
  const entry = path.join(resources, 'app.asar.unpacked', 'out', 'cli', 'index.js');
  await mkdir(path.dirname(legacy));
  await mkdir(path.dirname(entry), { recursive: true });
  await writeFile(entry, '');
  await writeFile(legacy, `#!/bin/sh
[ "$ELECTRON_RUN_AS_NODE" = 1 ] || exit 1
[ -f "$1" ] || exit 1
case "$1" in */app.asar.unpacked/out/cli/index.js) ;; *) exit 1;; esac
shift
[ "$*" = 'environment list --json' ] || exit 1
printf '%s\\n' '{"result":"legacy"}'
`, { mode: 0o755 });
  Object.defineProperty(process, 'execPath', { value: legacy });
  assert.equal(await runOrca(['environment', 'list']), 'legacy');
});

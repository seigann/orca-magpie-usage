import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { t } from './i18n.js';
import manifest from '../orca-plugin.json' with { type: 'json' };
import { existsSync, realpathSync } from 'node:fs';
import path from 'node:path';

const exec = promisify(execFile);
export async function runOrca(args) {
  const resources =
    process.resourcesPath ||
    path.resolve(
      path.dirname(process.execPath),
      process.platform === 'darwin' ? '../Resources' : 'resources',
    );
  const entry = path.join(resources, 'app.asar.unpacked', 'out', 'cli', 'index.js');
  const bundled = existsSync(entry);
  const binary = bundled
    ? process.execPath
    : process.env.ORCA_CLI_COMMAND || (process.platform === 'linux' ? 'orca-ide' : 'orca');
  const { stdout } = await exec(binary, [...(bundled ? [entry] : []), ...args, '--json'], {
    timeout: 10000,
    windowsHide: true,
    maxBuffer: 4 * 1024 * 1024,
    env: bundled ? { ...process.env, ELECTRON_RUN_AS_NODE: '1' } : process.env,
  });
  return JSON.parse(stdout).result;
}
// Orca installs each version at <publisher.id>/<content hash>. A development
// worker loads from its source folder, which the plugin list identifies by path.
export function ownPluginKey(root, plugins) {
  const candidates = plugins.filter(p => p.pluginKey.endsWith('.' + manifest.id));
  const directoryKey = path.basename(path.dirname(root));
  const installed = candidates.find(p => p.pluginKey === directoryKey);
  if (/^[a-f0-9]{64}$/i.test(path.basename(root)) && installed) return installed.pluginKey;
  const development = candidates.find(p => p.isDev && p.source?.path &&
    existsSync(p.source.path) && realpathSync(p.source.path) === realpathSync(root));
  if (development) return development.pluginKey;
  if (candidates.length === 1) return candidates[0].pluginKey;
  throw new Error(t('error.installation'));
}

export async function openPanel() {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const { plugins } = await runOrca(['plugin', 'list']);
  await runOrca(['plugin', 'open', ownPluginKey(root, plugins), '--panel', 'monitor']);
}

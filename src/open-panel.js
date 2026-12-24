import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { t } from './i18n.js';
import manifest from '../orca-plugin.json' with { type: 'json' };
import { accessSync, constants, existsSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';

const exec = promisify(execFile);

function resolveOrca() {
  const explicit = process.env.ORCA_CLI_COMMAND;
  if (explicit) return { binary: explicit };

  const cli = process.platform === 'linux' ? 'orca-ide' : 'orca';
  const appResources = process.env.ORCA_APP_RESOURCES_PATH?.trim();
  if (appResources && path.isAbsolute(appResources)) {
    const candidate = path.join(appResources, 'bin', process.platform === 'win32' ? 'orca.exe' : cli);
    try {
      accessSync(candidate, constants.X_OK);
      if (statSync(candidate).isFile()) return { binary: candidate };
    } catch {
      // The resources directory may be stale. Keep looking for the legacy CLI.
    }
  }

  const resources =
    process.resourcesPath ||
    path.resolve(
      path.dirname(process.execPath),
      process.platform === 'darwin' ? '../Resources' : 'resources',
    );
  const entry = path.join(resources, 'app.asar.unpacked', 'out', 'cli', 'index.js');
  return existsSync(entry) ? { binary: process.execPath, entry } : { binary: cli };
}

export async function runOrca(args) {
  const { binary, entry } = resolveOrca();
  const { stdout } = await exec(binary, [...(entry ? [entry] : []), ...args, '--json'], {
    timeout: 10000,
    windowsHide: true,
    maxBuffer: 4 * 1024 * 1024,
    env: entry ? { ...process.env, ELECTRON_RUN_AS_NODE: '1' } : process.env,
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

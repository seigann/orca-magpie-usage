import { build, transform } from 'esbuild';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const directory = path.join(root, 'dist', 'magpie-usage');
const output = path.join(directory, 'runtime');
const source = (...parts) => path.join(root, 'src', ...parts);
await rm(directory, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const [html, styles] = await Promise.all([
  readFile(source('panel/index.html'), 'utf8'),
  readFile(source('panel/panel.css'), 'utf8'),
]);
// The HTML panel ships with embedded styles so Orca can render it from its plugin frame.
const stylesheet = /<link\s+rel="stylesheet"\s+href="panel\.css"\s*\/?>/;
if (!stylesheet.test(html)) throw new Error('面板缺少 panel.css 样式入口');
const { code: compactStyles } = await transform(styles, { loader: 'css', minifyWhitespace: true, charset: 'utf8' });
const bundleOptions = { bundle: true, charset: 'utf8' };
await Promise.all([
  writeFile(
    path.join(output, 'panel.html'),
    html.replace(stylesheet, () => '<style>' + compactStyles + '</style>'),
  ),
  cp(path.join(root, 'assets/listing'), path.join(directory, 'assets/listing'), { recursive: true }),
  ...['orca-plugin.json', 'LICENSE', 'THIRD_PARTY_NOTICES.txt', 'README.md', 'README.zh-CN.md']
    .map(file => copyFile(path.join(root, file), path.join(directory, file))),
  build({
    entryPoints: [source('worker.js')],
    outfile: path.join(output, 'worker.mjs'),
    ...bundleOptions,
    platform: 'node',
    format: 'esm',
    target: 'node22',
  }),
  build({
    entryPoints: [source('panel/index.js')],
    outfile: path.join(output, 'panel.js'),
    ...bundleOptions,
    platform: 'browser',
    format: 'iife',
    target: 'es2022',
  }),
]);

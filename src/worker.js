import { locale, normalizeLocale, setLocale, t } from './i18n.js';
import { RequestCache } from './request-cache.js';
import { statusMetrics, statusReading } from './status-bar.js';
import { readResource } from './gateway.js';
import { connections, overrides, secretName, editedConnection } from './connections.js';
import { runOrca, openPanel } from './open-panel.js';

const today = { kind: 'usage', period: 'today', agent: '' };
let stop;

export default async function activate(orca) {
  const cache = new RequestCache();
  let publishedToday;
  let hosts = [],
    selected = '',
    configError = '',
    seconds = 10,
    metrics = statusMetrics(),
    timer,
    revision = 0,
    stopped = false;
  let lastStatus = '';
  let lastTickError = '';
  let lastSavedLocale;
  let sequence = Promise.resolve(),
    environments = [],
    discoveryTime = 0,
    discoveryFailed = false;
  const host = () => hosts.find((h) => h.id === selected);
  const displayName = (host) => (host.id === 'local' ? t('host.local') : host.name);
  const snapshot = () => ({
    hosts: hosts.map((h) => ({ ...h, name: displayName(h) })),
    selected,
    error: configError,
    seconds,
    revision,
    locale,
  });
  const post = (event, payload) => orca.panels.post(event, payload);
  function serialize(task) {
    const done = sequence.then(() => task());
    sequence = done.then(
      () => {},
      () => {},
    );
    return done;
  }
  async function status(text, tooltip, tone = 'neutral') {
    if (stopped) return;
    const args = { id: 'magpie', text, tooltip, tone };
    const signature = JSON.stringify(args);
    if (signature === lastStatus) return;
    lastStatus = signature;
    try {
      await orca.host.call('statusBar.update', args);
    } catch {
      if (lastStatus === signature) lastStatus = '';
    }
  }
  async function read(h, spec, ttl, mode = 'auto') {
    const turn = revision;
    const snapshot = await cache.read(h, spec, { ttl, mode }, async (signal, readMode) => {
      const key = await orca.secrets.get(secretName(h));
      return readResource(h, key, spec, signal, readMode);
    });
    if (
      !stopped &&
      turn === revision &&
      h.id === selected &&
      spec.kind === 'usage' &&
      spec.period === 'today' &&
      !spec.agent &&
      publishedToday !== snapshot
    ) {
      publishedToday = snapshot;
      lastTickError = '';
      const { text, tooltip } = statusReading(displayName(h), snapshot.data.rows, metrics);
      void status(text, tooltip);
      post('monitor.today', { id: h.id, revision, updatedAt: snapshot.updated });
    }
    return snapshot;
  }
  async function tick(token) {
    const h = host();
    if (!h?.origin || stopped || revision !== token) return;
    try {
      await read(h, today, Math.max(1000, seconds * 1000 - 1000));
    } catch (e) {
      if (!stopped && revision === token) {
        publishedToday = undefined;
        lastTickError = e.message;
        await status(displayName(h) + t('statusBar.disconnected'), e.message, 'warning');
      }
    }
    if (!stopped && revision === token) timer = setTimeout(() => void tick(token), seconds * 1000);
  }
  function refreshStatusBar() {
    const h = host();
    if (!h) return status('Magpie', configError || t('host.configure'), configError ? 'warning' : 'neutral');
    if (!h.origin)
      return status(displayName(h) + t('statusBar.disconnected'), t('connection.setupHint'), 'warning');
    if (publishedToday) {
      const { text, tooltip } = statusReading(displayName(h), publishedToday.data.rows, metrics);
      return status(text, tooltip);
    }
    if (lastTickError) return status(displayName(h) + t('statusBar.disconnected'), lastTickError, 'warning');
  }
  function restart() {
    clearTimeout(timer);
    revision++;
    publishedToday = undefined;
    lastTickError = '';
    cache.cancelPending();
    post('monitor.changed', { revision });
    const h = host();
    if (h?.origin) void tick(revision);
    else void refreshStatusBar();
  }
  async function configure(refreshHosts = false) {
    const settings = await orca.settings.get();
    const preferred = await orca.storage.get('selected');
    const interval = Number(settings.statusInterval);
    const previous = JSON.stringify([host(), seconds]);
    const previousList = JSON.stringify([hosts, configError]);
    const previousMetrics = JSON.stringify(metrics);
    seconds = [5, 10, 20, 30].includes(interval) ? interval : 10;
    metrics = statusMetrics(settings);
    const metricsChanged = previousMetrics !== JSON.stringify(metrics);
    if (metricsChanged && revision && previous === JSON.stringify([host(), seconds])) await refreshStatusBar();
    if (refreshHosts || Date.now() - discoveryTime > 30000) {
      try {
        const result = await runOrca(['environment', 'list']);
        if (!Array.isArray(result?.environments)) throw Error(t('error.hostDiscovery'));
        environments = result.environments;
        discoveryFailed = false;
      } catch {
        discoveryFailed = true;
      }
      discoveryTime = Date.now();
    }
    configError = discoveryFailed ? t('error.hostDiscovery') : '';
    try {
      hosts = connections(environments, overrides(settings.servers));
    } catch (e) {
      hosts = [];
      configError = e.message;
    }
    selected = hosts.find((h) => h.id === preferred)?.id || hosts[0]?.id || '';
    if (!revision || previous !== JSON.stringify([host(), seconds])) restart();
    else {
      if (previousList !== JSON.stringify([hosts, configError])) post('monitor.hosts', { revision });
      if (metricsChanged) await refreshStatusBar();
    }
  }
  async function connectionKey(h, input) {
    if (input.clearKey) return '';
    return input.key || (await orca.secrets.get(secretName(h))) || '';
  }
  function target(input) {
    const h = host();
    if (!h || h.id !== input?.id || revision !== input.revision) throw Error(t('error.selectHost'));
    return h;
  }
  orca.commands.register('open-monitor', async () => {
    try {
      await openPanel();
    } catch (e) {
      if (orca.host.has?.('commands.run')) {
        await orca.host.call('commands.run', { action: 'sidebar.right.toggle' });
        return;
      }
      throw e;
    }
  });
  orca.panels.handle('monitor.config', (input) =>
    serialize(async () => {
      const preferred = input?.locale;
      const changed = preferred && normalizeLocale(preferred) !== locale;
      if (preferred) {
        setLocale(preferred);
        if (lastSavedLocale !== locale) {
          await orca.storage.set('uiLocale', locale);
          lastSavedLocale = locale;
        }
      }
      await configure(input?.refreshHosts === true);
      if (changed) await refreshStatusBar();
      return snapshot();
    }),
  );
  orca.panels.handle('monitor.select', (input) =>
    serialize(async () => {
      if (!hosts.some((h) => h.id === input?.id)) throw Error(t('error.selectHost'));
      await orca.storage.set('selected', input.id);
      selected = input.id;
      restart();
      return snapshot();
    }),
  );
  orca.panels.handle('monitor.test', async (input, ctx) => {
    const current = target(input),
      h = editedConnection(current, input),
      key = await connectionKey(h, input);
    await readResource(h, key, { ...today, limit: 1 }, ctx.signal);
    return { ok: true };
  });
  orca.panels.handle('monitor.save', (input) =>
    serialize(async () => {
      const current = target(input),
        h = editedConnection(current, input);
      const rows = overrides((await orca.settings.get()).servers).filter((r) => r.id !== h.id);
      if (h.url || h.web) rows.push({ id: h.id, url: h.url, web: h.web });
      if (input.clearKey) await orca.secrets.delete(secretName(h));
      else if (input.key) await orca.secrets.set(secretName(h), input.key);
      await orca.settings.set('servers', JSON.stringify(rows));
      cache.clear(current.id);
      const prev = revision;
      await configure();
      if (prev === revision) restart();
      return snapshot();
    }),
  );
  orca.panels.handle('monitor.read', async (input, ctx) => {
    const h = target(input);
    const { period, agent, parts, mode = 'auto' } = input;
    if (
      !['auto', 'live', 'refresh', 'cached'].includes(mode) ||
      !['today', '7d', '30d'].includes(period) ||
      typeof agent !== 'string' ||
      agent.length > 120 ||
      !Array.isArray(parts) ||
      !parts.length ||
      parts.length > 3 ||
      parts.some((k) => !['usage', 'quota', 'active'].includes(k))
    )
      throw Error(t('error.filters'));
    const spec = { kind: 'usage', period, agent };
    if (mode === 'refresh') cache.invalidate(h);
    const jobs = [...new Set(parts)].map(async (kind) => {
      const q = kind === 'usage' ? spec : { kind };
      try {
        const ttl =
          kind === 'quota' || (kind === 'usage' && (period !== 'today' || agent)) ? 60000 : 9000;
        const snapshot = mode === 'cached' ? cache.peek(h, q) : await read(h, q, ttl, mode);
        return [kind, !snapshot || input.since?.[kind] === snapshot.updated ? null : snapshot];
      } catch (e) {
        return [kind, { error: e.message || t('error.read') }];
      }
    });
    if (mode === 'refresh' && (period !== 'today' || agent))
      jobs.push(
        read(h, today, seconds * 1000, mode).then(
          () => ['status', {}],
          (e) => ['status', { error: e.message }],
        ),
      );
    const result = Object.fromEntries(await Promise.all(jobs));
    if (ctx.signal.aborted || revision !== input.revision) throw Error(t('error.requestEnded'));
    return result;
  });
  const onSettings = orca.settings.onDidChange(
    () => void serialize(configure).catch((e) => orca.log(e.message)),
  );
  stop = () => {
    stopped = true;
    clearTimeout(timer);
    onSettings.dispose();
    cache.clear();
  };
  lastSavedLocale = await orca.storage.get('uiLocale');
  if (lastSavedLocale === 'en' || lastSavedLocale === 'zh-CN') setLocale(lastSavedLocale);
  await serialize(configure);
}
export function deactivate() {
  stop?.();
}

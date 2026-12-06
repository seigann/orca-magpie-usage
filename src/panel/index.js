import { bindPanelLanguage } from './language.js';
import { t, locale } from '../i18n.js';
import { createMonitorView } from './view.js';
import { createPicker } from './picker.js';
import { $, periodNames, agentNames } from './dom.js';
import { panelErrorLayout } from './errors.js';
const bridge = window.orca.plugin;
const request = (name, input) => bridge.request('monitor.' + name, input, { timeoutMs: 55000 });
const applyLanguage = bindPanelLanguage(document);
const frameLocale = () => window.orca.locale || navigator.language;
applyLanguage(frameLocale());
const render = createMonitorView();
let config = { hosts: [], selected: '', revision: 0 },
  state = {},
  period = 'today',
  agent = '',
  shownPeriod = 'today',
  shownAgent = '';
const stamps = {};
const liveQuotaIntervalMs = 60000;
let generation = 0,
  configGeneration = 0,
  timer,
  quotaTimer,
  activeTimer,
  lastLiveQuotaAt = 0,
  liveQuotaBusy = false,
  busy = false,
  dirty = false,
  updated = 0;
const selected = () => config.hosts.find((h) => h.id === config.selected);
const hostPicker = createPicker(
  'host-filter',
  async (id) => {
    try {
      const next = await request('select', { id });
      if (next.revision !== config.revision || next.selected !== config.selected) applyConfig(next);
    } catch (e) {
      paint(e.message);
    }
  },
  () => configure(true).catch((e) => paint(e.message)),
);
const agents = createPicker('agent-filter', (value) => filter(period, value));
function syncAgents() {
  const options = (state.usage?.data?.agents || []).map((a) => [
    a.id,
    a.name || agentNames.get(a.id) || a.id,
  ]);
  if (agent && !options.some(([key]) => key === agent))
    options.push([agent, agentNames.get(agent) || agent]);
  agents.update([['', t('agent.all')], ...options], agent);
}
syncAgents();
function filter(p, a) {
  if (p === period && a === agent) return;
  period = p;
  agent = a;
  restart();
}
$('periods').onclick = (e) => {
  const b = e.target.closest('[data-period]');
  if (b) filter(b.dataset.period, agent);
};
function syncActiveTimer(active) {
  if (active && !document.hidden) {
    if (!activeTimer) activeTimer = setInterval(() => render.tickCountdowns(), 1000);
  } else if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = undefined;
  }
}
function paint(error = '') {
  const h = selected();
  const { emptyState, banner } = panelErrorLayout({
    host: h,
    configError: config.error,
    topError: error,
    state,
  });
  const refreshing = $('refresh').classList.contains('refreshing');
  $('empty-state').hidden = !emptyState;
  $('summary').hidden = Boolean(emptyState);
  if (emptyState) {
    $('empty-state-message').textContent = emptyState.message;
    $('empty-retry').hidden = !emptyState.canRetry;
    $('empty-retry').disabled = refreshing;
    $('empty-settings').hidden = !emptyState.canConfigure;
    $('empty-state-actions').hidden = !emptyState.canRetry && !emptyState.canConfigure;
    syncActiveTimer(false);
  } else {
    render(state, h?.id, shownPeriod, shownAgent);
    const hasActive = (state.active?.data || []).some((r) => !shownAgent || r.agent === shownAgent);
    syncActiveTimer(hasActive);
  }
  for (const b of $('periods').children) {
    b.setAttribute(
      'aria-pressed',
      String(b.dataset.period === (state.usage?.data ? shownPeriod : period)),
    );
    b.classList.toggle('pending', b.dataset.period === period && period !== shownPeriod);
  }
  $('refresh').disabled = !h?.origin;
  const pending = state.usage?.data && (shownPeriod !== period || shownAgent !== agent);
  $('config-hint').textContent = banner;
  $('config-hint').hidden = !banner;
  $('sync').textContent = pending
    ? t('usage.showing', { period: t(periodNames[shownPeriod]) })
    : updated
      ? t('refresh.updated', { time: new Date(updated).toLocaleTimeString(locale, { hourCycle: 'h23' }) })
      : '';
  $('sync').title = banner || emptyState?.message || '';
}
async function load(parts, mode = 'auto') {
  const stamp = generation,
    h = selected();
  if (!h?.origin || document.hidden) return;
  const sameRange = shownPeriod === period && shownAgent === agent;
  const input = {
    id: h.id,
    revision: config.revision,
    period,
    agent,
    parts,
    mode,
    since: { ...stamps, usage: sameRange ? stamps.usage || 0 : 0 },
  };
  const next = await request('read', input);
  if (stamp !== generation || document.hidden) return;
  let changed = false;
  for (const [kind, row] of Object.entries(next)) {
    if (!row) continue;
    changed = true;
    if (row.error) {
      delete stamps[kind];
      state[kind] = { ...state[kind], error: row.error };
      continue;
    }
    if (kind === 'status') {
      delete state.status;
    } else {
      state[kind] = { data: row.data };
      stamps[kind] = row.updated;
    }
    if (kind === 'usage') {
      shownPeriod = period;
      shownAgent = agent;
      updated = row.updated;
      syncAgents();
    }
  }
  if (changed || mode === 'refresh') paint();
}
function clearQuotaTimer() {
  clearTimeout(quotaTimer);
  quotaTimer = undefined;
}
function scheduleLiveQuota(stamp) {
  clearQuotaTimer();
  if (stamp !== generation || !selected()?.origin || document.hidden || liveQuotaBusy) return;
  const delay = Math.max(0, liveQuotaIntervalMs - (Date.now() - lastLiveQuotaAt));
  quotaTimer = setTimeout(() => {
    quotaTimer = undefined;
    void pollLiveQuota(stamp);
  }, delay);
}
async function pollLiveQuota(stamp) {
  if (stamp !== generation || !selected()?.origin || document.hidden || liveQuotaBusy) return;
  liveQuotaBusy = true;
  lastLiveQuotaAt = Date.now();
  try {
    await load(['quota'], 'live');
  } catch {
    /* Next visible read reports connection errors. */
  } finally {
    if (stamp === generation) {
      liveQuotaBusy = false;
      scheduleLiveQuota(stamp);
    }
  }
}
async function poll(stamp, mode = 'auto') {
  if (stamp !== generation || !selected()?.origin || document.hidden) return;
  if (applyLanguage(frameLocale())) {
    syncAgents();
    return configure();
  }
  busy = true;
  const parts = mode === 'auto' && liveQuotaBusy ? ['usage', 'active'] : ['usage', 'quota', 'active'];
  try {
    await load(parts, mode);
  } catch (e) {
    if (stamp === generation) paint(e.message);
  } finally {
    if (stamp === generation) {
      busy = false;
      $('refresh').classList.remove('refreshing');
      $('empty-retry').disabled = false;
      render.tickCountdowns();
      if (dirty) {
        dirty = false;
        void syncToday();
      }
      timer = setTimeout(() => void poll(stamp), 10000);
      if (quotaTimer === undefined && !liveQuotaBusy) scheduleLiveQuota(stamp);
    }
  }
}
async function syncToday() {
  if (document.hidden || period !== 'today' || agent) return;
  if (busy) {
    dirty = true;
    return;
  }
  try {
    await load(['usage'], 'cached');
  } catch {
    /* Next visible read reports connection errors. */
  }
}
function restart(mode = 'auto') {
  generation++;
  clearTimeout(timer);
  clearQuotaTimer();
  liveQuotaBusy = false;
  if (mode === 'refresh') lastLiveQuotaAt = Date.now();
  busy = false;
  dirty = false;
  $('refresh').classList.toggle('refreshing', mode === 'refresh');
  paint();
  void poll(generation, mode);
}
function applyConfig(next, listOnly = false) {
  if (next.revision < config.revision) return;
  configGeneration++;
  const languageChanged = next.locale !== config.locale;
  const changed = next.revision !== config.revision || next.selected !== config.selected;
  config = next;
  if (languageChanged) {
    for (const part of Object.keys(stamps)) delete stamps[part];
    $('key-result').textContent = '';
  }
  const h = selected();
  $('host-tools').hidden = !h;
  if (!h || changed) {
    if ($('credentials').open) $('credentials').close();
    fillForm(h);
    for (const key of Object.keys(stamps)) delete stamps[key];
    state = {};
    agent = '';
    shownPeriod = period;
    shownAgent = '';
    updated = 0;
    lastLiveQuotaAt = 0;
    liveQuotaBusy = false;
    clearQuotaTimer();
  }
  if (!h || changed || languageChanged) syncAgents();
  hostPicker.update(
    config.hosts.map((x) => [x.id, x.name]),
    h?.id || '',
  );
  if (listOnly && !changed && !languageChanged) paint();
  else restart();
}
async function configure(refreshHosts = false, listOnly = refreshHosts) {
  const turn = ++configGeneration;
  if (applyLanguage(frameLocale())) syncAgents();
  const next = await request('config', { locale, refreshHosts });
  if (turn !== configGeneration) return;
  // Orca's handshake can deliver its UI locale after the frame script starts.
  if (applyLanguage(frameLocale())) {
    syncAgents();
    return configure();
  }
  applyConfig(next, listOnly);
}
$('refresh').onclick = () => {
  if (!$('refresh').classList.contains('refreshing')) restart('refresh');
};
$('empty-retry').onclick = () => $('refresh').click();
$('empty-settings').onclick = () => $('connection-open').click();
$('external').onclick = () => {
  const url = selected()?.web;
  if (url) void window.orca.shell.openExternal(url);
  else {
    $('connection-open').click();
    $('connection-advanced').open = true;
    $('web-url').focus();
  }
};
function updateHttpWarning() {
  let url;
  try {
    url = new URL($('service-url').value.trim());
  } catch {
    $('connection-http-warning').hidden = true;
    return;
  }
  const loopback = ['localhost', 'localhost.', '[::1]'].includes(url.hostname) || /^127(?:\.\d{1,3}){3}$/.test(url.hostname);
  $('connection-http-warning').hidden = url.protocol !== 'http:' || loopback;
}
$('service-url').addEventListener('input', updateHttpWarning);
function fillForm(h) {
  $('connection-host').textContent = h?.name || '';
  $('service-url').value = h?.origin || '';
  updateHttpWarning();
  $('web-url').value = h?.web || '';
  $('connection-advanced').open = false;
  $('key').value = '';
  $('clear-key').checked = false;
  $('key-result').textContent = '';
}
$('connection-open').onclick = () => {
  fillForm(selected());
  $('credentials').showModal();
};
$('connection-close').onclick = () => $('credentials').close();
$('credentials').onclose = () => {
  $('key').value = '';
};
async function submitConnection(action) {
  const form = $('credentials-form'),
    h = selected();
  if (!h || !form.reportValidity() || $('test-connection').disabled) return;
  const data = {
    id: h.id,
    revision: config.revision,
    url: $('service-url').value.trim(),
    web: $('web-url').value.trim(),
    key: $('key').value.trim(),
    clearKey: $('clear-key').checked,
  };
  const buttons = form.querySelectorAll('.form-actions button');
  const result = $('key-result');
  buttons.forEach((b) => (b.disabled = true));
  result.textContent = action === 'test' ? t('connection.testing') : t('connection.saving');
  try {
    const next = await request(action, data);
    if (action === 'save') {
      $('key').value = '';
      if (next.revision !== config.revision || next.selected !== config.selected) applyConfig(next);
      if ($('credentials').open) $('credentials').close();
    } else if (config.selected === h.id && config.revision === data.revision)
      result.textContent = t('connection.testSuccess');
  } catch (e) {
    if (config.selected === h.id) result.textContent = e.message;
  } finally {
    buttons.forEach((b) => (b.disabled = false));
  }
}
$('clear-key').onchange = () => {
  if ($('clear-key').checked) $('key').value = '';
};
$('key').oninput = () => {
  if ($('key').value) $('clear-key').checked = false;
};
$('test-connection').onclick = () => void submitConnection('test');
$('credentials-form').onsubmit = (e) => {
  e.preventDefault();
  void submitConnection('save');
};
const onConfig = () => void configure().catch((e) => paint(e.message));
const events = [
  bridge.on('monitor.changed', (e) => {
    if (e?.revision !== config.revision) onConfig();
  }),
  bridge.on('monitor.hosts', () => configure(false, true).catch((e) => paint(e.message))),
  bridge.on('monitor.today', (e) => {
    if (e.id === config.selected && e.revision === config.revision && e.updatedAt !== updated)
      void syncToday();
  }),
];
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    generation++;
    clearTimeout(timer);
    clearQuotaTimer();
    syncActiveTimer(false);
    liveQuotaBusy = false;
  } else onConfig();
});
window.addEventListener(
  'pagehide',
  () => {
    generation++;
    clearTimeout(timer);
    clearQuotaTimer();
    syncActiveTimer(false);
    liveQuotaBusy = false;
    for (const event of events) event.dispose();
  },
  { once: true },
);
onConfig();

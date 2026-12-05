import { bindPanelLanguage } from './language.js';
import { t, locale } from '../i18n.js';
import { createMonitorView } from './view.js';
import { createPicker } from './picker.js';
import { $, periodNames, agentNames } from './dom.js';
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
let generation = 0,
  configGeneration = 0,
  timer,
  busy = false,
  dirty = false,
  updated = 0;
const selected = () => config.hosts.find((h) => h.id === config.selected);
const hostPicker = createPicker('host-filter', async (id) => {
  try {
    await request('select', { id });
    await configure();
  } catch (e) {
    $('sync').textContent = e.message;
  }
}, () => configure(true).catch((e) => paint(e.message)));
const agents = createPicker('agent-filter', (value) => filter(period, value));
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
function paint(error = '') {
  const h = selected();
  render(state, h?.id, shownPeriod, shownAgent, error);
  for (const b of $('periods').children) {
    b.setAttribute(
      'aria-pressed',
      String(b.dataset.period === (state.usage?.data ? shownPeriod : period)),
    );
    b.classList.toggle('pending', b.dataset.period === period && period !== shownPeriod);
  }
  $('refresh').disabled = !h;
  const pending = state.usage?.data && (shownPeriod !== period || shownAgent !== agent);
  const hint = error || config.error || (!h?.origin ? t('connection.setupHint') : '');
  $('config-hint').textContent = hint;
  $('config-hint').hidden = !hint;
  $('sync').textContent = pending
    ? t('usage.showing', { period: t(periodNames[shownPeriod]) })
    : updated
      ? t('refresh.updated', { time: new Date(updated).toLocaleTimeString(locale, { hourCycle: 'h23' }) })
      : '';
  $('sync').title = error;
}
async function load(parts, mode = 'auto') {
  const stamp = generation,
    h = selected();
  if (!h || document.hidden) return;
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
  const errors = [];
  let changed = false;
  for (const [kind, row] of Object.entries(next)) {
    if (!row) continue;
    changed = true;
    if (row.error) {
      delete stamps[kind];
      errors.push(
        t('error.resource', {
          resource:
            { quota: t('resource.quota'), active: t('resource.active'), usage: t('usage.heading'), status: t('resource.status') }[kind] || kind,
          error: row.error,
        }),
      );
      state[kind] = { ...state[kind], error: row.error };
      continue;
    }
    if (kind !== 'status') {
      state[kind] = { data: row.data };
      stamps[kind] = row.updated;
    }
    if (kind === 'usage') {
      shownPeriod = period;
      shownAgent = agent;
      updated = row.updated;
      const options = (row.data.agents || []).map((a) => [a.id, a.name || agentNames.get(a.id) || a.id]);
      if (agent && !options.some(([key]) => key === agent))
        options.push([agent, agentNames.get(agent) || agent]);
      agents.update([['', t('agent.all')], ...options], agent);
    }
  }
  if (changed || mode === 'refresh') paint(errors.join(' · '));
}
async function poll(stamp, mode = 'auto') {
  if (stamp !== generation || !selected() || document.hidden) return;
  if (applyLanguage(frameLocale())) return configure();
  busy = true;
  try {
    await load(['usage', 'quota', 'active'], mode);
  } catch (e) {
    if (stamp === generation) paint(e.message);
  } finally {
    if (stamp === generation) {
      busy = false;
      $('refresh').classList.remove('refreshing');
      if (dirty) {
        dirty = false;
        void syncToday();
      }
      timer = setTimeout(() => void poll(stamp), 10000);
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
  busy = false;
  dirty = false;
  $('refresh').classList.toggle('refreshing', mode === 'refresh');
  paint();
  void poll(generation, mode);
}
async function configure(refreshHosts = false, listOnly = refreshHosts) {
  const turn = ++configGeneration;
  applyLanguage(frameLocale());
  const next = await request('config', { locale, refreshHosts });
  if (turn !== configGeneration) return;
  // Orca's handshake can deliver its UI locale after the frame script starts.
  if (applyLanguage(frameLocale())) return configure();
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
    agents.update([['', t('agent.all')]], '');
  }
  hostPicker.update(
    config.hosts.map((x) => [x.id, x.name]),
    h?.id || '',
  );
  if (listOnly && !changed && !languageChanged) paint();
  else restart();
}
$('refresh').onclick = () => {
  if (!$('refresh').classList.contains('refreshing')) restart('refresh');
};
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
  const buttons = form.querySelectorAll('button');
  const result = $('key-result');
  buttons.forEach((b) => (b.disabled = true));
  result.textContent = action === 'test' ? t('connection.testing') : t('connection.saving');
  try {
    await request(action, data);
    if (action === 'save') {
      $('key').value = '';
      await configure();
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
  bridge.on('monitor.changed', onConfig),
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
  } else onConfig();
});
window.addEventListener(
  'pagehide',
  () => {
    generation++;
    clearTimeout(timer);
    for (const event of events) event.dispose();
  },
  { once: true },
);
onConfig();

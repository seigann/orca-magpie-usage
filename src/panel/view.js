import { t, locale } from '../i18n.js';
import { $, el, empty, money, short, agentNames } from './dom.js';
import { speedLabel, durationTone, ledFailed_ } from '../readings.js';
import { createQuotaView } from './quotas.js';
import { createUsageChart } from './usage-chart.js';
function styleReadings(row, speed, first, total, rate) {
  const estimated = row?.source === 'log' ? t('latency.estimated') : '';
  first.dataset.tone = row?.ttft_ms > 0 ? 'normal' : 'missing';
  first.title =
    row?.ttft_ms > 0 ? t('latency.first') + duration(row.ttft_ms) + estimated : t('latency.noFirst');
  total.dataset.tone = durationTone(row?.ms);
  total.title =
    total.dataset.tone === 'missing'
      ? t('latency.noTotal')
      : t('latency.total') + duration(row.ms) + estimated + t('latency.bands');
  rate.dataset.tone = speed ? 'normal' : 'missing';
  rate.title = speed
    ? (speed.startsWith('≥') ? t('speed.minimum') : t('speed.measured')) + ' ' + speed + t('unit.tokenRate')
    : t('speed.missing');
}
function duration(ms, approximate = false) {
  if (!(ms > 0)) return '—';
  return (
    (approximate ? '≈' : '') +
    (ms < 1000 ? Math.round(ms) + t('unit.milliseconds') : Number((ms / 1000).toFixed(1)) + t('unit.seconds'))
  );
}
export function createMonitorView() {
  let state,
    selected,
    shownPeriod = 'today',
    shownAgent = '',
    expandedRequest = '';
  const renderQuotas = createQuotaView();
  const renderChart = createUsageChart();
  function requestRow(row) {
    const item = el('details', 'request-row'),
      main = el('summary', 'req-grid');
    const local = row.source === 'log',
      time = new Date(row.t);
    const status = row.canceled ? t('status.canceled') : ledFailed_(row) ? t('status.failed') : t('status.succeeded');
    const key = JSON.stringify([row.t, row.agent, row.model, row.out]);
    item.open = expandedRequest === key;
    main.onclick = () => {
      expandedRequest = item.open ? '' : key;
    };
    item.dataset.key = key;
    const identity = el('span', 'req-identity');
    const model = row.served || row.model || '—';
    const marker = el('span', 'req-state');
    marker.setAttribute('aria-label', status);
    marker.setAttribute('role', 'img');
    identity.append(marker, el('span', 'req-model', model));
    identity.title = model + ' · ' + status;
    const speed = speedLabel(row);
    main.append(
      el(
        'time',
        '',
        Number.isFinite(+time)
          ? time.toLocaleTimeString(locale, { timeStyle: 'medium', hourCycle: 'h23' })
          : '—',
      ),
      identity,
      el('span', 'req-ttft', duration(row.ttft_ms, local)),
      el('span', '', duration(row.ms, local)),
      el('span', 'request-speed', speed ? speed + t('unit.tokenRate') : '—'),
    );
    if (Number.isFinite(+time)) {
      const date = time.toLocaleDateString(locale, { month: 'numeric', day: 'numeric' });
      main.firstChild.title = time.toLocaleString(locale);
      if (shownPeriod !== 'today') main.firstChild.prepend(el('small', 'req-date', date));
    }
    styleReadings(row, speed, main.children[2], main.children[3], main.children[4]);
    const info = el('dl', 'req-details');
    const fields = [
      [t('requests.model'), model],
      ['Agent', row.agentName || agentNames.get(row.agent) || row.agent],
      [t('requests.source'), local ? t('requests.localSession') : row.providerName],
      [t('requests.status'), status],
      [t('requests.io'), short(row.in || 0) + ' / ' + short(row.out || 0)],
      [t('requests.cache'), short(row.cache_read || 0) + ' / ' + short(row.cache_write || 0)],
    ];
    if (row.priced) fields.push([t('metric.cost'), '$' + Number(row.cost || 0).toFixed(3)]);
    for (const [name, value] of fields) {
      if (value) info.append(el('dt', '', name), el('dd', '', value));
    }
    item.dataset.status = row.canceled ? 'canceled' : ledFailed_(row) ? 'failed' : 'success';
    item.name = 'recent-request';
    item.append(main, info);
    return item;
  }
  let listSignature;
  function draw(resetLegend) {
    const u = state?.usage?.data;
    const usageError = state?.usage?.error || '';
    $('token-total').textContent = u ? short(u.tokens) : '—';
    $('request-count').textContent = u
      ? t('requests.count', { n: short(u.calls || 0) })
      : usageError
        ? ''
        : t('common.loading');
    $('cost-total').textContent = u ? money(u.cost || 0) : '—';
    $('price-note').textContent = u
      ? u.unpriced
        ? t('usage.unpriced', { n: u.unpriced })
        : u.calls > 0
          ? t('usage.priced')
          : ''
      : '';
    renderChart(u, shownPeriod, usageError, resetLegend);
    renderQuotas(state?.quota, selected);
    const live = (state?.active?.data || []).filter((r) => !shownAgent || r.agent === shownAgent);
    $('active').textContent = live.length ? t('requests.inProgress', { n: live.length }) : '';
    const stamp = (row) => {
      const ms = Date.parse(row.t);
      return Number.isFinite(ms) ? ms : -Infinity;
    };
    const recent = [...(u?.rows || [])].sort((a, b) => stamp(b) - stamp(a));
    $('recent-count').textContent = recent.length ? t('requests.rowCount', { n: recent.length }) : '';
    const emptyText = u ? t('requests.empty') : usageError ? '—' : t('common.loading');
    const signature = JSON.stringify([
      selected,
      locale,
      shownPeriod,
      shownAgent,
      recent,
      recent.length ? '' : emptyText,
    ]);
    if (signature !== listSignature) {
      listSignature = signature;
      const list = $('requests');
      const focusedKey = document.activeElement?.closest('.request-row')?.dataset.key;
      if (recent.length) list.replaceChildren(...recent.map(requestRow));
      else empty(list, emptyText);
      if (focusedKey) {
        [...list.children]
          .find((row) => row.dataset.key === focusedKey)
          ?.querySelector('summary')
          ?.focus({ preventScroll: true });
      }
    }
  }
  const render = (next, host, period, agent) => {
    const scopeChanged = selected !== host || period !== shownPeriod || agent !== shownAgent;
    if (scopeChanged) expandedRequest = '';
    state = next;
    selected = host;
    shownPeriod = period;
    shownAgent = agent;
    draw(scopeChanged);
  };
  render.tickCountdowns = () => renderQuotas.tickCountdowns();
  return render;
}

import { t, locale } from '../i18n.js';
import { $, el, empty, money, short, agentNames } from './dom.js';
import { speedLabel, durationTone, ledFailed_ } from '../readings.js';
import { createQuotaView } from './quotas.js';
import { createUsageChart } from './usage-chart.js';

const PHASE_KEYS = {
  connect: 'phase.connecting',
  connecting: 'phase.connecting',
  dial: 'phase.connecting',
  dialing: 'phase.connecting',
  upstream: 'phase.connecting',
  queue: 'phase.queued',
  queued: 'phase.queued',
  pending: 'phase.queued',
  wait: 'phase.waiting',
  waiting: 'phase.waiting',
  ttft: 'phase.waiting',
  request: 'phase.waiting',
  sending: 'phase.waiting',
  sent: 'phase.waiting',
  first_token: 'phase.waiting',
  think: 'phase.thinking',
  thinking: 'phase.thinking',
  reasoning: 'phase.thinking',
  stream: 'phase.streaming',
  streaming: 'phase.streaming',
  response: 'phase.streaming',
  responding: 'phase.streaming',
  body: 'phase.streaming',
  output: 'phase.streaming',
  text: 'phase.streaming',
  retry: 'phase.retrying',
  retrying: 'phase.retrying',
  fallback: 'phase.retrying',
};

export function phaseLabel(phase) {
  const raw = typeof phase === 'string' ? phase.trim() : '';
  if (!raw) return t('requests.activePhase');
  const key = PHASE_KEYS[raw.toLowerCase()];
  return key ? t(key) : raw;
}

export function tokenBreakdown(u) {
  if (!u) return { ioText: '', cacheText: '', title: '' };
  const input = u.input || 0,
    output = u.output || 0,
    cacheRead = u.cacheRead || 0,
    cacheWrite = u.cacheWrite || 0;
  if (input + output + cacheRead + cacheWrite <= 0) return { ioText: '', cacheText: '', title: '' };
  const promptTokens = input + cacheRead + cacheWrite;
  const cachePct =
    promptTokens > 0 && cacheRead > 0 ? Number(((cacheRead / promptTokens) * 100).toFixed(1)) : null;
  const ioText = t('usage.ioBreakdown', { in: short(input), out: short(output) });
  const cacheText = cachePct != null ? t('usage.cacheHit', { pct: cachePct }) : '';
  const cacheDetail =
    cacheRead > 0 || cacheWrite > 0
      ? t('usage.cacheDetail', { read: short(cacheRead), write: short(cacheWrite) })
      : '';
  const title = [ioText, cacheText, cacheDetail].filter(Boolean).join(' · ');
  return { ioText, cacheText, title };
}

export function speedSummary(u) {
  if (!u) return { speed: null, ttftText: '', ttftTitle: '', timedText: '' };
  const speed =
    u.decodeMs > 0 && u.decodeOut > 0 ? Math.round(u.decodeOut / (u.decodeMs / 1000)) : null;
  const avgTtftMs = u.timed > 0 && u.ttftMs > 0 ? u.ttftMs / u.timed : null;
  const ttftFormatted = avgTtftMs != null ? duration(avgTtftMs) : '';
  return {
    speed,
    ttftText: ttftFormatted ? t('speed.avgFirst', { time: ttftFormatted }) : '',
    ttftTitle: ttftFormatted ? t('speed.avgFirstTitle', { time: ttftFormatted, n: short(u.timed) }) : '',
    timedText: speed != null && u.decodeN > 0 ? t('speed.timedCount', { n: short(u.decodeN) }) : '',
  };
}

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

function elapsedLabel(startedAt) {
  if (!Number.isFinite(startedAt)) return '—';
  const elapsed = Math.max(0, Date.now() - startedAt);
  return elapsed < 1000 ? '0' + t('unit.seconds') : Number((elapsed / 1000).toFixed(1)) + t('unit.seconds');
}

export function createMonitorView() {
  let state,
    selected,
    shownPeriod = 'today',
    shownAgent = '',
    expandedRequest = '';
  const renderQuotas = createQuotaView();
  const renderChart = createUsageChart();

  function activeRequestRow(row) {
    const item = el('details', 'request-row request-active'),
      main = el('summary', 'req-grid');
    const startedAt = Date.parse(row.time);
    const time = Number.isFinite(startedAt) ? new Date(startedAt) : null;
    const model = row.model || '—';
    const agent = agentNames.get(row.agent) || row.agent || '';
    const phase = phaseLabel(row.phase);
    const key = JSON.stringify(['active', row.time, row.agent, row.provider, row.model]);
    item.open = expandedRequest === key;
    main.onclick = () => {
      expandedRequest = item.open ? '' : key;
    };
    item.dataset.key = key;
    item.dataset.status = 'active';
    const identity = el('span', 'req-identity');
    const marker = el('span', 'req-state');
    marker.setAttribute('aria-label', phase);
    marker.setAttribute('role', 'img');
    identity.append(marker, el('span', 'req-model', model));
    identity.title = [model, agent, row.provider, phase].filter(Boolean).join(' · ');
    const timeNode = el(
      'time',
      '',
      time ? time.toLocaleTimeString(locale, { timeStyle: 'medium', hourCycle: 'h23' }) : '—',
    );
    if (time) timeNode.title = time.toLocaleString(locale);
    const agentNode = el('span', 'req-agent', agent || '—');
    if (agent) agentNode.title = agent;
    const elapsedNode = el('span', 'req-elapsed', elapsedLabel(startedAt));
    if (Number.isFinite(startedAt)) elapsedNode.dataset.startedAt = String(startedAt);
    elapsedNode.title = t('requests.elapsed') + ' ' + elapsedNode.textContent;
    const phaseNode = el('span', 'req-phase', phase);
    phaseNode.title = t('requests.phase') + ' ' + phase;
    main.append(timeNode, identity, agentNode, elapsedNode, phaseNode);

    const info = el('dl', 'req-details');
    const fields = [
      [t('requests.model'), model],
      ['Agent', agent],
      [t('requests.source'), row.provider],
      [t('requests.phase'), phase],
      [t('requests.time'), time ? time.toLocaleString(locale) : ''],
    ];
    for (const [name, value] of fields) {
      if (value) info.append(el('dt', '', name), el('dd', '', value));
    }
    item.name = 'recent-request';
    item.append(main, info);
    return item;
  }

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
    const breakdown = tokenBreakdown(u);
    const breakdownEl = $('token-breakdown');
    breakdownEl.textContent = breakdown.ioText;
    breakdownEl.title = breakdown.title;
    breakdownEl.hidden = !breakdown.ioText;
    const cacheEl = $('cache-hit');
    cacheEl.textContent = breakdown.cacheText;
    cacheEl.title = breakdown.title;
    cacheEl.hidden = !breakdown.cacheText;

    const reqCountEl = $('request-count');
    if (u) {
      const countText = t('requests.count', { n: short(u.calls || 0) });
      if (u.errors > 0) {
        const failText = t('requests.failedCount', { n: short(u.errors) });
        const compactCount = t('requests.shortCount', { n: short(u.calls || 0) });
        const compactFail = t('requests.shortFailed', { n: short(u.errors) });
        reqCountEl.replaceChildren(compactCount + ' · ', el('span', 'summary-errors', compactFail));
        reqCountEl.title = countText + ' · ' + failText;
      } else {
        reqCountEl.textContent = countText;
        reqCountEl.title = '';
      }
    } else {
      reqCountEl.textContent = usageError ? '' : t('common.loading');
      reqCountEl.title = '';
    }

    $('cost-total').textContent = u ? money(u.cost || 0) : '—';
    $('price-note').textContent = u
      ? u.unpriced
        ? t('usage.unpriced', { n: u.unpriced })
        : u.calls > 0
          ? t('usage.priced')
          : ''
      : '';

    const speedInfo = speedSummary(u);
    const speedEl = $('speed-avg');
    if (speedInfo.speed != null) {
      speedEl.replaceChildren(String(speedInfo.speed), el('span', 'speed-unit', 'tok/s'));
      speedEl.title = speedInfo.speed + t('unit.tokenRate');
    } else {
      speedEl.textContent = '—';
      speedEl.title = '';
    }
    const ttftEl = $('ttft-avg');
    ttftEl.textContent = speedInfo.ttftText;
    ttftEl.title = speedInfo.ttftTitle;
    ttftEl.hidden = !speedInfo.ttftText;
    const timedEl = $('speed-timed');
    timedEl.textContent = speedInfo.timedText;
    timedEl.hidden = !speedInfo.timedText;
    renderChart(u, shownPeriod, usageError, resetLegend);
    renderQuotas(state?.quota, selected);
    const stamp = (value) => {
      const ms = Date.parse(value);
      return Number.isFinite(ms) ? ms : -Infinity;
    };
    const live = (state?.active?.data || [])
      .filter((r) => !shownAgent || r.agent === shownAgent)
      .sort((a, b) => stamp(b.time) - stamp(a.time));
    $('active').textContent = live.length ? t('requests.inProgress', { n: live.length }) : '';
    const recent = [...(u?.rows || [])].sort((a, b) => stamp(b.t) - stamp(a.t));
    $('recent-count').textContent = recent.length ? t('requests.rowCount', { n: recent.length }) : '';
    const emptyText = u ? t('requests.empty') : usageError ? '—' : t('common.loading');
    const hasRows = live.length > 0 || recent.length > 0;
    const signature = JSON.stringify([
      selected,
      locale,
      shownPeriod,
      shownAgent,
      live,
      recent,
      hasRows ? '' : emptyText,
    ]);
    if (signature !== listSignature) {
      listSignature = signature;
      const list = $('requests');
      const focusedKey = document.activeElement?.closest('.request-row')?.dataset.key;
      if (hasRows) list.replaceChildren(...live.map(activeRequestRow), ...recent.map(requestRow));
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
  render.tickCountdowns = () => {
    renderQuotas.tickCountdowns();
    for (const node of $('requests').querySelectorAll('.req-elapsed[data-started-at]')) {
      const startedAt = Number(node.dataset.startedAt);
      if (Number.isFinite(startedAt)) {
        const text = elapsedLabel(startedAt);
        node.textContent = text;
        node.title = t('requests.elapsed') + ' ' + text;
      }
    }
  };
  return render;
}

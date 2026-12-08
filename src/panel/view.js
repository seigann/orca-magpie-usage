import { t, locale } from '../i18n.js';
import { $, el, empty, money, short, agentNames } from './dom.js';
import { speedLabel, durationTone, ledFailed_, promptTokens, cacheHitRate, cacheHitTone } from '../readings.js';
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
  const promptTotal = input + cacheRead + cacheWrite;
  const cachePct =
    promptTotal > 0 && cacheRead > 0 ? Number(((cacheRead / promptTotal) * 100).toFixed(1)) : null;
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

function styleReadings(row, speed, cacheHit, first, total, rate, cacheEl) {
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
  cacheEl.dataset.tone = cacheHitTone(cacheHit);
  const hasPrompt = promptTokens(row) > 0;
  const cacheDetail =
    row?.cache_read > 0 || row?.cache_write > 0
      ? t('usage.cacheDetail', { read: short(row.cache_read || 0), write: short(row.cache_write || 0) })
      : '';
  const cacheHead =
    cacheHit != null
      ? t('statusBar.cacheHitRate') + cacheHit + '%'
      : hasPrompt
        ? t('statusBar.noCacheHit')
        : t('statusBar.cacheHitRate') + t('statusBar.noReading');
  cacheEl.title = [cacheHead, cacheDetail].filter(Boolean).join(' · ');
}

function duration(ms, approximate = false) {
  if (!(ms > 0)) return '—';
  return (
    (approximate ? '≈' : '') +
    (ms < 1000 ? Math.round(ms) + t('unit.milliseconds') : Number((ms / 1000).toFixed(1)) + t('unit.seconds'))
  );
}

function compactDuration(ms, approximate = false) {
  if (!(ms > 0)) return '-';
  return (approximate ? '≈' : '') + (ms < 1000 ? Math.round(ms) + 'ms' : Number((ms / 1000).toFixed(1)) + 's');
}

function elapsedLabel(startedAt) {
  if (!Number.isFinite(startedAt)) return '-';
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

  function requestMetaRow({ marker, model, modelTitle, time, showDate = false }) {
    const validTime = time && Number.isFinite(+time);
    const timeNode = el(
      'time',
      'req-time',
      validTime ? time.toLocaleTimeString(locale, { timeStyle: 'medium', hourCycle: 'h23' }) : '-',
    );
    if (validTime) {
      timeNode.title = time.toLocaleString(locale);
      if (showDate) {
        const date = time.toLocaleDateString(locale, { month: 'numeric', day: 'numeric' });
        timeNode.prepend(el('small', 'req-date', date));
      }
    }
    const modelNode = el('span', 'req-model', model);
    modelNode.title = modelTitle;
    const metaLeft = el('span', 'req-meta-left');
    metaLeft.append(marker, modelNode);
    const meta = el('div', 'req-meta');
    meta.append(metaLeft, timeNode);
    return meta;
  }

  function activeRequestRow(row) {
    const item = el('details', 'request-row request-active'),
      main = el('summary', 'req-summary');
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
    const marker = el('span', 'req-state');
    marker.setAttribute('aria-label', phase);
    marker.setAttribute('role', 'img');
    marker.title = phase;
    const meta = requestMetaRow({
      marker,
      model,
      modelTitle: [model, agent, row.provider, phase].filter(Boolean).join(' · '),
      time,
    });
    const phaseNode = el('span', 'req-phase', phase);
    phaseNode.title = t('requests.phase') + ' ' + phase;
    const activeLead = el('span', 'req-active-lead');
    activeLead.append(phaseNode);
    if (row.provider) {
      const sourceNode = el('span', 'req-source', row.provider);
      sourceNode.title = row.provider;
      activeLead.append(sourceNode);
    }
    const elapsedNode = el('span', 'req-elapsed', elapsedLabel(startedAt));
    if (Number.isFinite(startedAt)) elapsedNode.dataset.startedAt = String(startedAt);
    elapsedNode.title = t('requests.elapsed') + ' ' + elapsedNode.textContent;
    const primary = el('div', 'req-primary');
    primary.append(activeLead, elapsedNode);
    main.append(meta, primary);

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
      main = el('summary', 'req-summary');
    const local = row.source === 'log',
      time = new Date(row.t);
    const status = row.canceled ? t('status.canceled') : ledFailed_(row) ? t('status.failed') : t('status.succeeded');
    const key = JSON.stringify([row.t, row.agent, row.model, row.out]);
    item.open = expandedRequest === key;
    main.onclick = () => {
      expandedRequest = item.open ? '' : key;
    };
    item.dataset.key = key;
    const model = row.served || row.model || '—';
    const agent = row.agentName || agentNames.get(row.agent) || row.agent || '';
    const marker = el('span', 'req-state');
    marker.setAttribute('aria-label', status);
    marker.setAttribute('role', 'img');
    marker.title = status;
    const meta = requestMetaRow({
      marker,
      model,
      modelTitle: [model, agent, status].filter(Boolean).join(' · '),
      time,
      showDate: shownPeriod !== 'today',
    });
    const speed = speedLabel(row);
    const cacheHit = cacheHitRate(row);
    const first = el('span', 'req-ttft', compactDuration(row.ttft_ms, local));
    const total = el('span', '', compactDuration(row.ms, local));
    const latency = el('span', 'req-latency');
    latency.append(first, el('span', 'req-sep', ' / '), total);
    const rate = el('span', 'request-speed');
    if (speed) rate.append(speed, el('span', 'req-speed-unit', t('unit.tokenRate')));
    else rate.textContent = '-';
    const cacheEl = el('span', 'req-cache', cacheHit != null ? cacheHit + '%' : '-');
    styleReadings(row, speed, cacheHit, first, total, rate, cacheEl);
    const primary = el('div', 'req-primary');
    primary.append(latency, rate, cacheEl);
    main.append(meta, primary);
    const info = el('dl', 'req-details');
    const fields = [
      [t('requests.model'), model],
      ['Agent', agent],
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

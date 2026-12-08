// Magpie v0.1.4952, plugins/usage/page.js: the measured speed and the lower bound
// for a session log. Keep the same thresholds as the original menu.
const ledFailed_ = (r) => !r.canceled && (r.failed || r.status >= 400);
const ledHeldShort_ = (w, from) => w < 1000 && from > 4 * w;
const ledSpan_ = (r) => {
  const think = r.reasoning > 0 ? r.reasoning : 0,
    fr = r.first_reasoning_ms > 0 ? r.first_reasoning_ms : 0,
    ft = r.first_text_ms > 0 ? r.first_text_ms : 0;
  const from = think && ft ? ft : r.ttft_ms;
  if (think && !fr) return ft ? { n: r.out - think, start: ft, from, think, answer: true } : null;
  if (think > r.out) return null;
  return { n: r.out, start: fr && fr < r.ttft_ms ? fr : r.ttft_ms, from, think };
};
const ledDecode = (r) => {
  if (
    ledFailed_(r) ||
    r.canceled ||
    (r.reasoning_hidden && !(r.first_text_ms > 0) && !(r.first_reasoning_ms > 0)) ||
    !(r.ttft_ms > 0)
  )
    return null;
  const s = ledSpan_(r);
  if (!s) return null;
  const n = s.n,
    w = r.ms - s.start,
    tail = r.ms - s.from;
  if (!(n > 0 && w >= 100 && n * 1000 <= 10000 * w)) return null;
  if (r.flow_ms > 0 && r.flow_ms * 4 < tail) return null;
  if (ledHeldShort_(w, s.start)) return null;
  if (
    s.think &&
    r.first_text_ms > 0 &&
    (r.out - s.think) * (r.first_text_ms - r.ttft_ms) > 20 * s.think * tail
  )
    return null;
  if (ledCodexTurn(r) && (w < LED_CODEX_WINDOW_MS || n < LED_CODEX_BODY)) return null;
  return { n, w, answer: !!s.answer };
};
const LED_CODEX_WINDOW_MS = 1000,
  LED_CODEX_BODY = 100;
const ledCodexTurn = (r) => r.source === 'log' && r.agent === 'codex' && r.ttft_ms > 0;
const ledRowSpeed = (r) => {
  const d = ledDecode(r);
  return d ? d.n / (d.w / 1000) : 0;
};
const LED_FLOOR_AGENTS = new Set(['claude', 'claude-desktop', 'codex']);
const ledWhole_ = (r) => r.out >= 1000 && r.ms >= 1000 && r.out * 1000 <= 10000 * r.ms;
const ledFloor_ = (r) => {
  if (ledFailed_(r) || r.canceled || ledRowSpeed(r)) return null;
  if (r.source !== 'log') {
    const n = r.out - (r.reasoning || 0),
      w = r.ms - r.ttft_ms;
    if (
      r.ttft_ms > 0 &&
      r.reasoning > 0 &&
      !(r.first_text_ms > 0) &&
      n >= LED_CODEX_BODY &&
      w >= LED_CODEX_WINDOW_MS &&
      n * 1000 <= 10000 * w &&
      !(r.flow_ms > 0 && r.flow_ms * 4 < w)
    )
      return { n, w, answer: true, gateway: true };
    return ledWhole_(r) ? { n: r.out, w: r.ms, gateway: true } : null;
  }
  if (!LED_FLOOR_AGENTS.has(r.agent)) return null;
  if (ledCodexTurn(r)) {
    const n = r.out - (r.reasoning || 0),
      w = r.ms - r.ttft_ms;
    if (r.reasoning > 0 && n >= LED_CODEX_BODY && w >= LED_CODEX_WINDOW_MS && n * 1000 <= 10000 * w)
      return { n, w, answer: true };
    return ledWhole_(r) ? { n: r.out, w: r.ms, turn: true } : null;
  }
  return ledWhole_(r) ? { n: r.out, w: r.ms } : null;
};
function speedLabel(row) {
  const speed = ledRowSpeed(row);
  if (speed) return String(Math.round(speed));
  const floor = ledFloor_(row);
  return floor ? '≥' + Math.round((floor.n * 1000) / floor.w) : '';
}
// Magpie usage ledger applies latency bands to total duration, in raw milliseconds.
function durationTone(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return 'missing';
  if (ms <= 10000) return 'fast';
  if (ms <= 30000) return 'slow';
  return 'long';
}
const positive = (value) => (Number.isFinite(value) && value > 0 ? value : 0);
function promptTokens(row) {
  return row ? positive(row.in) + positive(row.cache_read) + positive(row.cache_write) : 0;
}
function cacheHitRate(row) {
  const total = promptTokens(row);
  const read = row ? positive(row.cache_read) : 0;
  return total > 0 && read > 0 ? Number(((read / total) * 100).toFixed(1)) : null;
}
function cacheHitTone(pct) {
  if (!Number.isFinite(pct)) return 'missing';
  if (pct >= 95) return 'high';
  if (pct >= 85) return 'medium';
  return 'low';
}
function sample(rows) {
  let latest = null;
  let latestTime = -Infinity;
  for (const row of rows) {
    const time = new Date(row.t).getTime();
    if (!latest || time > latestTime) {
      latest = row;
      latestTime = Number.isFinite(time) ? time : -Infinity;
    }
  }
  return latest ? { row: latest, speed: speedLabel(latest), cacheHit: cacheHitRate(latest) } : null;
}
function modelOf(row) {
  return row?.served || row?.model || '';
}
function compactTime(ms) {
  return ms > 0 ? String(Number((ms / 1000).toFixed(ms < 1000 ? 3 : 1))) : '-';
}
function requestTime(value) {
  const date = new Date(value);
  if (value == null || !Number.isFinite(date.getTime())) return '-';
  const pad = (n) => String(n).padStart(2, '0');
  const day = [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()].map(pad).join(':');
  return day + ' ' + time;
}
export { sample, modelOf, compactTime, requestTime, durationTone, ledFailed_, speedLabel, promptTokens, cacheHitRate, cacheHitTone };

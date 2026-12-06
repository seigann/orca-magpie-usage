import { t } from './i18n.js';
const tokens = (x) => (x.input || 0) + (x.output || 0) + (x.cache_read || 0) + (x.cache_write || 0);
const pick = (obj, fields) =>
  Object.fromEntries(
    fields
      .split(' ')
      .filter((k) => obj[k] !== undefined)
      .map((k) => [k, obj[k]]),
  );

export function compactUsage(u) {
  const groups = (u.by?.model || []).map((m) => ({
    ...pick(m, 'id name calls cost'),
    tokens: tokens(m),
  }));
  const series = (u.series || []).map((p) => ({
    ...pick(p, 'time label calls cost'),
    tokens: tokens(p),
    by: {
      model: Object.fromEntries(
        Object.entries(p.by?.model || {}).map(([id, v]) => [id, pick(v, 'tokens calls cost')]),
      ),
    },
  }));
  const rows = (u.rows || []).slice(0, 30).map((r) => ({
    ...pick(
      r,
      't in out cache_read cache_write priced cost ms ttft_ms first_text_ms first_reasoning_ms reasoning reasoning_hidden flow_ms agent agentName source status canceled model served providerName',
    ),
    failed: Boolean(r.err),
  }));
  return {
    ...pick(u, 'bucket calls cost errors unpriced'),
    input: u.input || 0,
    output: u.output || 0,
    cacheRead: u.cache_read || 0,
    cacheWrite: u.cache_write || 0,
    timed: u.timed || 0,
    ttftMs: u.ttft_ms || 0,
    decodeMs: u.decode_ms || 0,
    decodeOut: u.decode_out || 0,
    decodeN: u.decode_n || 0,
    tokens: tokens(u),
    agents: (u.agents || []).map((a) => pick(a, 'id name')),
    groups: { model: groups },
    series,
    rows,
  };
}

export async function readResource(host, key, spec, signal, mode = 'auto') {
  if (!host.origin) throw Error(t('connection.setupHint'));
  const base = host.origin + '/v1/magpie/';
  async function request(path, timeoutMs = 10000) {
    let response;
    try {
      response = await fetch(base + path, {
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)]),
        headers: key ? { Authorization: 'Bearer ' + key } : {},
      });
    } catch (e) {
      if (signal.aborted) throw e;
      throw Error(t('error.connect', { url: host.origin }));
    }
    if (!response.ok)
      throw Error(
        response.status === 401 || response.status === 403
          ? t('error.access')
          : 'Magpie HTTP ' + response.status,
      );
    try {
      return await response.json();
    } catch (e) {
      if (signal.aborted) throw e;
      if (e?.name === 'TimeoutError') throw Error(t('error.connect', { url: host.origin }));
      throw Error(t(spec.kind === 'usage' ? 'error.ledger' : 'error.response'));
    }
  }
  if (spec.kind === 'usage') {
    const params = new URLSearchParams({
      period: spec.period,
      limit: String(spec.limit || 30),
    });
    if (spec.agent) params.set('agent', spec.agent);
    const usage = await request('usage/requests?' + params);
    if (!Array.isArray(usage?.rows)) throw Error(t('error.ledger'));
    return compactUsage(usage);
  }
  if (spec.kind === 'active') {
    const snapshot = await request('route-events/snapshot');
    if (!snapshot || (snapshot.routes !== undefined && !Array.isArray(snapshot.routes)))
      throw Error(t('error.response'));
    return (snapshot.routes || []).map((r) => pick(r, 'time agent provider model phase'));
  }
  // Magpie allows its quota report 12 seconds to collect provider readings.
  const quotas =
    mode === 'refresh' || mode === 'live' ? await request('quotas', 15000) : await request('quotas?kept=1');
  if (!Array.isArray(quotas?.data)) throw Error(t('error.response'));
  return quotas.data.map((q) => ({
    ...pick(q, 'name provider plan balance asOf readAt'),
    failed: Boolean(q.error || q.readError),
    retained: Boolean(q.asOf || q.readError || q.readDeferred),
    accountLabel:
      q.alias || (q.provider?.endsWith('/~keys') && q.user ? '••••' + q.user.slice(-4) : q.user || ''),
    windows: (q.windows || []).map((w) =>
      pick(w, 'name remaining limit resetsAt unlimited display text unit balance'),
    ),
  }));
}

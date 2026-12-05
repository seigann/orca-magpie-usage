import { t } from './i18n.js';
import { createHash } from 'node:crypto';
import { isIP } from 'node:net';

const defaultPort = 3425;
function connectionUrl(value, dashboard = false) {
  const errorKey = dashboard ? 'error.webUrl' : 'error.url';
  if (!value) return '';
  let url;
  try {
    url = new URL(value);
  } catch {
    throw Error(t(errorKey));
  }
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    (!dashboard && (url.search || url.hash))
  ) {
    throw Error(t(errorKey));
  }
  return dashboard ? url.href : url.href.replace(/\/+$/, '');
}
function candidate(environment) {
  const endpoints = environment.endpoints || [];
  const endpoint = endpoints.find((e) => e.id === environment.preferredEndpointId) || endpoints[0];
  if (endpoint?.kind !== 'websocket') return '';
  try {
    const url = new URL(endpoint.endpoint);
    const hostname = url.hostname.replace(/^\[|\]$/g, '');
    const isLoopback = /^(localhost\.?$|127\.|0\.0\.0\.0$|::1$|::$)/i.test(hostname);
    if (
      !['ws:', 'wss:'].includes(url.protocol) ||
      isLoopback ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    )
      return '';
    // A public relay hostname does not identify the machine running Magpie.
    if (!isIP(hostname) && hostname.includes('.') && !/\.(local|lan|internal|ts\.net)$/i.test(hostname))
      return '';
    return (url.protocol === 'wss:' ? 'https://' : 'http://') + url.hostname;
  } catch {
    return '';
  }
}
export function overrides(raw) {
  let rows;
  try {
    rows = JSON.parse(raw || '[]');
  } catch {
    throw Error(t('error.serverList'));
  }
  if (!Array.isArray(rows)) throw Error(t('error.serverList'));
  const seen = new Set();
  return rows.map((row) => {
    if (!row || typeof row.id !== 'string' || !row.id || seen.has(row.id))
      throw Error(t('error.serverList'));
    seen.add(row.id);
    return { id: row.id, url: connectionUrl(row.url), web: connectionUrl(row.web, true) };
  });
}
export function connections(environments, rows) {
  const sources = [
    { id: 'local', name: 'Local', base: 'http://127.0.0.1' },
    ...environments.map((e) => ({ id: e.id, name: e.name, base: candidate(e) })),
  ];
  const byId = new Map(rows.map((row) => [row.id, row]));
  return sources.map((s) => {
    const row = byId.get(s.id);
    const suggestedUrl = s.base ? s.base + ':' + defaultPort : '';
    return {
      id: s.id,
      name: s.name,
      suggestedUrl,
      origin: row?.url || suggestedUrl,
      web: row?.web || '',
    };
  });
}
export function secretName(h) {
  return (
    'gateway.' +
    createHash('sha256')
      .update(JSON.stringify([h.id, h.origin]))
      .digest('hex')
      .slice(0, 40)
  );
}

export function editedConnection(current, input) {
  const address = connectionUrl(input.url),
    web = connectionUrl(input.web, true);
  // Keep following the paired host when its suggested endpoint was accepted.
  const url = address === current.suggestedUrl ? '' : address;
  const origin = url || current.suggestedUrl;
  if (!origin) throw Error(t('connection.setupHint'));
  if (typeof input.key !== 'string' || /[\r\n]/.test(input.key)) throw Error(t('error.invalidKey'));
  return { ...current, origin, url, web };
}

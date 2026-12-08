import { t } from './i18n.js';
import { sample, modelOf, compactTime, requestTime, promptTokens } from './readings.js';

export const DEFAULT_STATUS_METRICS = {
  speed: true,
  latency: true,
  cacheHit: true,
};

export function statusMetrics(settings = {}) {
  return {
    speed: settings?.statusShowSpeed !== false,
    latency: settings?.statusShowLatency !== false,
    cacheHit: settings?.statusShowCacheHit !== false,
  };
}

export function statusReading(hostName, rows, options = DEFAULT_STATUS_METRICS) {
  const show = { ...DEFAULT_STATUS_METRICS, ...options };
  const measurement = sample(rows);
  if (!measurement) return { text: hostName + t('statusBar.empty'), tooltip: t('action.openMonitor') };
  const { row, speed, cacheHit } = measurement;
  const model = modelOf(row) || '-';
  const leaf = model.split('/').filter(Boolean).pop() || model;
  const shortModel = leaf.length > 26 ? leaf.slice(0, 13) + '…' + leaf.slice(-12) : leaf;
  const estimate = row.source === 'log' ? '≈' : '';
  const first = compactTime(row.ttft_ms),
    total = compactTime(row.ms);
  let latency = '-/-';
  if (total !== '-') latency = (first === '-' ? '-/' + estimate : estimate + first + '/') + total + 's';
  else if (first !== '-') latency = estimate + first + 's/-';
  const rate = (speed || '-') + t('unit.tokenRate');
  const cache = cacheHit != null ? cacheHit + '%' : '-';
  const describe = (time) => (time === '-' ? t('statusBar.noReading') : estimate + time + t('unit.seconds'));
  const hasPrompt = promptTokens(row) > 0;
  const textParts = [hostName, shortModel];
  const tooltipParts = [hostName, model];
  if (show.speed) {
    textParts.push(rate);
    tooltipParts.push(speed ? t('statusBar.rate') + rate : t('statusBar.noRate'));
  }
  if (show.latency) {
    textParts.push(t('statusBar.latency') + latency);
    tooltipParts.push(t('latency.first') + describe(first), t('latency.total') + describe(total));
  }
  if (show.cacheHit) {
    textParts.push(t('statusBar.cacheHit') + cache);
    tooltipParts.push(
      cacheHit != null
        ? t('statusBar.cacheHitRate') + cache
        : hasPrompt
          ? t('statusBar.noCacheHit')
          : t('statusBar.cacheHitRate') + t('statusBar.noReading'),
    );
  }
  tooltipParts.push(t('statusBar.requestTime') + requestTime(row.t));
  return {
    text: textParts.join(' · '),
    tooltip: tooltipParts.join(' · '),
  };
}

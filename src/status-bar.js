import { t } from './i18n.js';
import { sample, modelOf, compactTime, requestTime } from './readings.js';

export function statusReading(hostName, rows) {
  const measurement = sample(rows);
  if (!measurement) return { text: hostName + t('statusBar.empty'), tooltip: t('action.openMonitor') };
  const { row, speed } = measurement;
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
  const describe = (time) => (time === '-' ? t('statusBar.noReading') : estimate + time + t('unit.seconds'));
  return {
    text: [hostName, shortModel, rate, t('statusBar.latency') + latency].join(' · '),
    tooltip: [
      hostName,
      model,
      speed ? t('statusBar.rate') + rate : t('statusBar.noRate'),
      t('latency.first') + describe(first),
      t('latency.total') + describe(total),
      t('statusBar.requestTime') + requestTime(row.t),
    ].join(' · '),
  };
}

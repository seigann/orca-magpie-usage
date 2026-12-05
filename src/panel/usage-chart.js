import { t } from '../i18n.js';
import { $, el, empty, money, short, periodNames } from './dom.js';

// Magpie timestamps carry the offset of each bucket, including across DST.
export function bucketClock(point, bucket) {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}):\d{2}(?:\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(point.time);
  if (!match) return { axis: point.label || '—', detail: point.label || '—' };
  const [, date, time, offset] = match;
  return {
    axis: bucket === 'hour' ? time : date.slice(5),
    detail: date + ' ' + time + ' UTC' + (offset === 'Z' ? '' : offset),
  };
}

const otherModels = Symbol('other models');

// The gateway includes every model in the total but caps per-bucket breakdowns.
export function chartBands(models, points, metric) {
  const totals = new Map();
  const remainders = [];
  for (const point of points) {
    let identified = 0;
    for (const [id, part] of Object.entries(point.by?.model || {})) {
      const amount = part[metric] || 0;
      totals.set(id, (totals.get(id) || 0) + amount);
      identified += amount;
    }
    const total = point[metric] || 0;
    const difference = total - identified;
    // Summing fractional costs in a different order can leave a rounding residue.
    remainders.push(difference > Math.abs(total) * Number.EPSILON * 32 ? difference : 0);
  }
  const names = new Map(models.map((model) => [model.id, model.name || model.id]));
  const bands = Array.from(totals, ([id, value]) => ({ id, name: names.get(id) || id, value }));
  const remainder = remainders.reduce((sum, value) => sum + value, 0);
  if (remainder) bands.push({ id: otherModels, name: t('chart.other'), value: remainder });
  bands.sort((a, b) => b.value - a.value);
  return { bands, remainders };
}

export function chartScale(peak, metric) {
  if (!(peak > 0)) return 4;
  if (metric === 'cost') {
    const target = Math.max(peak, 0.004);
    const power = 10 ** Math.floor(Math.log10(target / 4));
    return 4 * power * ([1, 2, 2.5, 5, 10].find((m) => 4 * m * power >= target) || 10);
  }
  const target = Math.max(peak, 4);
  const power = 10 ** Math.floor(Math.log10(target / 4));
  const steps = power === 1 ? [1, 2, 3, 5, 10] : [1, 2, 2.5, 5, 10];
  return 4 * power * (steps.find((m) => 4 * m * power >= target) || 10);
}

export function barTitle(detail, name, value, metric, costFormatter = money) {
  const reading =
    metric === 'cost'
      ? costFormatter(value)
      : metric === 'calls'
        ? t('requests.count', { n: short(value) })
        : short(value) + ' ' + t('metric.tokens');
  return detail + ' · ' + name + ' · ' + reading;
}

export function createUsageChart() {
  let usage,
    shownPeriod = 'today',
    problem = '';
  let metric = 'tokens';
  let showAllModels = false;
  const metricNames = { tokens: 'metric.tokens', cost: 'metric.cost', calls: 'metric.requests' };
  $('metrics').onclick = (event) => {
    const button = event.target.closest('[data-metric]');
    if (!button) return;
    metric = button.dataset.metric;
    drawChart();
  };
  function drawChart() {
    const points = usage?.series || [];
    const models = usage?.groups.model || [];
    const colors = [
      '#aab6ff',
      '#79d2ec',
      '#85dfb2',
      '#f4cd74',
      '#f3a9cf',
      '#c8b0ef',
      '#90b5cb',
      '#d69d86',
    ];
    const colorById = new Map(models.map((m, i) => [m.id, colors[i % colors.length]]));
    const { bands, remainders } = chartBands(models, points, metric);
    for (const band of bands) {
      if (!colorById.has(band.id)) colorById.set(band.id, colors[colorById.size % colors.length]);
    }
    colorById.set(otherModels, '#9a9da7');
    const format = metric === 'cost' ? money : short;
    for (const button of $('metrics').children) {
      button.setAttribute('aria-pressed', String(button.dataset.metric === metric));
    }
    // Full-period model totals also identify models folded into the chart's Other segment.
    const ranking = [...models].sort((a, b) => (b[metric] || 0) - (a[metric] || 0));
    const defaultLegendSize = 2;
    const legend = (showAllModels ? ranking : ranking.slice(0, defaultLegendSize)).map((band) => {
      const entry = el('div', 'legend-item');
      entry.style.setProperty('--series-color', colorById.get(band.id));
      entry.append(
        el('span', 'rank-name', band.name || band.id),
        el('b', '', format(band[metric] || 0)),
      );
      return entry;
    });
    if (ranking.length > defaultLegendSize) {
      const toggle = el(
        'button',
        'model-more',
        showAllModels ? t('action.collapse') : t('chart.moreModels', { n: ranking.length - defaultLegendSize }),
      );
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', String(showAllModels));
      toggle.onclick = () => {
        showAllModels = !showAllModels;
        drawChart();
        $('ranking').querySelector('button')?.focus({ preventScroll: true });
      };
      legend.push(toggle);
    }
    const other = bands.find((band) => band.id === otherModels);
    if (other) {
      const key = el('small', 'chart-other', t('chart.grouped', { value: format(other.value) }));
      key.style.setProperty('--series-color', colorById.get(otherModels));
      legend.unshift(key);
    }
    $('ranking').replaceChildren(...legend);
    if (!points?.length) {
      empty($('plot'), problem || (usage ? t('chart.empty') : t('common.loading')));
      return;
    }
    const ns = 'http://www.w3.org/2000/svg',
      svg = document.createElementNS(ns, 'svg');
    const width = 390,
      left = 41,
      right = 5,
      top = 10,
      bottom = 95,
      step = (width - left - right) / points.length;
    svg.setAttribute('viewBox', '0 0 390 115');
    svg.setAttribute('role', 'img');
    svg.setAttribute(
      'aria-label',
      t('chart.accessibleName', {
        period: t(periodNames[shownPeriod]),
        metric: t(metricNames[metric]),
      }),
    );
    const peak = Math.max(0, ...points.map((p) => p[metric] || 0));
    const scale = chartScale(peak, metric);
    function shape(tag, attrs, text, parent = svg) {
      const e = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      if (text !== undefined) e.textContent = text;
      parent.append(e);
      return e;
    }
    const costFormatter = scale / 4 < 0.01 ? (v) => '$' + Number(v).toFixed(3) : money;
    const label = metric === 'cost' ? costFormatter : short;
    for (let i = 0; i <= 4; i++) {
      const y = bottom - ((bottom - top) * i) / 4;
      shape('line', { x1: left, x2: width - right, y1: y, y2: y });
      shape('text', { x: left - 6, y: y + 3, 'text-anchor': 'end' }, label((scale * i) / 4));
    }
    points.forEach((p, i) => {
      const x = left + step * (i + 0.5);
      const stamp = bucketClock(p, usage.bucket);
      if (i % Math.ceil(points.length / 6) === 0)
        shape('text', { x, y: 109, 'text-anchor': 'middle' }, stamp.axis);
      let y = bottom;
      for (const band of bands) {
        const value = band.id === otherModels ? remainders[i] : p.by?.model?.[band.id]?.[metric] || 0;
        if (!value) continue;
        const height = ((bottom - top) * value) / scale;
        y -= height;
        const bar = shape('rect', {
          x: x - step * 0.34,
          width: step * 0.68,
          y,
          height,
          fill: colorById.get(band.id),
        });
        shape('title', {}, barTitle(stamp.detail, band.name, value, metric, costFormatter), bar);
      }
    });
    $('plot').replaceChildren(svg);
  }
  return (data, period, error, resetLegend) => {
    if (resetLegend) showAllModels = false;
    usage = data;
    shownPeriod = period;
    problem = error;
    drawChart();
  };
}

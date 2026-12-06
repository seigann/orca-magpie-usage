import { t, locale } from '../i18n.js';
import { $, el, empty } from './dom.js';
import {
  isQuotaPercent,
  clampPercent,
  accountNameOf,
  periodLabelOf,
  prioritizeQuotaAccounts,
  prioritizeQuotaGroups,
  selectCollapsedWindows,
} from '../quota-helpers.js';
export function createQuotaView() {
  const defaultQuotaCount = 3;
  let showAllQuotas = false;
  let selected, quota;
  const resetClock = new Intl.DateTimeFormat(locale, {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'shortOffset',
  });
  function resetDate(at) {
    const parts = Object.fromEntries(resetClock.formatToParts(at).map((p) => [p.type, p.value]));
    return (
      parts.year +
      '-' +
      parts.month +
      '-' +
      parts.day +
      ' ' +
      parts.hour +
      ':' +
      parts.minute +
      ':' +
      parts.second +
      ' ' +
      parts.timeZoneName
    );
  }
  function resetCountdown(remainingMs) {
    if (remainingMs <= 0) return t('reset.due');
    const hours = Math.floor(remainingMs / 3600000);
    if (remainingMs < 60000) return t('reset.underMinute');
    if (hours < 1) return t('reset.minutes', { n: Math.floor(remainingMs / 60000) });
    if (hours < 24) return t('reset.hours', { n: hours });
    const days = Math.floor(hours / 24),
      extraHours = hours % 24;
    return extraHours
      ? t('reset.daysHours', { days, hours: extraHours })
      : t('reset.days', { days });
  }
  function quotaReset(w) {
    const at = Date.parse(w.resetsAt);
    if (!Number.isFinite(at)) return null;
    const date = new Date(at);
    const formatted = resetDate(at);
    const time = el('time', 'quota-reset', t('reset.at', { time: formatted.slice(0, 16) }));
    const countdown = el(
      'span',
      'quota-countdown',
      t('reset.countdown', { remaining: resetCountdown(at - Date.now()) }),
    );
    countdown.dataset.resetsAt = String(at);
    time.append(countdown);
    time.dateTime = date.toISOString();
    time.title = formatted;
    return time;
  }
  function quotaWindow(name, w) {
    const row = el('div', 'quota-window');
    const period = periodLabelOf(w) || t('quota.window');
    const header = el('div', 'quota-window-heading');
    header.append(el('span', 'quota-period', period));
    row.append(header);
    let remaining = Infinity;
    if (isQuotaPercent(w)) {
      const pct = clampPercent(w.remaining);
      remaining = pct;
      const label = t('quota.percent', { pct: Number(pct.toFixed(1)) });
      row.dataset.level = pct <= 10 ? 'critical' : pct <= 25 ? 'low' : 'normal';
      header.append(el('b', 'quota-percent', label));
      const meter = el('meter', 'quota-meter');
      meter.min = 0;
      meter.max = 100;
      meter.value = pct;
      meter.setAttribute('aria-label', t('quota.meterLabel', { name, period }));
      meter.setAttribute('aria-valuetext', label);
      row.append(meter);
    } else {
      const value = w.unlimited
        ? t('quota.unlimited')
        : w.balance != null
          ? [w.balance, w.unit].filter((v) => v != null).join(' ')
          : w.display;
      if (value != null && String(value).trim() !== '' && String(value).trim().toLowerCase() !== 'unknown')
        header.append(el('b', 'quota-value', value));
      else if (!w.resetsAt && !Number.isFinite(w.limit)) return null;
    }
    const detail = el('div', 'quota-window-detail');
    if (Number.isFinite(w.limit)) {
      detail.append(
        el(
          'span',
          '',
          t('quota.limit', { value: [w.limit, w.unit].filter((v) => v != null).join(' ') }),
        ),
      );
    }
    const reset = quotaReset(w);
    if (reset) detail.append(reset);
    if (detail.childElementCount) row.append(detail);
    return { node: row, remaining };
  }
  function quotaCard(account, windows) {
    const name = accountNameOf(account);
    const card = el('div', 'quota-card');
    const label = el('strong', 'quota-account', name);
    label.title = name;
    const shown = (showAllQuotas ? windows : selectCollapsedWindows(windows, 3)).map((item) => item.node);
    const firstWindow = shown[0];
    const header =
      firstWindow?.querySelector('.quota-window-heading') || el('div', 'quota-window-heading');
    header.prepend(label);
    if (!firstWindow) card.append(header);
    card.append(...shown);

    if (account.balance != null && account.balance !== '') {
      const wallet = el('span', 'quota-wallet', t('quota.balance', { value: account.balance }));
      const detail = firstWindow?.querySelector('.quota-window-detail');
      (detail || header).append(wallet);
    }
    const hasReading = windows.length > 0 || (account.balance != null && account.balance !== '');
    if (!hasReading) {
      card.append(el('small', 'quota-note', account.failed ? t('error.read') : t('quota.noReading')));
    } else if (account.retained || account.failed || quota.error) {
      card.append(el('small', 'quota-note', t('quota.previousReading')));
    }
    const readAt = account.asOf || account.readAt;
    if (readAt) {
      const parsed = Date.parse(readAt);
      label.title += t('quota.lastReading') + (Number.isFinite(parsed) ? resetDate(parsed) : readAt);
    }
    return card;
  }
  function drawQuotas() {
    const accounts = quota?.data || [];
    const groups = new Map();
    for (const account of accounts) {
      const key = JSON.stringify([account.provider, account.name]);
      if (!groups.has(key)) groups.set(key, []);
      const name = accountNameOf(account);
      const windows = (account.windows || []).map((w) => quotaWindow(name, w)).filter(Boolean);
      const minRemaining = windows.reduce((low, w) => Math.min(low, w.remaining), Infinity);
      groups.get(key).push({ account, windows, minRemaining });
    }
    const toggle = $('quota-toggle');

    const hasDetails =
      groups.size > defaultQuotaCount ||
      [...groups.values()].some((group) => group.some((item) => item.windows.length > 3));
    if (!hasDetails) showAllQuotas = false;
    toggle.hidden = !hasDetails;
    toggle.textContent = showAllQuotas ? t('action.collapse') : t('action.details');
    toggle.setAttribute('aria-expanded', String(showAllQuotas));
    if (!accounts.length) {
      empty(
        $('quotas'),
        quota?.error ||
          (!selected ? t('host.addFirst') : quota?.data ? t('quota.empty') : t('common.loading')),
      );
      return;
    }
    const orderedGroups = prioritizeQuotaGroups(
      [...groups.values()].map((items) => {
        const sortedItems = prioritizeQuotaAccounts(items);
        const minRemaining = sortedItems.reduce((low, item) => Math.min(low, item.minRemaining), Infinity);
        return { items: sortedItems, minRemaining };
      }),
    );
    const sections = [];
    for (const { items: group } of orderedGroups) {
      if (!showAllQuotas && sections.length === defaultQuotaCount) break;
      const first = group[0].account;
      const box = el('div', 'quota-group'),
        head = el('div', 'quota-group-heading');
      const provider = first.name || first.provider || t('quota.account');
      head.append(
        el('strong', '', first.provider?.endsWith('/~keys') ? t('quota.gateway') + provider : provider),
      );
      if (group.length > 1 || first.plan)
        head.append(
          el('small', '', group.length > 1 ? t('quota.accounts', { n: group.length }) : first.plan),
        );
      box.append(head, ...group.map((item) => quotaCard(item.account, item.windows)));
      sections.push(box);
    }
    $('quotas').replaceChildren(...sections);
  }
  $('quota-toggle').onclick = () => {
    showAllQuotas = !showAllQuotas;
    drawQuotas();
  };
  function tickCountdowns() {
    for (const node of $('quotas').querySelectorAll('.quota-countdown[data-resets-at]')) {
      const at = Number(node.dataset.resetsAt);
      if (Number.isFinite(at)) {
        node.textContent = t('reset.countdown', { remaining: resetCountdown(at - Date.now()) });
      }
    }
  }
  const render = (next, host) => {
    if (selected !== host) showAllQuotas = false;
    quota = next;
    selected = host;
    drawQuotas();
  };
  render.tickCountdowns = tickCountdowns;
  return render;
}

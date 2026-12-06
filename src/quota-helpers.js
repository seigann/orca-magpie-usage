import { t } from './i18n.js';

export const LOW_QUOTA_THRESHOLD = 25;

export function isQuotaPercent(w) {
  return Boolean(w) && !w.unlimited && !w.text && w.balance == null && Number.isFinite(w.remaining);
}

export function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

export function accountNameOf(account) {
  return account?.accountLabel || account?.name || account?.provider || t('quota.account');
}

export function periodLabelOf(w) {
  return (
    {
      '7 days': t('window.sevenDays'),
      Month: t('window.month'),
      Weekly: t('window.week'),
      '5 hours': t('window.fiveHours'),
    }[w?.name] ||
    w?.name ||
    ''
  );
}

export function prioritizeQuotaAccounts(items) {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const aLow = a.item.minRemaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.item.minRemaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.item.minRemaining !== b.item.minRemaining) {
        return a.item.minRemaining - b.item.minRemaining;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}

export function prioritizeQuotaGroups(groups) {
  return groups
    .map((group, index) => ({ group, index }))
    .sort((a, b) => {
      const aLow = a.group.minRemaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.group.minRemaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.group.minRemaining !== b.group.minRemaining) {
        return a.group.minRemaining - b.group.minRemaining;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.group);
}

export function selectCollapsedWindows(windows, limit = 3) {
  if (windows.length <= limit) return windows;
  const prioritized = windows
    .map((entry, index) => ({ entry, index }))
    .sort((a, b) => {
      const aLow = a.entry.remaining <= LOW_QUOTA_THRESHOLD;
      const bLow = b.entry.remaining <= LOW_QUOTA_THRESHOLD;
      if (aLow !== bLow) return aLow ? -1 : 1;
      if (aLow && a.entry.remaining !== b.entry.remaining) {
        return a.entry.remaining - b.entry.remaining;
      }
      return a.index - b.index;
    });
  return prioritized.slice(0, limit).map((item) => item.entry);
}

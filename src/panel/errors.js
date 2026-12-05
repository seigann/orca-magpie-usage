import { t } from '../i18n.js';

const primaryKinds = ['usage', 'quota', 'active'];
const allKinds = ['usage', 'quota', 'active', 'status'];

function resourceLabel(kind) {
  return (
    {
      usage: t('usage.heading'),
      quota: t('resource.quota'),
      active: t('resource.active'),
      status: t('resource.status'),
    }[kind] || kind
  );
}

export function formatResourceErrors(entries) {
  const active = entries.filter(([, message]) => message);
  if (!active.length) return '';
  const grouped = new Map();
  for (const [kind, message] of active) {
    if (!grouped.has(message)) grouped.set(message, []);
    grouped.get(message).push(kind);
  }
  const hasAllPrimary = primaryKinds.every((kind) => active.some(([k]) => k === kind));
  if (grouped.size === 1 && hasAllPrimary) return active[0][1];
  const sep = t('error.separator');
  return Array.from(grouped, ([error, kinds]) =>
    t('error.resource', { resource: kinds.map(resourceLabel).join(sep), error }),
  ).join(' · ');
}

export function panelErrorLayout({ host, configError = '', topError = '', state = {} }) {
  if (!host) {
    return {
      emptyState: {
        message: configError || t('host.addFirst'),
        canRetry: false,
        canConfigure: false,
      },
      banner: '',
    };
  }
  if (!host.origin) {
    return {
      emptyState: {
        message: t('connection.setupHint'),
        canRetry: false,
        canConfigure: true,
      },
      banner: configError,
    };
  }
  const hasUsage = state.usage?.data !== undefined;
  const hasQuota = state.quota?.data !== undefined;
  const hasData = hasUsage || hasQuota;
  const allEntries = allKinds.filter((k) => state[k]?.error).map((k) => [k, state[k].error]);
  const allFailed = Boolean(state.usage?.error && state.quota?.error);
  if (!hasData && (topError || allFailed)) {
    const message = topError || formatResourceErrors(allEntries);
    return {
      emptyState: {
        message,
        canRetry: true,
        canConfigure: true,
      },
      banner: configError,
    };
  }
  // Errors without a data-backed section render in place inside their own card/chart.
  const bannerEntries = allEntries.filter(([kind]) => {
    if (kind === 'usage') return hasUsage;
    if (kind === 'quota') return hasQuota;
    return true;
  });
  const resourceBanner = formatResourceErrors(bannerEntries);
  const banner = [topError, resourceBanner, configError].filter(Boolean).join(' · ');
  return { emptyState: null, banner };
}

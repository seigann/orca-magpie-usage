import { locale, normalizeLocale, setLocale, t } from '../i18n.js';

export function bindPanelLanguage(document) {
  const labels = [];
  for (const attribute of ['textContent', 'title', 'aria-label', 'placeholder']) {
    const marker = attribute === 'textContent' ? 'data-i18n' : 'data-i18n-' + attribute;
    for (const element of document.querySelectorAll('[' + marker + ']')) {
      labels.push({ element, attribute, key: element.getAttribute(marker) });
    }
  }
  let rendered;
  return (hostLocale) => {
    if (rendered === normalizeLocale(hostLocale)) return false;
    setLocale(hostLocale);
    rendered = locale;
    document.documentElement.lang = locale;
    for (const { element, attribute, key } of labels) {
      if (attribute === 'textContent') element.textContent = t(key);
      else element.setAttribute(attribute, t(key));
    }
    document.querySelector('.sync-group').dataset.widthLabel = t('refresh.updated', { time: '00:00:00' });
    return true;
  };
}

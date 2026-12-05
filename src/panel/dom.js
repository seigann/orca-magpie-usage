const $ = (id) => document.getElementById(id);
const periodNames = { today: 'period.today', '7d': 'period.week', '30d': 'period.month' };
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
const short = (n) =>
  Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const money = (n) => '$' + Number(n).toFixed(2);
function empty(box, text) {
  box.replaceChildren(el('div', 'empty', text));
}
const agentNames = new Map([
  ['agy', 'Antigravity CLI'],
  ['agy-cli', 'Antigravity CLI'],
  ['codex', 'Codex'],
  ['claude', 'Claude Code'],
  ['opencode', 'OpenCode'],
  ['gemini', 'Gemini CLI'],
]);

export { $, el, empty, short, money, periodNames, agentNames };

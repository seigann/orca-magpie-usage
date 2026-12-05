import { t } from '../i18n.js';
import { $, el } from './dom.js';

export function createPicker(id, onSelect, onOpen) {
  const button = $(id),
    menu = $(id + '-menu'),
    root = button.parentElement;
  let value;
  function close(restoreFocus = false) {
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (restoreFocus) button.focus();
  }
  function open() {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    menu.querySelector('[aria-checked="true"]')?.focus();
    onOpen?.();
  }
  function update(items, selected) {
    value = selected;
    const label = items.find(([key]) => key === selected)?.[1] || selected;
    button.firstElementChild.textContent = label;
    button.setAttribute('aria-label', button.title + t('picker.separator') + label);
    const focused = menu.contains(document.activeElement) ? document.activeElement.value : null;
    const signature = JSON.stringify([items, selected]);
    if (signature === menu.dataset.signature) return;
    menu.dataset.signature = signature;
    menu.replaceChildren(
      ...items.map(([key, name]) => {
        const option = el('button', 'filter-option', name);
        option.type = 'button';
        option.value = key;
        option.tabIndex = -1;
        option.setAttribute('role', 'menuitemradio');
        option.setAttribute('aria-checked', String(key === selected));
        return option;
      }),
    );
    if (focused !== null)
      ([...menu.children].find((o) => o.value === focused) || menu.firstElementChild)?.focus();
  }
  button.onclick = () => (menu.hidden ? open() : close(true));
  menu.onclick = (event) => {
    const option = event.target.closest('.filter-option');
    if (!option) return;
    const next = option.value;
    close(true);
    if (value !== next) onSelect(next);
  };
  root.onkeydown = (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      event.preventDefault();
      event.stopPropagation();
      close(true);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (menu.hidden) {
      open();
      return;
    }
    const options = [...menu.children],
      i = options.indexOf(document.activeElement);
    if (!options.length) return;
    const index = {
      ArrowDown: (i + 1) % options.length,
      ArrowUp: i <= 0 ? options.length - 1 : i - 1,
      Home: 0,
      End: options.length - 1,
    }[event.key];
    options[index]?.focus();
  };
  root.onfocusout = (event) => {
    if (event.relatedTarget && !root.contains(event.relatedTarget)) close();
  };
  document.addEventListener('pointerdown', (event) => {
    if (!menu.hidden && !root.contains(event.target)) close();
  });
  return { update, close };
}

/**
 * Accessible tabs (WAI-ARIA tabs pattern) for [data-tabs] containers.
 * Arrow keys move between tabs, Home/End jump to the first/last; selection follows focus.
 * Without this script every panel stays visible.
 */
function initTabs(root: HTMLElement): void {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-tab-panel]')];
  if (tabs.length === 0 || tabs.length !== panels.length) return;

  panels.forEach((panel, i) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', panel.dataset.labelledby ?? '');
    panel.tabIndex = 0;
    panel.hidden = i !== 0;
    panel.querySelectorAll<HTMLElement>('li').forEach((li, n) => li.style.setProperty('--i', String(n)));
  });

  const select = (index: number, focus: boolean) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
      panels[i].classList.toggle('is-entering', selected);
    });
    if (focus) tabs[index].focus();
    tabs[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i, false));
    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const keys: Record<string, number> = {
        ArrowDown: i === last ? 0 : i + 1,
        ArrowRight: i === last ? 0 : i + 1,
        ArrowUp: i === 0 ? last : i - 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      select(keys[event.key], true);
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(initTabs);

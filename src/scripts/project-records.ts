document.querySelectorAll<HTMLElement>('[data-project-records]').forEach(root => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-record-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-record-panel]')];
  const status = root.querySelector<HTMLElement>('[data-record-status]');
  let selected = 0;

  function select(index: number, focus = false, announce = false) {
    selected = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === selected));
      tab.tabIndex = i === selected ? 0 : -1;
      panels[i].hidden = i !== selected;
    });
    if (focus) tabs[selected].focus();
    if (status) status.textContent = announce ? `Project ${selected + 1} of ${tabs.length}: ${panels[selected].querySelector('h2')?.textContent}` : '';
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const destinations: Record<string, number> = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in destinations)) return;
      event.preventDefault();
      select(destinations[event.key], true);
    });
  });
  root.querySelector('[data-record-next]')?.addEventListener('click', () => select(selected + 1, false, true));
});

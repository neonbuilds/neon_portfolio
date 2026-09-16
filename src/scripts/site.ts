const themeButtons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
function refreshThemeButtons() {
  const night = document.documentElement.dataset.theme === 'night';
  themeButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(night));
    button.setAttribute('aria-label', night ? 'Switch to day mode' : 'Switch to night mode');
    button.querySelector<HTMLElement>('[data-theme-label]')!.textContent = night ? 'Night shift' : 'Day shift';
  });
}
refreshThemeButtons();
themeButtons.forEach(button => button.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'night' ? 'day' : 'night';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('neon-theme', theme); } catch { /* The switch still works without storage. */ }
  refreshThemeButtons();
}));
const toggle = document.getElementById('mobile-menu-toggle');
const menu = document.getElementById('mobile-menu');
function closeMenu() {
  if (menu) menu.hidden = true;
  toggle?.setAttribute('aria-expanded', 'false');
  toggle?.setAttribute('aria-label', 'Open navigation');
}
toggle?.addEventListener('click', () => {
  if (!menu) return;
  menu.hidden = !menu.hidden;
  toggle.setAttribute('aria-expanded', String(!menu.hidden));
  toggle.setAttribute('aria-label', menu.hidden ? 'Open navigation' : 'Close navigation');
});
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); }
});
window.matchMedia('(min-width: 1000px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

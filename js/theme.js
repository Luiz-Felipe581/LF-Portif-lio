(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const icon = document.querySelector('.theme-icon');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  let savedTheme = null;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch (_) {}
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  const initialTheme = savedTheme || preferred;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (icon) icon.textContent = theme === 'dark' ? '☼' : '☾';
    if (button) button.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#101014' : '#f8f7fc');
  }

  applyTheme(initialTheme);
  button?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
  });
})();

// Local boot script for musicstudio (CSP: script-src 'self').
// Kept out of index.html because the studio's CSP blocks inline scripts.
(function () {
  // Some bundled audio libraries expect a global object.
  if (typeof global === 'undefined') {
    window.global = window;
  }

  // Resolve the theme before first paint: the suite preference if there is
  // one, otherwise the OS. Mirrors applyTheme() in shared/chrome, so the
  // header never flashes the wrong accent on load.
  try {
    var stored = localStorage.getItem('studio:theme');
    var theme = stored === 'dark' || stored === 'light'
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('dark-theme', theme === 'dark');
    root.style.colorScheme = theme;
    var size = localStorage.getItem('studio:font-size');
    if (size === 'small' || size === 'large') root.setAttribute('data-font-size', size);
    else root.removeAttribute('data-font-size');
  } catch (e) { /* storage blocked: keep the markup's own default */ }
})();

// Resolve the Saga portal theme before first paint. No inline script, so strict CSP holds.
(function () {
  try {
    var t = localStorage.getItem('saga:theme');
    if (t !== 'light' && t !== 'dark') {
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.colorScheme = t;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

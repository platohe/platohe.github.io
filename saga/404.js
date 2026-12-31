/*
 * Static-host 404 forwarder for sub-path hosting.
 * When a host serves this page for a missing path, forward to the saga root
 * (or to the tool directory with its hash route kept) instead of showing an error.
 */
(function () {
  var tools = ['approval-link', 'letter-signing', 'status-page', 'review-panel', 'feedback-360', 'access-review', 'asset-confirmation', 'translation-review', 'meeting-commitments'];
  var path = window.location.pathname;
  for (var i = 0; i < tools.length; i += 1) {
    var marker = '/' + tools[i];
    var at = path.indexOf(marker);
    if (at >= 0) {
      var prefix = path.slice(0, at);
      var rest = path.slice(at + marker.length);
      var hash = window.location.hash || '';
      if (!hash && rest && rest !== '/') hash = '#/' + rest.replace(/^\/+/, '');
      window.location.replace(prefix + marker + '/' + hash);
      return;
    }
  }
  // Unknown path: send the reader to the portal one level up.
  var dir = path.replace(/\/[^/]*$/, '/');
  window.location.replace(dir + 'index.html');
})();

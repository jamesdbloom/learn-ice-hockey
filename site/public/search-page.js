/* Extracted from src/pages/search.astro.
 *
 * A file rather than an inline script because the production CSP is
 * script-src 'self' with no 'unsafe-inline' (infra/locals.tf). Inline
 * scripts are silently blocked in production and work fine locally,
 * because the policy is a CloudFront response header.
 */
window.addEventListener('DOMContentLoaded', function () {
  if (typeof PagefindUI === 'undefined') return;

  new PagefindUI({
    element: '#search',
    showSubResults: true,
    showImages: false,
    pageSize: 8,
    resetStyles: false,
  });

  var params = new URLSearchParams(window.location.search);
  var q = params.get('q');
  var input = document.querySelector('#search input');
  if (input) {
    if (q) {
      input.value = q;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    input.focus();
  }

  // Pagefind's result count ("41 results for icing") is a plain <p> that it
  // rebuilds as the reader types, so a screen reader is never told results
  // arrived. Copy it into a stable polite live region, debounced so typing a
  // word announces once rather than once per keystroke.
  var status = document.getElementById('search-status');
  var root = document.getElementById('search');
  if (status && root && 'MutationObserver' in window) {
    var timer = null;
    var last = '';
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var msg = root.querySelector('.pagefind-ui__message');
        var text = msg ? msg.textContent.trim() : '';
        if (text !== last) {
          last = text;
          status.textContent = text;
        }
      }, 600);
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }
});

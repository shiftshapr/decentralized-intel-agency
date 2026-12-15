// Canopi web embed for the DIA site (one embed instance for the whole site).
// The instance's community, allowed domains and page rules live in canopi.live admin, not here:
// the sidebar opens in the instance's community, and a visitor who signs in or signs up there is
// joined to it when the community is open and has no terms to accept. Pages outside the instance's
// page rules show nothing. ?discuss=1 opens the sidebar on load.
(function () {
  var CANOPI_ID = '44a9e46e-4fd9-4853-86e2-fd3f6d0e9fe8';
  if (!CANOPI_ID) return;
  var s = document.createElement('script');
  s.src = 'https://api.canopi.live/embed/v1.js';
  s.async = true;
  s.setAttribute('data-canopi-id', CANOPI_ID);
  s.setAttribute('data-canopi-theme', 'dark');
  s.setAttribute('data-canopi-auto-open', 'discuss');
  document.head.appendChild(s);

  // Any [data-canopi-open] link opens the sidebar on this page instead of leaving the site.
  // If the embed has not loaded (blocked, or this page is outside its rules), the link works as a link.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-canopi-open]') : null;
    if (!a) return;
    var api = window.CanopiEmbed;
    if (!api || typeof api.openSidebar !== 'function') return;
    e.preventDefault();
    api.openSidebar({ pageUrl: location.href.split('#')[0], tab: 'discuss' });
  });
})();

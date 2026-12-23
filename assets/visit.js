// Copy of site/assets/visit.js in shiftshapr/agent-lab (projects/monuments/cka): change it there first.
// Counts a page opened, for the DIA dashboard (worker/src/visits.js). No cookies and no personal data: the page's
// path, the tag of the link that brought the visitor (?via=...) and the site they came from. Browsers that ask not to
// be tracked send nothing. ?nocount=1 stops counting in this browser (for our own visits); ?nocount=0 starts it again.
// data-endpoint: where to send; data-event: sent on load ("none" leaves it to the page, which calls window.diaVisit).
(function () {
  var me = document.currentScript, q = new URLSearchParams(location.search);
  var END = (me && me.getAttribute("data-endpoint")) || "/api/visit";
  var via = (q.get("via") || "").toLowerCase(), first = true, last = null;
  if (!/^[a-z0-9][a-z0-9-]{0,59}$/.test(via)) via = "";
  var ev = (me && me.getAttribute("data-event")) || "view";
  var onePage = ev === "none"; // the archive is one page, so this script already remembers the tag there
  var off = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  try {
    if (q.get("nocount") === "1") localStorage.setItem("dia_nocount", "1");
    if (q.get("nocount") === "0") localStorage.removeItem("dia_nocount");
    off = off || localStorage.getItem("dia_nocount") === "1";
  } catch (e) {}

  window.diaVisit = function (event) {
    var path = location.pathname;
    if (off || (event === "view" && path === last)) return;
    if (event === "view") last = path;
    var body = JSON.stringify({ event: event, path: path, via: via, ref: first ? document.referrer : "" });
    first = false;
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon(END, body)))
        fetch(END, { method: "POST", body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  };

  // The tag follows the visitor to our other pages, so a sign-up counts for the post that brought them.
  if (via) document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    var u = new URL(a.href, location.href);
    if (!/^https?:$/.test(u.protocol) || !(u.origin === location.origin || /(^|\.)decentralizedintel\.agency$/.test(u.hostname))) return;
    if (u.origin === location.origin && (onePage || u.pathname === location.pathname)) return;
    if (!u.searchParams.has("via")) { u.searchParams.set("via", via); a.href = u.href; }
  }, true);

  if (ev !== "none") window.diaVisit(ev);
})();

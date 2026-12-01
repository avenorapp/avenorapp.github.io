// Counts visits for the site's owner: no cookies, nothing stored in the browser, nothing personal sent.
// Respects Do Not Track / Global Privacy Control. The owner turns it off in their own browser with ?stat=off.
(function () {
  var URL_ = 'https://avenor-stats.pay-server.workers.dev/v', q = new URLSearchParams(location.search);
  try { if (q.get('stat') === 'off') localStorage.setItem('nostat', '1'); if (q.get('stat') === 'on') localStorage.removeItem('nostat');
    if (q.has('stat')) alert(localStorage.getItem('nostat') ? 'Avenor: this browser is not counted.' : 'Avenor: this browser is counted again.');
    if (localStorage.getItem('nostat')) return; } catch (e) {}
  if (window.__go || location.hostname !== 'avenorapp.github.io' || navigator.webdriver || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  function send(e) {
    var b = JSON.stringify({ e: e, l: document.documentElement.lang, r: document.referrer.slice(0, 300), u: (q.get('utm_source') || '').slice(0, 40) });
    try { if (!(navigator.sendBeacon && navigator.sendBeacon(URL_, b))) fetch(URL_, { method: 'POST', body: b, keepalive: true }).catch(function () {}); } catch (x) {}
  }
  send('view');
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]'); if (!a) return;
    if (/\/releases\/latest\/download\/Avenor(-Setup)?\.exe$/.test(a.href)) send('download');
    else if (/^https:\/\/buy\.polar\.sh\//.test(a.href)) send('buy');
  }, true);
})();

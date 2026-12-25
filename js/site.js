/* Visit log: page, referrer, time on page and link clicks, sent to the site owner's own server. */
(function () {
  var E = 'https://v.huanqiyang.site/_hy/n', d = document, w = window, vid = '', sid = '', me = 0;
  function rid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  try {
    var ls = w.localStorage, ss = w.sessionStorage;
    if (/[?&]hvme=1(&|$)/.test(location.search)) ls.setItem('hv_me', '1');
    if (/[?&]hvme=0(&|$)/.test(location.search)) ls.removeItem('hv_me');
    me = ls.getItem('hv_me') === '1' ? 1 : 0;
    vid = ls.getItem('hv_id') || rid(); ls.setItem('hv_id', vid);
    sid = ss.getItem('hv_s') || rid(); ss.setItem('hv_s', sid);
  } catch (e) {}
  var pv = rid(), shown = 0, since = d.visibilityState === 'visible' ? Date.now() : 0, deep = 0;
  function send(o) {
    o.p = location.pathname; o.v = vid; o.s = sid; o.pv = pv; o.me = me;
    var b = JSON.stringify(o);
    try { if (navigator.sendBeacon && navigator.sendBeacon(E, b)) return; } catch (e) {}
    try { fetch(E, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }); } catch (e) {}
  }
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  send({ e: 'view', t: d.title, r: d.referrer, sw: screen.width, sh: screen.height, dpr: w.devicePixelRatio || 1,
         l: navigator.language || '', tz: tz, wd: navigator.webdriver ? 1 : 0 });
  function measure() {
    var h = d.documentElement, room = h.scrollHeight - h.clientHeight;
    var pct = room <= 2 ? 100 : Math.round(100 * (w.scrollY || h.scrollTop || 0) / room);
    deep = Math.max(deep, Math.min(100, pct));
  }
  w.addEventListener('scroll', measure, { passive: true });
  function leave() {
    if (since) { shown += Date.now() - since; since = 0; }
    measure();
    send({ e: 'leave', dur: shown, sc: deep });
  }
  d.addEventListener('visibilitychange', function () {
    if (d.visibilityState === 'hidden') leave(); else since = Date.now();
  });
  d.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    var u = a.href;
    if (a.host !== location.host || /\.(pdf|pptx?|mp4|zip|bib)([?#]|$)/i.test(u) || /^mailto:/i.test(u))
      send({ e: 'click', h: u, x: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80) });
  }, true);
})();

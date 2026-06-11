// Learn with Vishal — page interactions
(function () {
  // Mobile nav
  var tgl = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (tgl && links) tgl.addEventListener('click', function () { links.classList.toggle('open'); });

  // Accordions (curriculum + FAQ)
  document.querySelectorAll('.acc-head').forEach(function (head) {
    head.addEventListener('click', function () {
      var item = head.closest('.acc-item');
      var body = item.querySelector('.acc-body');
      var open = item.classList.toggle('open');
      body.style.maxHeight = open ? body.scrollHeight + 'px' : null;
    });
  });

  // Countdown — resets to a rolling 2-day window so it never hits zero
  var cd = document.querySelector('.countdown');
  if (cd) {
    var KEY = 'lwv_offer_end';
    var end = Number(sessionStorage.getItem(KEY));
    var now = Date.now();
    if (!end || end < now) { end = now + 47 * 3600 * 1000; try { sessionStorage.setItem(KEY, end); } catch (e) {} }
    function tick() {
      var d = Math.max(0, end - Date.now());
      var h = Math.floor(d / 3.6e6), m = Math.floor((d % 3.6e6) / 6e4), s = Math.floor((d % 6e4) / 1e3);
      var set = function (sel, v) { var el = cd.querySelector(sel); if (el) el.textContent = String(v).padStart(2, '0'); };
      set('[data-h]', h); set('[data-m]', m); set('[data-s]', s);
    }
    tick(); setInterval(tick, 1000);
  }

  // Scroll reveal
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();

/* Forms and online donation are not connected yet: stop them and tell the visitor what to do instead. */
(function () {
  var MSG = {
    donation: 'Online card payment is not available yet. Please use the bank account details on this page, or contact info@charityright.pk.',
    form: 'This form is not available yet. Please email info@charityright.pk or call 0334-2427489.'
  };
  document.addEventListener('submit', function (e) {
    var f = e.target, kind = f.getAttribute && f.getAttribute('data-pending');
    if (!kind) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var n = f.querySelector('.form-notice');
    if (!n) {
      n = document.createElement('p');
      n.className = 'form-notice';
      n.setAttribute('role', 'status');
      n.style.cssText = 'width:100%;margin:12px 0 0;padding:10px 14px;border-radius:6px;background:#fff;color:#8a003b;font-size:14px;line-height:1.5';
      f.appendChild(n);
    }
    n.textContent = kind === 'donation' ? MSG.donation : MSG.form;
  }, true);
})();

/* Section links (#donate-form, #our-supporters ...): stop just below the fixed header, and
   stay on the section while images above it are still loading. Any scroll by the visitor ends it. */
(function () {
  var timer;
  function stop() { clearInterval(timer); }
  ['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(function (t) {
    window.addEventListener(t, stop, { passive: true, capture: true });
  });
  function headerHeight() {
    var h = 0;
    document.querySelectorAll('header, header *, .elementor-location-header *').forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.height && r.height < 200 && r.top <= 1 && r.width > innerWidth / 2 && getComputedStyle(e).position === 'fixed') h = Math.max(h, r.bottom);
    });
    return h;
  }
  function hold(hash, delay) {
    var el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el || !el.offsetHeight) return;
    stop();
    var from = Date.now() + delay, last = null;
    timer = setInterval(function () {
      if (Date.now() < from) return;
      if (Date.now() > from + 5000) return stop();
      if (last !== null && Math.abs(scrollY - last) > 2 && Date.now() < from + 1500) { last = scrollY; return; }
      var off = el.getBoundingClientRect().top - headerHeight();
      if (Math.abs(off) > 2) window.scrollBy({ top: off, behavior: 'instant' });
      last = scrollY;
    }, 150);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a && a.pathname === location.pathname && a.host === location.host) hold(a.hash, 700);
  }, true);
  if (location.hash) hold(location.hash, 0);
})();

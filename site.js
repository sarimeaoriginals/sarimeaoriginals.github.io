/* Sarimea Originals — small shared behaviours: mobile menu, book gallery, footer year */
(function () {
  var btn = document.querySelector('.menu-btn');
  var mnav = document.getElementById('mobileNav');
  if (btn && mnav) {
    btn.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mnav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open menu');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mnav.classList.contains('open')) {
        mnav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  var track = document.getElementById('galTrack');
  if (track) {
    var slides = Array.prototype.slice.call(track.querySelectorAll('.gal-slide'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('.gal-dots button'));
    var counter = document.querySelector('.gal-count');
    var prev = document.querySelector('.gal-arrow.prev');
    var next = document.querySelector('.gal-arrow.next');
    var current = 0;

    function width() { return track.clientWidth || 1; }
    function goTo(i, smooth) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * width(), behavior: smooth === false ? 'auto' : 'smooth' });
      paint(i);
    }
    function paint(i) {
      current = i;
      dots.forEach(function (d, k) {
        d.classList.toggle('on', k === i);
        if (k === i) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
      });
      if (counter) { counter.textContent = (i + 1) + ' / ' + slides.length; }
    }
    function indexNow() { return Math.round(track.scrollLeft / width()); }

    if (slides.length > 1) {
      track.setAttribute('tabindex', '0');
      track.setAttribute('role', 'group');
      track.setAttribute('aria-label', 'Cover images, ' + slides.length + ', swipe or use the arrow keys');
      dots.forEach(function (d, k) { d.addEventListener('click', function () { goTo(k); }); });
      if (prev) { prev.addEventListener('click', function () { goTo(indexNow() - 1); }); }
      if (next) { next.addEventListener('click', function () { goTo(indexNow() + 1); }); }
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(indexNow() + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(indexNow() - 1); }
      });
      var t;
      track.addEventListener('scroll', function () {
        clearTimeout(t);
        t = setTimeout(function () { paint(indexNow()); }, 70);
      }, { passive: true });
      window.addEventListener('resize', function () { goTo(current, false); });
    }
    paint(0);
  }

  var y = document.getElementById('yearNow');
  if (y) { y.textContent = new Date().getFullYear(); }
})();

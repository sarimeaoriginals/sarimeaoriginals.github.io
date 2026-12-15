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

  var main = document.getElementById('galleryMain');
  if (main) {
    var thumbs = Array.prototype.slice.call(document.querySelectorAll('.gallery-thumbs button'));
    thumbs.forEach(function (b) {
      b.addEventListener('click', function () {
        thumbs.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        main.src = b.getAttribute('data-src');
        main.alt = b.getAttribute('data-alt') || main.alt;
      });
    });
  }

  var y = document.getElementById('yearNow');
  if (y) { y.textContent = new Date().getFullYear(); }
})();

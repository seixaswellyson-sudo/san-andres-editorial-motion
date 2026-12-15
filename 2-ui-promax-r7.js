/* UI UX Pro Max pass (r7): nav organization helpers.
   - Scrollspy that marks the current section in the desktop nav
     (guideline: active state shows current location).
   - Footer quick navigation so every section action stays organized
     in one consistent row. */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function whenRendered(fn, tries) {
    var n = tries || 0;
    if (document.querySelector('.site-header') && document.querySelector('.site-footer')) {
      fn();
    } else if (n < 100) {
      setTimeout(function () { whenRendered(fn, n + 1); }, 100);
    }
  }

  ready(function () {
    whenRendered(function () {
      /* Scrollspy for the desktop primary nav */
      var navLinks = Array.prototype.slice.call(
        document.querySelectorAll('.desktop-nav a[href^="#"]')
      );
      var pairs = navLinks
        .map(function (a) {
          return { a: a, section: document.getElementById(a.getAttribute('href').slice(1)) };
        })
        .filter(function (p) { return p.section; });

      if ('IntersectionObserver' in window && pairs.length) {
        var visible = new Map();
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          var best = null;
          pairs.forEach(function (p) {
            var r = visible.get(p.section.id) || 0;
            if (r > 0 && (!best || r > best.r)) best = { p: p, r: r };
          });
          pairs.forEach(function (p) {
            var on = best && best.p === p;
            p.a.classList.toggle('is-current', !!on);
            if (on) p.a.setAttribute('aria-current', 'true');
            else p.a.removeAttribute('aria-current');
          });
        }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.4] });
        pairs.forEach(function (p) { observer.observe(p.section); });
      }

      /* Footer quick navigation */
      var footerInner = document.querySelector('.site-footer .footer-inner');
      if (footerInner && !footerInner.querySelector('.footer-nav')) {
        var nav = document.createElement('nav');
        nav.className = 'footer-nav';
        nav.setAttribute('aria-label', 'Footer');
        [
          ['About', '#about'],
          ['Topics', '#story'],
          ['Benefits', '#benefits'],
          ['Google Maps', 'https://www.google.com/maps/place/?q=place_id:ChIJQfBc9qZvLZARPYJ-Fa2DMtI'],
          ['Instagram', 'https://www.instagram.com/slg.ec/']
        ].forEach(function (item) {
          var a = document.createElement('a');
          a.textContent = item[0];
          a.href = item[1];
          if (item[1].indexOf('http') === 0) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          nav.appendChild(a);
        });
        footerInner.appendChild(nav);
      }
    });
  });
})();

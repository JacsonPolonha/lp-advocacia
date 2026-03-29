/* ============================================================
   main.js — Comportamentos interativos
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ──────────────────────────────────────────
     Hamburger / Menu mobile
  ────────────────────────────────────────── */
  const ham  = document.getElementById('ham');
  const menu = document.getElementById('mobileMenu');

  ham.addEventListener('click', function () {
    const isOpen = ham.classList.toggle('open');
    menu.classList.toggle('open', isOpen);
    ham.setAttribute('aria-expanded', isOpen);
    /* Bloqueia scroll do body enquanto menu estiver aberto */
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* Fecha menu ao clicar em qualquer link interno */
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  function closeMenu() {
    ham.classList.remove('open');
    menu.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* Fecha menu com tecla Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
    }
  });


  /* ──────────────────────────────────────────
     Scroll Reveal — IntersectionObserver
  ────────────────────────────────────────── */

  /* Stagger delay para cards em grid */
  var staggerSelectors = [
    '.areas-grid .area-card',
    '.testi-grid .testi-card',
    '.stats-row .stat'
  ];

  staggerSelectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.dataset.delay = i * 110;
    });
  });

  /* Observer */
  var revealTargets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      var delay = parseInt(entry.target.dataset.delay, 10) || 0;

      setTimeout(function () {
        entry.target.classList.add('visible');
      }, delay);

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });


  /* ──────────────────────────────────────────
     Header — encolhe ao rolar
  ────────────────────────────────────────── */
  var header    = document.querySelector('header');
  var scrolled  = false;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      if (!scrolled) {
        header.classList.add('header--compact');
        scrolled = true;
      }
    } else {
      if (scrolled) {
        header.classList.remove('header--compact');
        scrolled = false;
      }
    }
  }, { passive: true });

});

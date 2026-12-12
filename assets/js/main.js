/* =========================================================
   مكتب خالد عبدالله غيثان العمري للمحاماة
   Interactions & animations
   ========================================================= */
(function () {
  'use strict';

  var WA_NUMBER = '966595849401';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---------- WhatsApp helper ---------- */
  function waLink(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }
  function openWhatsApp(message) {
    var a = document.createElement('a');
    a.href = waLink(message); a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Header: solid on scroll + floating WhatsApp ---------- */
  var header = document.getElementById('header');
  var fab = document.getElementById('wa-fab');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 40);
    if (fab) fab.classList.toggle('show', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function closeMenu() {
    document.body.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'فتح القائمة');
  }
  burger.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Active nav link while scrolling ---------- */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]:not(.m-cta)'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Accordions (services + FAQ): one open at a time, animated ---------- */
  function setupAccordion(container, bodySelector) {
    if (!container) return;
    var items = Array.prototype.slice.call(container.querySelectorAll('details'));
    items.forEach(function (d) {
      var summary = d.querySelector('summary');
      var body = d.querySelector(bodySelector);
      summary.addEventListener('click', function (e) {
        e.preventDefault();
        if (d.open) { collapse(d, body); return; }
        items.forEach(function (o) { if (o !== d && o.open) collapse(o, o.querySelector(bodySelector)); });
        expand(d, body);
      });
    });
    function expand(d, body) {
      d.open = true;
      if (reduceMotion || !body.animate) return;
      var h = body.scrollHeight;
      body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
      if (d.classList.contains('acc-item')) {
        setTimeout(function () {
          var top = d.getBoundingClientRect().top;
          if (top < 70 || top > window.innerHeight * 0.6) window.scrollBy({ top: top - 90, behavior: 'smooth' });
        }, 60);
      }
    }
    function collapse(d, body) {
      if (reduceMotion || !body.animate) { d.open = false; return; }
      var h = body.scrollHeight;
      var anim = body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing: 'ease-in' });
      anim.onfinish = function () { d.open = false; };
    }
  }
  setupAccordion(document.getElementById('acc'), '.acc-body');
  setupAccordion(document.querySelector('.qas'), '.ans');

  /* ---------- "Request this service" buttons → WhatsApp ---------- */
  document.querySelectorAll('[data-service]').forEach(function (btn) {
    btn.href = waLink('السلام عليكم، أرغب في استشارة بخصوص: ' + btn.getAttribute('data-service'));
  });

  /* ---------- Quick request bar → WhatsApp ---------- */
  var form = document.getElementById('quick-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var type = form.elements.namedItem('type').value;
      var way = form.elements.namedItem('way').value;
      var name = form.elements.namedItem('name').value.trim();
      var msg = 'السلام عليكم، ' + (name ? 'معك ' + name + '. ' : '') +
        'أرغب في استشارة قانونية بخصوص: ' + type + '. طريقة التواصل المفضلة: ' + way + '.';
      openWhatsApp(msg);
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

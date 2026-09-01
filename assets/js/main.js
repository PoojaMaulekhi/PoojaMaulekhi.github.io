/* =========================================================
   Developer Portfolio — Scripts (no dependencies)
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 0. CONFIG — edit these ---------- */
  var CONFIG = {
    email: 'poojamaulekhi7@gmail.com',            // where the contact form sends
    roles: [                                      // typing animation lines
      'MERN Stack Developer',
      'Full Stack Developer',
      'React.js Developer',
      'Node.js & Express Developer',
      'CSE Undergraduate'
    ]
  };

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. Theme (dark / light, remembered) ---------- */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) { /* storage blocked — keep default */ }

  var themeBtn = $('#themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- 2. Mobile menu ---------- */
  var burger = $('#burger');
  var links  = $('#navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      links.classList.toggle('open');
      burger.classList.toggle('open');
    });
    $$('.nav__link', links).forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  }

  /* ---------- 3. Sticky nav, scroll progress, back-to-top ---------- */
  var nav    = $('#nav');
  var bar    = $('#scrollBar');
  var toTop  = $('#toTop');
  var navLinks = $$('.nav__link');
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (nav) nav.classList.toggle('stuck', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 500);

    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }

    // scroll-spy
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop - 120 <= y) current = sec;
    });
    if (current) {
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current.id);
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 4. Reveal on scroll + counters ---------- */
  function countUp(el) {
    var target = parseInt(el.dataset.to, 10) || 0;
    var start  = performance.now();
    var dur    = 1400;
    (function step(now) {
      var p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  var revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        $$('.count', entry.target).forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('in'); });
    $$('.count').forEach(countUp);
  }

  /* ---------- 5. Typing effect ---------- */
  var typed = $('#typed');
  if (typed && CONFIG.roles.length) {
    var ri = 0, ci = 0, deleting = false;
    (function type() {
      var word = CONFIG.roles[ri];
      typed.textContent = word.slice(0, ci);

      if (!deleting && ci < word.length) { ci++; setTimeout(type, 75); }
      else if (!deleting)                { deleting = true; setTimeout(type, 1600); }
      else if (ci > 0)                   { ci--; setTimeout(type, 35); }
      else { deleting = false; ri = (ri + 1) % CONFIG.roles.length; setTimeout(type, 260); }
    })();
  }

  /* ---------- 6. Project filters ---------- */
  var filters  = $$('.filter');
  var projects = $$('.project');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var cat = btn.dataset.filter;
      projects.forEach(function (p) {
        p.classList.toggle('hide', cat !== 'all' && p.dataset.cat !== cat);
      });
    });
  });

  /* ---------- 7. Profile photo fallback ---------- */
  var pic = $('#profilePic');
  if (pic) {
    var fail = function () {
      var box = pic.closest('.avatar');
      if (box) box.classList.add('no-img');
    };
    pic.addEventListener('error', fail);
    if (pic.complete && pic.naturalWidth === 0) fail();
  }

  /* ---------- 8. Contact form (opens the visitor's mail client) ---------- */
  var form = $('#contactForm');
  var note = $('#formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;

      $$('.field', form).forEach(function (f) {
        var input = f.querySelector('input, textarea');
        if (!input) return;
        var bad = !input.value.trim() ||
                  (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value));
        f.classList.toggle('err', bad);
        if (bad) ok = false;
      });

      if (!ok) {
        note.textContent = 'Please fill in every field with a valid email.';
        note.className = 'form__note bad';
        return;
      }

      var d = new FormData(form);
      var body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\n\n' + d.get('message');
      window.location.href = 'mailto:' + CONFIG.email +
        '?subject=' + encodeURIComponent(d.get('subject')) +
        '&body=' + encodeURIComponent(body);

      note.textContent = 'Opening your email app — thanks for reaching out!';
      note.className = 'form__note ok';
      form.reset();
    });
  }

  /* ---------- 9. Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();

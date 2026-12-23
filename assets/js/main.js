// jds-allow-file: canvas strokes cannot read a CSS custom property, so the two tints are given as values
/* ============================================================
   APGK Software Solutions — interactions
   ============================================================ */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle (persisted) ---------- */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('apgk-theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}

  function bindTheme() {
    var t = document.querySelector('.theme-toggle');
    if (!t) return;
    t.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark' ||
        (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('apgk-theme', next); } catch (e) {}
    });
  }

  /* ---------- Nav scroll state + mobile menu ---------- */
  function bindNav() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var burger = nav.querySelector('.nav-burger');
    if (burger) {
      burger.addEventListener('click', function () { nav.classList.toggle('open'); });
      nav.querySelectorAll('.nav-links a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('open'); });
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  function bindReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var dec = (el.getAttribute('data-dec') === '1');
    if (reduce) { el.textContent = prefix + (dec ? target.toFixed(1) : target) + suffix; return; }
    var start = null, dur = 1600;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = prefix + (dec ? val.toFixed(1) : Math.round(val).toLocaleString('en-IN')) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function bindCounters() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    if (!('IntersectionObserver' in window)) { nums.forEach(animateCount); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Progress bars in mockups ---------- */
  function bindBars() {
    var bars = document.querySelectorAll('.mbar-fill[data-w]');
    if (!bars.length || !('IntersectionObserver' in window)) {
      bars.forEach(function (b) { b.style.width = b.getAttribute('data-w'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.style.width = en.target.getAttribute('data-w'); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    bars.forEach(function (b) { io.observe(b); });
  }

  /* ---------- Hero ambient "ledger" canvas ---------- */
  function bindHeroCanvas() {
    var canvas = document.querySelector('.hero-canvas');
    if (!canvas || reduce) return;
    var ctx = canvas.getContext('2d');
    var w, h, dpr, nodes, t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }
    function seed() {
      nodes = [];
      var cols = Math.max(6, Math.round(w / 90));
      var rows = Math.max(4, Math.round(h / 90));
      for (var i = 0; i <= cols; i++) {
        for (var j = 0; j <= rows; j++) {
          nodes.push({
            x: (w / cols) * i, y: (h / rows) * j,
            ox: (w / cols) * i, oy: (h / rows) * j,
            ph: Math.random() * Math.PI * 2,
            sp: 0.4 + Math.random() * 0.7
          });
        }
      }
    }
    function draw() {
      t += 0.005;
      ctx.clearRect(0, 0, w, h);
      // hairline grid
      ctx.strokeStyle = 'rgba(51,46,14,0.06)';
      ctx.lineWidth = 1;
      for (var gx = 0; gx <= w; gx += Math.max(60, w / 14)) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      // moving nodes + spark links
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x = n.ox + Math.sin(t * n.sp + n.ph) * 8;
        n.y = n.oy + Math.cos(t * n.sp + n.ph) * 8;
        var pulse = (Math.sin(t * 2 + n.ph) + 1) / 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.1 + pulse * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(163,134,10,' + (0.10 + pulse * 0.40) + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(draw);
  }

  /* ---------- Contact form (client-side only) ---------- */
  function bindForm() {
    var form = document.querySelector('#demo-form');
    if (!form) return;
    var toast = document.querySelector('.toast');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (toast) {
        toast.classList.add('show');
        setTimeout(function () { toast.classList.remove('show'); }, 4200);
      }
      form.reset();
    });
  }

  /* ---------- Footer year ---------- */
  function setYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindTheme();
    bindNav();
    bindReveal();
    bindCounters();
    bindBars();
    bindHeroCanvas();
    bindForm();
    setYear();
  });
})();

/* ============================================================
   HARNESS ARTICLE — app.js
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Utility: safe querySelector ---------- */
  function $(selector, root) {
    return (root || document).querySelector(selector);
  }
  function $$(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  /* ---------- Reading Progress Bar ---------- */
  function initProgressBar() {
    var bar = $('#progress-bar');
    if (!bar) return;
    function update() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + '%';
      bar.setAttribute('aria-valuenow', Math.round(pct));
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    var btn = $('#theme-toggle');
    if (!btn) return;

    var stored = localStorage.getItem('harness-theme');
    var current = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    applyTheme(current);

    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem('harness-theme', next);
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      var icon = btn.querySelector('.theme-icon');
      var label = btn.querySelector('.theme-label');
      if (icon) icon.textContent = theme === 'light' ? '🌙' : '☀️';
      if (label) label.textContent = theme === 'light' ? '深色' : '淺色';
      btn.setAttribute('aria-label', theme === 'light' ? '切換至深色模式' : '切換至淺色模式');
      btn.setAttribute('aria-pressed', theme === 'light' ? 'false' : 'true');
    }
  }

  /* ---------- TOC: Build & Scroll Highlight ---------- */
  function initTOC() {
    var tocList = $('#toc-list');
    if (!tocList) return;

    var sections = $$('.article-section[id]');
    if (!sections.length) return;

    /* Build TOC entries */
    sections.forEach(function (sec) {
      var h2 = sec.querySelector('h2.section-title');
      var h3s = sec.querySelectorAll('h3.subsection-title[id]');

      if (h2) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + sec.id;
        a.textContent = h2.textContent;
        a.setAttribute('aria-label', '跳轉至：' + h2.textContent);
        li.appendChild(a);
        tocList.appendChild(li);
      }

      h3s.forEach(function (h3) {
        var li = document.createElement('li');
        li.className = 'toc-h3';
        var a = document.createElement('a');
        a.href = '#' + h3.id;
        a.textContent = h3.textContent;
        a.setAttribute('aria-label', '跳轉至子段落：' + h3.textContent);
        li.appendChild(a);
        tocList.appendChild(li);
      });
    });

    /* Scroll spy */
    var allAnchors = [].concat(
      sections,
      $$('h3.subsection-title[id]')
    ).filter(Boolean);

    function getActive() {
      var scrollY = window.scrollY + 100;
      var active = null;
      allAnchors.forEach(function (el) {
        if (el.getBoundingClientRect().top + window.scrollY <= scrollY) {
          active = el;
        }
      });
      return active;
    }

    function updateActive() {
      var active = getActive();
      if (!active) return;
      var activeId = active.id;
      $$('#toc-list a').forEach(function (a) {
        var href = a.getAttribute('href');
        var isActive = href === '#' + activeId;
        a.classList.toggle('active', isActive);
        a.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* ---------- Mobile TOC Drawer ---------- */
  function initTOCDrawer() {
    var toggle = $('#toc-toggle');
    var sidebar = $('#toc-sidebar');
    var overlay = $('#toc-overlay');
    if (!toggle || !sidebar) return;

    function open() {
      sidebar.classList.add('open');
      sidebar.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      /* Trap focus on first link */
      var first = sidebar.querySelector('a, button');
      if (first) first.focus();
    }

    function close() {
      sidebar.classList.remove('open');
      sidebar.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }

    toggle.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) {
        close();
      } else {
        open();
      }
    });

    toggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle.click();
      }
    });

    if (overlay) {
      overlay.addEventListener('click', close);
    }

    /* Close on Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        close();
      }
    });

    /* Close when a TOC link is clicked */
    $$('#toc-list a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 900) close();
      });
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFAQ() {
    var items = $$('.faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-question');
      var answer = item.querySelector('.faq-answer');
      var answerId = item.id ? item.id + '-answer' : 'faq-answer-' + Math.random().toString(36).slice(2);

      if (!btn || !answer) return;

      /* Set IDs and ARIA */
      answer.id = answerId;
      btn.setAttribute('aria-controls', answerId);
      btn.setAttribute('aria-expanded', 'false');

      function toggleItem() {
        var isOpen = item.classList.contains('open');
        /* Close all others */
        items.forEach(function (other) {
          if (other !== item && other.classList.contains('open')) {
            other.classList.remove('open');
            var otherBtn = other.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        /* Toggle this */
        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', (!isOpen).toString());
        if (!isOpen) {
          /* Move focus into answer */
          var firstP = answer.querySelector('p');
          if (firstP) firstP.setAttribute('tabindex', '-1'), firstP.focus();
        }
      }

      btn.addEventListener('click', toggleItem);

      btn.addEventListener('keydown', function (e) {
        var items2 = $$('.faq-item');
        var idx = items2.indexOf(item);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          var next = items2[idx + 1];
          if (next) { var nb = next.querySelector('.faq-question'); if (nb) nb.focus(); }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          var prev = items2[idx - 1];
          if (prev) { var pb = prev.querySelector('.faq-question'); if (pb) pb.focus(); }
        } else if (e.key === 'Home') {
          e.preventDefault();
          var fb = items2[0].querySelector('.faq-question');
          if (fb) fb.focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          var lb = items2[items2.length - 1].querySelector('.faq-question');
          if (lb) lb.focus();
        }
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    initProgressBar();
    initTheme();
    initTOC();
    initTOCDrawer();
    initFAQ();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

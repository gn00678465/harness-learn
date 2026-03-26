/* ═══════════════════════════════════════════════
   Harness Article — Interactive JS
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Reading Progress Bar ──────────────────────
  const progressBar = document.getElementById('progress-bar');

  function updateProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = Math.min(progress, 100) + '%';
    }
  }

  // ─── Theme Toggle ──────────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem('harness-theme') || 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('harness-theme', theme);
    } catch (_) {}
  }

  // Apply stored theme immediately
  setTheme(getStoredTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // ─── TOC Scroll Spy ───────────────────────────
  const tocLinks = document.querySelectorAll('.toc-link');
  const sectionAnchors = document.querySelectorAll('.section-anchor');

  function updateTOC() {
    const headerHeight = 56 + 24;
    let current = '';

    sectionAnchors.forEach(function (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= headerHeight + 20) {
        current = section.id;
      }
    });

    tocLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // ─── FAQ Accordion ────────────────────────────
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;

      // Close all other open items
      faqQuestions.forEach(function (otherBtn) {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherAnswer = otherBtn.nextElementSibling;
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      // Toggle current
      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });

  // ─── Mobile TOC ───────────────────────────────
  const mobileTocBtn = document.getElementById('mobile-toc-btn');
  const mobileTocOverlay = document.getElementById('mobile-toc-overlay');
  const closeTocBtn = document.getElementById('close-toc');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMobileToc() {
    if (mobileTocOverlay) {
      mobileTocOverlay.classList.add('open');
      mobileTocOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeMobileToc() {
    if (mobileTocOverlay) {
      mobileTocOverlay.classList.remove('open');
      mobileTocOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (mobileTocBtn) {
    mobileTocBtn.addEventListener('click', openMobileToc);
  }

  if (closeTocBtn) {
    closeTocBtn.addEventListener('click', closeMobileToc);
  }

  if (mobileTocOverlay) {
    mobileTocOverlay.addEventListener('click', function (e) {
      if (e.target === mobileTocOverlay) {
        closeMobileToc();
      }
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileToc);
  });

  // ─── Smooth Scroll for all anchor links ───────
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = 56 + 16;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  // ─── Scroll event handler (throttled) ─────────
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        updateProgress();
        updateTOC();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ─── Initial calls ─────────────────────────────
  updateProgress();
  updateTOC();

  // ─── Subtle entrance animation for section anchors ─
  if ('IntersectionObserver' in window) {
    const observerOpts = {
      root: null,
      rootMargin: '-10% 0px -10% 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOpts);

    // Only animate sections that are not already in view on load
    const sectionsToAnimate = document.querySelectorAll(
      '#architecture, #data-highlights, #full-article, #failure-modes, #bug-table, #conclusions, #faq, #links'
    );

    sectionsToAnimate.forEach(function (section) {
      section.style.opacity = '0';
      section.style.transform = 'translateY(18px)';
      section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(section);
    });

    // Immediately show elements in viewport
    setTimeout(function () {
      sectionsToAnimate.forEach(function (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          section.style.opacity = '1';
          section.style.transform = 'translateY(0)';
        }
      });
    }, 50);
  }

})();

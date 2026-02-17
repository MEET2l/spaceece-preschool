/**
 * SpacECE India Foundation - Landing Page JavaScript
 * Features: Mobile Menu | Sticky Header | Smooth Scroll | Scroll Reveal | Scroll-to-Top | Parallax
 */

document.addEventListener('DOMContentLoaded', function () {

  /* ========================
     ELEMENT REFERENCES
  ======================== */
  var header       = document.getElementById('header');
  var hamburger    = document.getElementById('hamburger');
  var navMenu      = document.getElementById('navMenu');
  var navLinks     = document.querySelectorAll('.nav__link');
  var scrollTopBtn = document.getElementById('scrollTop');
  var revealEls    = document.querySelectorAll('.reveal');

  /* ========================
     1. STICKY HEADER
  ======================== */
  function handleHeaderScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ========================
     2. MOBILE MENU TOGGLE
  ======================== */
  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () { closeMenu(); });
  });

  document.addEventListener('click', function (e) {
    if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(); }
  });

  /* ========================
     3. SMOOTH SCROLL
  ======================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var headerHeight = header ? header.offsetHeight : 0;
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ========================
     4. SCROLL REVEAL
  ======================== */
  function checkReveal() {
    var windowHeight = window.innerHeight;
    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < windowHeight - 100) {
        var delay = parseInt(el.getAttribute('data-delay') || '0');
        setTimeout(function () { el.classList.add('is-visible'); }, delay);
      }
    });
  }
  checkReveal();

  /* ========================
     5. SCROLL TO TOP BUTTON
  ======================== */
  function handleScrollTop() {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ========================
     6. ACTIVE NAV LINK
  ======================== */
  function updateActiveNavLink() {
    var sections = document.querySelectorAll('section[id]');
    var current = '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top < 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* ========================
     COMBINED SCROLL HANDLER
  ======================== */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleHeaderScroll();
        checkReveal();
        handleScrollTop();
        updateActiveNavLink();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ========================
     7. PROGRAM CARD DIMMING
  ======================== */
  var programCards = document.querySelectorAll('.program-card');
  programCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      programCards.forEach(function (c) {
        if (c !== card && !c.classList.contains('program-card--featured')) {
          c.style.opacity = '0.70';
        }
      });
    });
    card.addEventListener('mouseleave', function () {
      programCards.forEach(function (c) { c.style.opacity = ''; });
    });
  });

  /* ========================
     8. COUNTER ANIMATION
  ======================== */
  function animateCounter(el, target, duration) {
    var start = 0;
    var step = Math.max(1, Math.ceil(duration / target));
    var timer = setInterval(function () {
      start += 1;
      el.textContent = start + '%';
      if (start >= target) {
        el.textContent = target + '%';
        clearInterval(timer);
      }
    }, step);
  }

  var statNumber = document.querySelector('.stat-number');
  if (statNumber && 'IntersectionObserver' in window) {
    var counted = false;
    var statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counted) {
          counted = true;
          animateCounter(statNumber, 100, 1200);
        }
      });
    }, { threshold: 0.5 });
    statObserver.observe(statNumber);
  }

  /* ========================
     9. FLOATING SHAPES PARALLAX
  ======================== */
  var shapes = document.querySelectorAll('.shape');
  window.addEventListener('mousemove', function (e) {
    var mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    var mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    shapes.forEach(function (shape, i) {
      var depth = (i + 1) * 3;
      shape.style.transform = 'translate(' + (mouseX * depth) + 'px, ' + (mouseY * depth) + 'px)';
    });
  }, { passive: true });

  /* ========================
     10. GALLERY CLICK PULSE
  ======================== */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      item.style.transform = 'scale(0.96)';
      setTimeout(function () { item.style.transform = ''; }, 200);
    });
  });

  /* ========================
     INIT
  ======================== */
  handleHeaderScroll();
  handleScrollTop();
  updateActiveNavLink();
  console.log('SpacECE Landing Page ready!');

});

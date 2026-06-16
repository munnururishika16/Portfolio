/**
 * Royal Portfolio - Interactive behavior
 * Scroll animations, nav, form, year
 */

(function () {
  'use strict';

  // ----- Year in footer -----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ----- Navbar scroll -----
  const navbar = document.getElementById('navbar');
  if (navbar) {
    let lastScroll = 0;
    window.addEventListener('scroll', function () {
      const scroll = window.scrollY;
      if (scroll > 80) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
      lastScroll = scroll;
    }, { passive: true });
  }

  // ----- Mobile menu -----
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ----- Hero animate-in on load -----
  const heroAnimate = document.querySelectorAll('.hero .animate-in');
  function revealHero() {
    heroAnimate.forEach(function (el) { el.classList.add('visible'); });
  }
  if (heroAnimate.length) {
    if (document.readyState === 'complete') revealHero();
    else window.addEventListener('load', revealHero);
  }

  // ----- Scroll reveal -----
  const scrollReveal = document.querySelectorAll('.scroll-reveal');
  const revealOptions = { rootMargin: '0px 0px -80px 0px', threshold: 0.1 };

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, revealOptions);

  scrollReveal.forEach(function (el) {
    revealObserver.observe(el);
  });

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- Contact form -----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = this.querySelector('button[type="submit"]');
      var originalText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      // Simulate send - replace with real endpoint or mailto
      setTimeout(function () {
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        btn.style.background = 'linear-gradient(135deg, #2d8a2d, #1e6b1e)';
        contactForm.reset();
        setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = originalText;
          btn.style.background = '';
        }, 3000);
      }, 1200);
    });
  }
})();

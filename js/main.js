/* ============================================================
   PORTFOLIO — Main JavaScript
   Scroll animations, typing effect, nav, mobile menu
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // 1. SCROLL-TRIGGERED REVEAL ANIMATIONS
  // ============================================================
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ============================================================
  // 2. STICKY NAVIGATION — glass effect on scroll
  // ============================================================
  const nav = document.getElementById('nav');
  let lastScrollY = 0;

  function handleNavScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run on load

  // ============================================================
  // 3. ACTIVE NAV LINK HIGHLIGHTING (scroll-position based)
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  function updateActiveNav() {
    const scrollY = window.scrollY;
    const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ============================================================
  // 4. MOBILE HAMBURGER MENU
  // ============================================================
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const navOverlay = document.getElementById('nav-overlay');

  function toggleMobileMenu() {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    navOverlay.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    navOverlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMobileMenu);
  navOverlay.addEventListener('click', closeMobileMenu);

  // Close mobile menu when a link is clicked
  mobileNav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // ============================================================
  // 5. TYPING EFFECT for hero subtitle
  // ============================================================
  const typedOutput = document.getElementById('typed-output');
  const phrases = [
    'Software Engineering Trainee',
    'Full-Stack Developer',
    'AI/ML Enthusiast',
    'Competitive Programmer',
    'Problem Solver',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedOutput.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typedOutput.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause before deleting
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  // Start typing effect after a short delay
  setTimeout(typeEffect, 1200);

  // ============================================================
  // 6. SMOOTH SCROLL for anchor links
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // 7. CONTACT FORM — visual-only submission
  // ============================================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Visual feedback
      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Message Sent!
      `;
      submitBtn.style.background = '#10b981';
      submitBtn.style.borderColor = '#10b981';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.background = '';
        submitBtn.style.borderColor = '';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // ============================================================
  // 8. SKILL TAG HOVER — ripple micro-animation
  // ============================================================
  document.querySelectorAll('.skill-tag').forEach((tag) => {
    tag.addEventListener('mouseenter', function () {
      this.style.transform = 'scale(1.08)';
    });
    tag.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1)';
    });
  });

  // ============================================================
  // 9. PARALLAX-LIKE EFFECT on hero background
  // ============================================================
  const hero = document.querySelector('.hero');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < window.innerHeight) {
        const offset = window.scrollY * 0.3;
        hero.style.backgroundPositionY = `${offset}px`;
      }
    },
    { passive: true }
  );

  // ============================================================
  // 10. PRELOADER — ensure content loads cleanly
  // ============================================================
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

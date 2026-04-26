/* ═══════════════════════════════════════════════════════════
   CODEX ARCANA — Main JavaScript
   ═══════════════════════════════════════════════════════════ */

// ── Navigation scroll behavior ──────────────────────────
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 80) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// ── Mobile nav toggle ───────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('is-open');
  const isOpen = navLinks.classList.contains('is-open');
  navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});

// Close mobile nav on link click
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
  });
});

// ── Scroll reveal animations ────────────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Subtle parallax on hero floating elements ───────────
const floatingElements = document.querySelectorAll('.hero__floating');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  const heroHeight = document.querySelector('.hero').offsetHeight;

  if (scrollY < heroHeight) {
    floatingElements.forEach((el, i) => {
      const speed = 0.02 + (i * 0.01);
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }
}, { passive: true });

// ── Smooth scroll for anchor links ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ── Active nav link highlighting ────────────────────────
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.querySelectorAll('.nav__link').forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--ink-dark)'
          : '';
      });
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '-80px 0px -50% 0px'
});

sections.forEach(section => sectionObserver.observe(section));

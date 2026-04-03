/* ============================================
   animation.js — GSAP Scroll Reveal Animations
   All [data-reveal] elements animate on scroll.
   Hero intro runs on page load.
   ============================================ */

function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // ── Hero: staggered intro on page load ──────────────────────────────
  const heroReveals = document.querySelectorAll('#hero [data-reveal]');
  gsap.to(heroReveals, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.18,
    delay: 0.3,
    clearProps: 'transform',
  });

  // ── Generic scroll reveal for all non-hero [data-reveal] elements ──
  const allReveals = document.querySelectorAll(
    ':not(#hero) [data-reveal], #timeline [data-reveal], #skills [data-reveal], #generator [data-reveal], #contact [data-reveal], #works [data-reveal]'
  );

  allReveals.forEach((el) => {
    const delay = parseFloat(el.dataset.delay || 0) * 0.1;

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: 'power2.out',
      delay,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // ── Timeline: alternating slide-in ────────────────────────────────
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    const isRight = item.classList.contains('timeline-item--right');
    const card = item.querySelector('.timeline-card');
    const isMobile = window.innerWidth < 768;

    gsap.from(card, {
      x: isMobile ? 0 : (isRight ? 50 : -50),
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        once: true,
      },
    });
  });

  // ── Section headers: fade up ──────────────────────────────────────
  document.querySelectorAll('.section-header').forEach((header) => {
    gsap.from(header, {
      y: 25,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: header,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // ── Skill cards: stagger grid ──────────────────────────────────────
  const skillCards = document.querySelectorAll('.skill-card');
  if (skillCards.length) {
    gsap.from(skillCards, {
      y: 35,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '#skills .grid',
        start: 'top 85%',
        once: true,
      },
    });
  }

  // ── Works grid: stagger ────────────────────────────────────────────
  const workCards = document.querySelectorAll('.work-card');
  if (workCards.length) {
    gsap.from(workCards, {
      y: 30,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: '.works-grid',
        start: 'top 88%',
        once: true,
      },
    });
  }

  // ── Contact links: stagger ─────────────────────────────────────────
  const contactLinks = document.querySelectorAll('.contact-link');
  if (contactLinks.length) {
    gsap.from(contactLinks, {
      y: 25,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.contact-links',
        start: 'top 88%',
        once: true,
      },
    });
  }

  // ── Hero orbs: parallax ────────────────────────────────────────────
  gsap.to('.orb-purple', {
    y: -60,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
  gsap.to('.orb-cyan', {
    y: -40,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
}

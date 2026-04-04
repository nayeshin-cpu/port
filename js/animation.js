/* ============================================
   animation.js — GSAP Scroll Reveal
   Hero intro + 챕터 스크롤 리빌
   ============================================ */

function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // ── Hero: 페이지 로드 시 등장 ──────────────────────────────────────
  const heroReveals = document.querySelectorAll('#hero [data-reveal]');
  gsap.to(heroReveals, {
    opacity: 1, y: 0,
    duration: 1.1, ease: 'power3.out',
    stagger: 0.18, delay: 0.3,
    clearProps: 'transform',
  });

  // ── 일반 data-reveal 섹션들 ─────────────────────────────────────────
  const reveals = document.querySelectorAll(
    ':not(#hero) [data-reveal]'
  );
  reveals.forEach((el) => {
    const delay = parseFloat(el.dataset.delay || 0) * 0.12;
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.7, ease: 'power2.out', delay,
      clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // ── 챕터: 미디어 fade-in ─────────────────────────────────────────
  document.querySelectorAll('.chapter').forEach((chapter, i) => {
    const media = chapter.querySelector('.chapter-media');
    const text  = chapter.querySelector('.chapter-text');

    if (media) {
      const fromX = chapter.classList.contains('chapter--reverse') ? 60 : -60;
      gsap.from(media, {
        x: fromX, opacity: 0, duration: 0.85, ease: 'power2.out',
        scrollTrigger: { trigger: chapter, start: 'top 82%', once: true },
      });
    }

    if (text && !chapter.classList.contains('chapter--center')) {
      const fromX = chapter.classList.contains('chapter--reverse') ? -40 : 40;
      gsap.from(text, {
        x: fromX, opacity: 0, duration: 0.75, ease: 'power2.out',
        delay: 0.12,
        scrollTrigger: { trigger: chapter, start: 'top 82%', once: true },
      });
    }
  });

  // ── 섹션 헤더 ─────────────────────────────────────────────────────
  document.querySelectorAll('.section-header, .journey-header').forEach((header) => {
    gsap.from(header, {
      y: 25, opacity: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { trigger: header, start: 'top 88%', once: true },
    });
  });

  // ── 히어로 배경 패럴랙스 ──────────────────────────────────────────
  gsap.to('.hero-bg-overlay', {
    opacity: 0.55,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
}

/* ============================================
   scroll.js — Lenis Smooth Scroll
   Synced with GSAP ScrollTrigger
   ============================================ */

let lenis;

function initScroll() {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  // Sync Lenis with GSAP's ticker
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // Prevent GSAP lag smoothing from interfering
  gsap.ticker.lagSmoothing(0);

  // Update ScrollTrigger on Lenis scroll
  lenis.on('scroll', ScrollTrigger.update);
}

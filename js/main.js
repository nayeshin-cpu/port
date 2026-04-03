/* ============================================
   main.js — Entry Point
   Supabase 연동 + Works 로드 + Modal + Nav
   ============================================ */

// ─────────────────────────────────────────────
// Supabase 설정 — 아래 두 값을 Supabase 대시보드에서 복사해서 붙여넣으세요
// Project Settings → API 에서 확인
// ─────────────────────────────────────────────
const SUPABASE_URL      = 'YOUR_SUPABASE_URL';      // 예: https://xxxx.supabase.co
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // 예: eyJhbGci...

// ─────────────────────────────────────────────
// Static fallback works (Supabase 연결 전 또는 오류 시 표시)
// ─────────────────────────────────────────────
const STATIC_WORKS = [
  { id: 's1', title: 'Jazz Piano Session',  category: 'Live Performance', description: '재즈 피아노 라이브 퍼포먼스. 즉흥 연주와 클래식 재즈 스탠다드.', image_url: null, video_url: null, emoji: '🎹' },
  { id: 's2', title: 'Album Release',       category: 'Music',            description: '첫 정규 앨범. 5개 트랙, 28분.', image_url: null, video_url: null, emoji: '🎵' },
  { id: 's3', title: 'Cinematic Edit',      category: 'Video',            description: '감성 영상 편집 프로젝트. 컬러그레이딩과 사운드 디자인.', image_url: null, video_url: null, emoji: '🎬' },
  { id: 's4', title: 'Hanbok World',        category: 'Instagram Universe', description: '한복과 판타지 세계관이 만나는 인스타그램 유니버스.', image_url: null, video_url: null, emoji: '🌸' },
  { id: 's5', title: 'Cafe Branding',       category: 'Brand Design',     description: '카페 창업 브랜딩 프로젝트. 공간 컨셉, 로고, 메뉴 디자인.', image_url: null, video_url: null, emoji: '☕' },
  { id: 's6', title: 'NAYE.EXE',            category: 'Vibe Coding',      description: '지금 보고 있는 이 사이트. AI와 함께 바이브 코딩으로 만든 포트폴리오.', image_url: null, video_url: null, emoji: '⚡' },
];

// Gradient colors for placeholder thumbnails
const THUMB_GRADIENTS = [
  'linear-gradient(135deg, #1a1a2e 0%, #3A1A4A 100%)',
  'linear-gradient(135deg, #1a2a1a 0%, #2A3A1A 100%)',
  'linear-gradient(135deg, #1a1a3a 0%, #1A2A4A 100%)',
  'linear-gradient(135deg, #2a1a1a 0%, #3A1A1A 100%)',
  'linear-gradient(135deg, #1a2a2a 0%, #1A3A3A 100%)',
  'linear-gradient(135deg, #2a2a1a 0%, #3A3A1A 100%)',
];

let supabaseClient = null;

// ── Supabase Init ────────────────────────────
function initSupabase() {
  if (
    SUPABASE_URL === 'YOUR_SUPABASE_URL' ||
    SUPABASE_ANON_KEY === 'YOUR_SUPABASE_ANON_KEY'
  ) {
    return false; // not configured
  }
  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return true;
  } catch (e) {
    return false;
  }
}

// ── Works: fetch & render ────────────────────
async function loadWorks() {
  const grid   = document.getElementById('works-grid');
  const loading = document.getElementById('works-loading');

  if (!grid) return;

  // Try Supabase
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from('works')
      .select('*')
      .order('display_order', { ascending: true });

    if (!error && data && data.length > 0) {
      if (loading) loading.remove();
      renderWorks(grid, data);
      return;
    }
  }

  // Fallback to static
  if (loading) loading.remove();
  renderWorks(grid, STATIC_WORKS);
}

function renderWorks(container, works) {
  container.innerHTML = '';

  if (!works || works.length === 0) {
    container.innerHTML = '<div class="works-empty">아직 등록된 작품이 없어요.</div>';
    return;
  }

  works.forEach((w, i) => {
    const card = document.createElement('div');
    card.className = 'work-card';
    card.dataset.workId = w.id;

    const gradient = THUMB_GRADIENTS[i % THUMB_GRADIENTS.length];
    const emoji    = w.emoji || '🎨';

    let thumbInner = '';
    if (w.image_url) {
      thumbInner = `<img src="${w.image_url}" alt="${w.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'" />`;
    } else {
      thumbInner = `<span style="font-size:2.5rem">${emoji}</span>`;
    }

    card.innerHTML = `
      <div class="work-thumb">
        <div class="work-thumb-inner" style="background:${gradient}">
          ${thumbInner}
        </div>
      </div>
      <div class="work-overlay">
        <p class="work-category">${w.category || ''}</p>
        <h3 class="work-title">${w.title}</h3>
        <span class="work-view">자세히 보기 →</span>
      </div>
    `;

    card.addEventListener('click', () => openWorkModal(w));
    container.appendChild(card);
  });

  // Trigger GSAP re-scan for new elements
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
}

// ── Work Modal ───────────────────────────────
function openWorkModal(w) {
  const modal   = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  if (!modal || !content) return;

  let mediaHtml = '';

  if (w.video_url) {
    // If YouTube embed URL
    if (w.video_url.includes('youtube') || w.video_url.includes('youtu.be')) {
      const embedUrl = w.video_url.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/');
      mediaHtml = `<div style="position:relative;padding-bottom:56.25%;height:0;margin-bottom:1.25rem;border:1px solid #2A2A2A;">
        <iframe src="${embedUrl}" style="position:absolute;inset:0;width:100%;height:100%;" frameborder="0" allowfullscreen loading="lazy"></iframe>
      </div>`;
    } else {
      mediaHtml = `<video src="${w.video_url}" controls style="width:100%;margin-bottom:1.25rem;border:1px solid #2A2A2A;max-height:300px;"></video>`;
    }
  } else if (w.image_url) {
    mediaHtml = `<img src="${w.image_url}" alt="${w.title}" style="width:100%;margin-bottom:1.25rem;object-fit:cover;max-height:280px;border:1px solid #2A2A2A;" />`;
  }

  content.innerHTML = `
    ${mediaHtml}
    ${w.category ? `<p style="font-size:0.65rem;letter-spacing:0.3em;text-transform:uppercase;color:#D11A2A;margin-bottom:0.5rem">${w.category}</p>` : ''}
    <h3>${w.title}</h3>
    ${w.description ? `<p style="margin-top:0.75rem;line-height:1.75;font-size:0.875rem">${w.description}</p>` : ''}
    ${w.link_url ? `<a href="${w.link_url}" target="_blank" rel="noopener" style="display:inline-block;margin-top:1.5rem;font-size:0.8rem;color:var(--dim, #6B6B6B);letter-spacing:0.1em;">자세히 보기 →</a>` : ''}
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function initModal() {
  const closeBtn = document.getElementById('modal-close');
  const modal    = document.getElementById('modal');
  if (!closeBtn || !modal) return;

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

// ── Header scroll behaviour ──────────────────
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── Mobile nav ───────────────────────────────
function initMobileNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  // Close on link click
  mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

// ── Smooth anchor scroll ─────────────────────
function initNavLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (typeof lenis !== 'undefined' && lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ── Bootstrap ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSupabase();
  initScroll();      // scroll.js
  initAnimations();  // animation.js
  initGacha();       // gacha.js
  initAudio();       // audio.js
  initModal();
  initHeader();
  initMobileNav();
  initNavLinks();
  loadWorks();
});

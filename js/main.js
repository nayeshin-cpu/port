/* ============================================
   main.js — Entry Point
   Supabase 연동 + Works 로드 + Modal + Nav
   ============================================ */

// ─────────────────────────────────────────────
// Supabase 설정 — 아래 두 값을 Supabase 대시보드에서 복사해서 붙여넣으세요
// Project Settings → API 에서 확인
// ─────────────────────────────────────────────
const SUPABASE_URL = 'https://wlehiqfirzetendossrc.supabase.co'; // 예: https://xxxx.supabase.co
const SUPABASE_ANON_KEY = 'sb_publishable_7KpMGIeRYfeRZjm81yckUg_iJ3xdPO2'; // 예: eyJhbGci...

// ─────────────────────────────────────────────
// 정적 fallback 작업 목록 (admin.html에서 실제 사진을 올리면 자동 교체)
// ─────────────────────────────────────────────
const STATIC_WORKS = [
  {
    id: 's1',
    title: '재즈 피아노 세션',
    category: '라이브 퍼포먼스',
    description: '재즈 피아노 라이브 연주. 즉흥 연주와 클래식 재즈 스탠다드를 오가는 공연.',
    image_url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: false,
  },
  {
    id: 's2',
    title: 'Hanbok Universe',
    category: '인스타그램 세계관',
    description: '한복과 판타지가 만나는 비주얼 유니버스. 독자적 세계관.',
    image_url: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: true,
  },
  {
    id: 's3',
    title: '첫 번째 앨범',
    category: '음악',
    description: '머릿속에 있던 소리가 세상 밖으로 나온 첫 정규 앨범. 5개 트랙, 28분.',
    image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: false,
  },
  {
    id: 's4',
    title: '시네마틱 편집',
    category: '영상',
    description: '감성 영상 편집 프로젝트. 컬러그레이딩과 사운드 디자인.',
    image_url: 'https://images.unsplash.com/photo-1536240478700-b869ad10d2ba?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: true,
  },
  {
    id: 's5',
    title: '카페 브랜딩',
    category: '브랜드 디자인',
    description: '카페 창업 브랜딩 프로젝트. 공간 컨셉, 로고, 메뉴 디자인까지.',
    image_url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: false,
  },
  {
    id: 's6',
    title: 'NAYE.EXE',
    category: '바이브 코딩',
    description: '지금 보고 있는 이 사이트. AI와 함께 바이브 코딩으로 만든 포트폴리오.',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80&auto=format&fit=crop',
    video_url: null, dark: true,
  },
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
  const grid = document.getElementById('works-grid');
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
    container.innerHTML = '<div style="grid-column:1/-1;padding:4rem;text-align:center;color:#777;font-size:0.875rem;">아직 등록된 작품이 없어요.</div>';
    return;
  }

  const PLACEHOLDERS = ['🎹','🌸','🎵','🎬','☕','⚡','🌍','🎨'];
  const BG_LIGHT = [
    'background:linear-gradient(135deg,#EDE9DF,#DDD5C5)',
    'background:linear-gradient(135deg,#E8EDF0,#D5DDE5)',
    'background:linear-gradient(135deg,#EDE9E0,#E0DCCC)',
    'background:linear-gradient(135deg,#EAE5F0,#DDD5E8)',
  ];
  const BG_DARK = [
    'background:linear-gradient(135deg,#1a1a1a,#2a1a1a)',
    'background:linear-gradient(135deg,#1a1a2a,#2a1a2a)',
    'background:linear-gradient(135deg,#111,#1a2a1a)',
  ];

  works.forEach((w, i) => {
    const card = document.createElement('div');
    const isFeatured = i % 3 === 0;
    const isDark = w.dark || false;

    card.className = 'work-card'
      + (isFeatured ? ' work-card--featured' : '')
      + (isDark ? ' work-card--dark' : '');

    let photoHtml = '';
    if (w.image_url) {
      photoHtml = `<img class="work-photo" src="${w.image_url}" alt="${w.title}" loading="lazy" />`;
    } else {
      const bgStyles = isDark ? BG_DARK : BG_LIGHT;
      const bgStyle = bgStyles[i % bgStyles.length];
      const emoji = w.emoji || PLACEHOLDERS[i % PLACEHOLDERS.length];
      photoHtml = `<div class="work-photo-placeholder" style="${bgStyle}">${emoji}</div>`;
    }

    card.innerHTML = `
      <div class="work-photo-wrap">${photoHtml}</div>
      <div class="work-info">
        ${w.category ? `<span class="work-category">${w.category}</span>` : ''}
        <h3 class="work-title">${w.title}</h3>
      </div>
      <div class="work-overlay">
        <span class="work-view-btn">자세히 보기</span>
      </div>
    `;

    card.addEventListener('click', () => openWorkModal(w));
    container.appendChild(card);
  });

  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
}

// ── Work Modal ───────────────────────────────
function openWorkModal(w) {
  const modal = document.getElementById('modal');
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
  const modal = document.getElementById('modal');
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

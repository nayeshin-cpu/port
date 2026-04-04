/* ============================================
   gacha.js — 미래의 나를 뽑아보세요
   Click → Spin → Glitch → Reveal → CTA
   ============================================ */

const IDENTITIES = [
  '키메라 창작자',
  'AI 연금술사',
  '디지털 방랑자',
  '세계 설계자',
  '우주 카페 사장',
  '감정 프로그래머',
  '미래 음악가',
  '시간 여행자',
  '데이터 무당',
  '알고리즘 예술가',
  '사운드 마법사',
  '???',
];

// 라이트 테마 픽셀 팔레트
const AVATAR_PALETTES = [
  ['#D11A2A', '#1E3A8A', '#111111', '#E0DDD6', '#F7F4EE'],
  ['#1E3A8A', '#D11A2A', '#333333', '#DDDDDD', '#F0EDE6'],
  ['#111111', '#D11A2A', '#1E3A8A', '#CCCCCC', '#EEEBE3'],
];

const AVATAR_PATTERNS = [
  // Pattern A — 얼굴형
  [0,0,1,1,1,1,0,0,
   0,1,2,2,2,2,1,0,
   1,2,3,2,2,3,2,1,
   1,2,2,2,2,2,2,1,
   1,2,1,2,2,1,2,1,
   1,2,2,3,3,2,2,1,
   0,1,2,2,2,2,1,0,
   0,0,1,1,1,1,0,0],
  // Pattern B — 보석형
  [0,0,0,1,1,0,0,0,
   0,0,1,2,2,1,0,0,
   0,1,2,3,3,2,1,0,
   1,2,3,1,1,3,2,1,
   1,2,3,1,1,3,2,1,
   0,1,2,3,3,2,1,0,
   0,0,1,2,2,1,0,0,
   0,0,0,1,1,0,0,0],
  // Pattern C — 스타버스트
  [0,0,0,1,1,0,0,0,
   0,1,0,2,2,0,1,0,
   0,0,2,3,3,2,0,0,
   1,2,3,1,1,3,2,1,
   1,2,3,1,1,3,2,1,
   0,0,2,3,3,2,0,0,
   0,1,0,2,2,0,1,0,
   0,0,0,1,1,0,0,0],
];

function buildPixelAvatar(patternIdx, paletteIdx) {
  const grid = document.getElementById('pixel-grid');
  if (!grid) return;
  const pattern = AVATAR_PATTERNS[patternIdx % AVATAR_PATTERNS.length];
  const palette = AVATAR_PALETTES[paletteIdx % AVATAR_PALETTES.length];
  grid.innerHTML = '';
  pattern.forEach((val) => {
    const cell = document.createElement('div');
    cell.className = 'pixel-cell';
    cell.style.background = palette[val] || palette[0];
    grid.appendChild(cell);
  });
}

function randomInt(max) {
  return Math.floor(Math.random() * max);
}

function initGacha() {
  const btn        = document.getElementById('gacha-btn');
  const identityEl = document.getElementById('gacha-identity');
  const avatar     = document.getElementById('gacha-avatar');
  const cta        = document.getElementById('gacha-cta');

  if (!btn || !identityEl) return;

  buildPixelAvatar(0, 0);

  btn.addEventListener('click', () => {
    btn.disabled = true;
    cta.classList.add('hidden');

    avatar.classList.remove('result');
    avatar.classList.add('spinning');
    identityEl.classList.remove('revealed');
    identityEl.classList.add('glitching');

    let glitchCount = 0;
    const glitchTotal = 20;
    const glitchInterval = setInterval(() => {
      identityEl.textContent = IDENTITIES[randomInt(IDENTITIES.length)];
      buildPixelAvatar(randomInt(AVATAR_PATTERNS.length), randomInt(AVATAR_PALETTES.length));
      glitchCount++;
      if (glitchCount >= glitchTotal) {
        clearInterval(glitchInterval);
        slowDown();
      }
    }, 75);

    function slowDown() {
      const finalIdentity = IDENTITIES[randomInt(IDENTITIES.length)];
      let slowCount = 0;
      const slowSteps = [150, 250, 370, 500];

      function tick() {
        if (slowCount < slowSteps.length) {
          identityEl.textContent = IDENTITIES[randomInt(IDENTITIES.length)];
          buildPixelAvatar(randomInt(AVATAR_PATTERNS.length), randomInt(AVATAR_PALETTES.length));
          setTimeout(tick, slowSteps[slowCount++]);
        } else {
          reveal(finalIdentity);
        }
      }
      tick();
    }

    function reveal(identity) {
      avatar.classList.remove('spinning');
      avatar.classList.add('result');
      buildPixelAvatar(randomInt(AVATAR_PATTERNS.length), 2);
      identityEl.classList.remove('glitching');
      identityEl.textContent = identity;
      setTimeout(() => {
        identityEl.classList.add('revealed');
        cta.classList.remove('hidden');
        btn.disabled = false;
      }, 200);
    }
  });
}

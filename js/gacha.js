/* ============================================
   gacha.js — Creator Generator
   Click → Spin → Glitch → Reveal → CTA
   ============================================ */

const IDENTITIES = [
  'Creative Chimera',
  'AI Mystic',
  'Worldbuilder',
  'Chaos Designer',
  'Future Producer',
  'Experimental Human',
  'Reality Hacker',
  'Sound Architect',
  'Digital Nomad Artist',
  'Narrative Engineer',
  'Emotional Technologist',
  'Undefined Entity',
];

// Pixel avatar color palette (dark → purple/cyan/gold)
const AVATAR_PALETTES = [
  ['#8B5CF6', '#22D3EE', '#FBBF24', '#111118', '#0B0B0F'],
  ['#22D3EE', '#8B5CF6', '#FFFFFF', '#111118', '#0B0B0F'],
  ['#FBBF24', '#8B5CF6', '#22D3EE', '#111118', '#0B0B0F'],
];

// 8×8 pixel avatar patterns (1 = accent, 0 = dark, 2 = mid, 3 = bright)
const AVATAR_PATTERNS = [
  // Pattern A — face-like
  [0,0,1,1,1,1,0,0,
   0,1,2,2,2,2,1,0,
   1,2,3,2,2,3,2,1,
   1,2,2,2,2,2,2,1,
   1,2,1,2,2,1,2,1,
   1,2,2,3,3,2,2,1,
   0,1,2,2,2,2,1,0,
   0,0,1,1,1,1,0,0],
  // Pattern B — abstract gem
  [0,0,0,1,1,0,0,0,
   0,0,1,2,2,1,0,0,
   0,1,2,3,3,2,1,0,
   1,2,3,1,1,3,2,1,
   1,2,3,1,1,3,2,1,
   0,1,2,3,3,2,1,0,
   0,0,1,2,2,1,0,0,
   0,0,0,1,1,0,0,0],
  // Pattern C — star burst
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
  const btn = document.getElementById('gacha-btn');
  const identityEl = document.getElementById('gacha-identity');
  const avatar = document.getElementById('gacha-avatar');
  const cta = document.getElementById('gacha-cta');

  if (!btn || !identityEl) return;

  // Build initial avatar
  buildPixelAvatar(0, 0);

  btn.addEventListener('click', () => {
    btn.disabled = true;
    cta.classList.add('hidden');

    // 1. Avatar spin start
    avatar.classList.remove('result');
    avatar.classList.add('spinning');

    // 2. Glitch phase — rapidly cycle through identities
    identityEl.classList.remove('revealed');
    identityEl.classList.add('glitching');

    let glitchCount = 0;
    const glitchTotal = 18; // cycles before slowing
    const glitchInterval = setInterval(() => {
      identityEl.textContent = IDENTITIES[randomInt(IDENTITIES.length)];

      // Also swap pixel pattern during spin
      buildPixelAvatar(randomInt(AVATAR_PATTERNS.length), randomInt(AVATAR_PALETTES.length));

      glitchCount++;

      // 3. Slow down phase
      if (glitchCount >= glitchTotal) {
        clearInterval(glitchInterval);
        slowDown();
      }
    }, 80);

    // 4. Slow-down → final reveal
    function slowDown() {
      const finalIdentity = IDENTITIES[randomInt(IDENTITIES.length)];
      let slowCount = 0;
      const slowSteps = [160, 260, 380, 500]; // increasing delay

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

    // 5. Final reveal
    function reveal(identity) {
      // Stop spin
      avatar.classList.remove('spinning');
      avatar.classList.add('result');

      // Set final pixel
      buildPixelAvatar(randomInt(AVATAR_PATTERNS.length), 2); // gold palette on result

      // Set final identity text with reveal style
      identityEl.classList.remove('glitching');
      identityEl.textContent = identity;

      // Slight delay then apply revealed style
      setTimeout(() => {
        identityEl.classList.add('revealed');

        // Show CTA
        cta.classList.remove('hidden');

        // Re-enable button
        btn.disabled = false;
      }, 200);
    }
  });
}

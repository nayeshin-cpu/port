/* ============================================
   audio.js — Floating Music Player
   Powered by Howler.js
   Manual play only. Loop enabled. Persistent.
   ============================================ */

let sound = null;
let isPlaying = false;
let progressRaf = null;

function initAudio() {
  const toggleBtn  = document.getElementById('music-toggle');
  const playIcon   = document.getElementById('play-icon');
  const pauseIcon  = document.getElementById('pause-icon');
  const progressEl = document.getElementById('music-progress');
  const trackLabel = document.querySelector('.music-track');

  if (!toggleBtn) return;

  // Initialize Howl — src points to placeholder path
  // Replace 'assets/audio/track.mp3' with your actual file when ready
  sound = new Howl({
    src: ['assets/audio/track.mp3'],
    loop: true,
    preload: true,
    volume: 0.7,
    onloaderror: () => {
      // Gracefully handle missing audio file (placeholder mode)
      if (trackLabel) trackLabel.textContent = '♪ no track loaded';
      toggleBtn.style.opacity = '0.4';
      toggleBtn.disabled = true;
    },
    onplay: () => {
      isPlaying = true;
      playIcon.style.display  = 'none';
      pauseIcon.style.display = 'block';
      updateProgress();
    },
    onpause: () => {
      isPlaying = false;
      playIcon.style.display  = 'block';
      pauseIcon.style.display = 'none';
      cancelAnimationFrame(progressRaf);
    },
    onstop: () => {
      isPlaying = false;
      playIcon.style.display  = 'block';
      pauseIcon.style.display = 'none';
      if (progressEl) progressEl.style.width = '0%';
      cancelAnimationFrame(progressRaf);
    },
  });

  toggleBtn.addEventListener('click', () => {
    if (!sound || sound.state() === 'unloaded') return;

    if (isPlaying) {
      sound.pause();
    } else {
      sound.play();
    }
  });

  // Progress bar animation
  function updateProgress() {
    if (!sound || !isPlaying || !progressEl) return;

    const seek     = sound.seek() || 0;
    const duration = sound.duration() || 1;
    const pct      = (seek / duration) * 100;
    progressEl.style.width = pct + '%';

    progressRaf = requestAnimationFrame(updateProgress);
  }
}

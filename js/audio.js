/* ============================================
   audio.js — 뮤직 플레이어 (Howler.js)
   실제 음원: 그해 그 계절에
   챕터2 인라인 버튼과 플로팅 플레이어 동기화
   ============================================ */

let sound = null;
let isPlaying = false;
let progressRaf = null;

function initAudio() {
  const toggleBtn   = document.getElementById('music-toggle');
  const playIcon    = document.getElementById('play-icon');
  const pauseIcon   = document.getElementById('pause-icon');
  const progressEl  = document.getElementById('music-progress');
  const trackLabel  = document.querySelector('.music-track');

  // 챕터2 인라인 버튼
  const albumBtn   = document.getElementById('play-album-btn');
  const albumIcon  = document.getElementById('play-album-icon');
  const albumLabel = document.getElementById('play-album-label');

  if (!toggleBtn) return;

  sound = new Howl({
    src: ['assets/audio/그해 그 계절에_Master_(320MP3).mp3'],
    loop: true,
    preload: true,
    volume: 0.7,
    onloaderror: () => {
      if (trackLabel) trackLabel.textContent = '♪ 파일 없음';
      toggleBtn.style.opacity = '0.4';
      toggleBtn.disabled = true;
      if (albumBtn) albumBtn.disabled = true;
    },
    onplay: () => {
      isPlaying = true;
      playIcon.style.display  = 'none';
      pauseIcon.style.display = 'block';
      if (albumIcon)  albumIcon.textContent  = '⏸';
      if (albumLabel) albumLabel.textContent = '일시정지';
      if (albumBtn)   albumBtn.classList.add('playing');
      updateProgress();
    },
    onpause: () => {
      isPlaying = false;
      playIcon.style.display  = 'block';
      pauseIcon.style.display = 'none';
      if (albumIcon)  albumIcon.textContent  = '▶';
      if (albumLabel) albumLabel.textContent = '그해 그 계절에 듣기';
      if (albumBtn)   albumBtn.classList.remove('playing');
      cancelAnimationFrame(progressRaf);
    },
    onstop: () => {
      isPlaying = false;
      playIcon.style.display  = 'block';
      pauseIcon.style.display = 'none';
      if (albumIcon)  albumIcon.textContent  = '▶';
      if (albumLabel) albumLabel.textContent = '그해 그 계절에 듣기';
      if (albumBtn)   albumBtn.classList.remove('playing');
      if (progressEl) progressEl.style.width = '0%';
      cancelAnimationFrame(progressRaf);
    },
  });

  // 플로팅 플레이어 토글
  toggleBtn.addEventListener('click', togglePlay);

  // 챕터2 인라인 버튼 토글
  if (albumBtn) {
    albumBtn.addEventListener('click', togglePlay);
  }

  function togglePlay() {
    if (!sound || sound.state() === 'unloaded') return;
    if (isPlaying) {
      sound.pause();
    } else {
      sound.play();
    }
  }

  function updateProgress() {
    if (!sound || !isPlaying || !progressEl) return;
    const seek     = sound.seek() || 0;
    const duration = sound.duration() || 1;
    progressEl.style.width = (seek / duration * 100) + '%';
    progressRaf = requestAnimationFrame(updateProgress);
  }
}

/* ============================================================
   PERSONAPORTRAIT — script.js (PROFESSIONAL VERSION)
   ============================================================ */

// Photo cycling configuration
const PHOTO_ARRAY = [
  'photo1.png',
  'photo2.png',
  'photo3.png',
  'photo4.png'
];

let currentPhotoIndex = 0;
let photoRotationInterval = null;

document.addEventListener('DOMContentLoaded', function () {
  initializeStages();
  spawnPetals();
  initializePhotoRotation();
});

/* ================= INITIALIZATION ================= */

function initializeStages() {
  const envStage = document.getElementById('envelope-stage');
  const letStage = document.getElementById('letter-stage');
  const mainStage = document.getElementById('main-stage');

  if (envStage) {
    envStage.style.opacity = '1';
    envStage.style.visibility = 'visible';
  }
  if (letStage) letStage.classList.remove('active');
  if (mainStage) mainStage.classList.remove('active');
}

/* ================= PHOTO ROTATION ================= */

function initializePhotoRotation() {
  // Set initial photo
  rotateToNextPhoto(true);
  
  // Rotate photos every 8 seconds in main stage
  photoRotationInterval = setInterval(() => {
    if (isMainStageActive()) {
      rotateToNextPhoto();
    }
  }, 8000);
}

function rotateToNextPhoto(isInitial = false) {
  const portraitBg = document.getElementById('portraitBg');
  if (!portraitBg) return;

  // Update index
  currentPhotoIndex = (currentPhotoIndex + 1) % PHOTO_ARRAY.length;
  const photoPath = PHOTO_ARRAY[currentPhotoIndex];

  console.log('Loading photo:', photoPath, '(' + (currentPhotoIndex + 1) + '/4)');

  // For initial load, set immediately without fade
  if (!isInitial) {
    // Smooth fade out before changing image
    portraitBg.style.opacity = '0.5';
  }

  // Preload image to ensure smooth transition
  const img = new Image();
  
  img.onload = function () {
    console.log('Photo loaded successfully:', photoPath);
    
    // Set the background image
    portraitBg.style.backgroundImage = `url('${photoPath}')`;
    
    // Smooth fade in with requestAnimationFrame for better performance
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        portraitBg.style.opacity = '1';
      });
    });
  };
  
  img.onerror = function () {
    console.error('Failed to load photo:', photoPath);
    // Try to set it anyway in case it's a path issue
    portraitBg.style.backgroundImage = `url('${photoPath}')`;
    portraitBg.style.opacity = '1';
  };

  // Start loading the image
  img.src = photoPath;
}

function isMainStageActive() {
  const mainStage = document.getElementById('main-stage');
  return mainStage && mainStage.classList.contains('active');
}

/* ================= PETALS ================= */

function spawnPetals() {
  const bg = document.getElementById('petalsBg');
  if (!bg) return;

  const colors = ['#c9344a', '#e86070', '#f0a0b0', '#d4607a', '#ff8898'];

  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = Math.random() * -60 + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (8 + Math.random() * 8) + 'px';
    p.style.height = (12 + Math.random() * 10) + 'px';
    p.style.opacity = 0.1 + Math.random() * 0.15;
    p.style.animationDuration = (6 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    bg.appendChild(p);
  }
}

/* ================= ENVELOPE ================= */

let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const flap = document.getElementById('envFlap');
  const peek = document.getElementById('letterPeek');
  const seal = document.getElementById('waxSeal');
  const hint = document.querySelector('.tap-hint');

  if (seal) seal.classList.add('hide');
  if (hint) hint.style.opacity = '0';

  setTimeout(() => flap && flap.classList.add('open'), 200);
  setTimeout(() => peek && peek.classList.add('risen'), 700);
  setTimeout(showLetterStage, 1600);
}

function showLetterStage() {
  const envStage = document.getElementById('envelope-stage');
  const letStage = document.getElementById('letter-stage');

  if (envStage) {
    envStage.style.opacity = '0';
    envStage.style.visibility = 'hidden';
  }
  if (letStage) letStage.classList.add('active');

  // Letter now displays beautifully without rendering
  setTimeout(() => {
    console.log('Letter stage displayed');
  }, 400);
}

/* ================= TYPOGRAPHIC PORTRAIT ================= */

function renderTypoPortrait() {
  const canvas = document.getElementById('typoCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const words = [
    'love','you','always','forever','heart','smile','dream','light','mine',
    'beautiful','darling','soul','gentle','grace','tender','warmth','glow',
    'cherish','bloom','dear','adore','embrace','soft','calm','kind','sweet',
    'wonder','together','home','true','pure','fond','precious','breathe',
    'yours','infinity','magic','stars','radiant','precious','eternal'
  ];

  const INTERNAL_W = 700;
  const FONT_SIZE = 8;
  const COL_W = 36;
  const ROW_H = 10;

  const img = new Image();
  img.src = 'photo1.png';

  img.onload = function () {
    const aspect = img.naturalHeight / img.naturalWidth;
    const INTERNAL_H = Math.round(INTERNAL_W * aspect);

    const off = document.createElement('canvas');
    off.width = INTERNAL_W;
    off.height = INTERNAL_H;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, INTERNAL_W, INTERNAL_H);

    const data = octx.getImageData(0, 0, INTERNAL_W, INTERNAL_H).data;

    const containerW = canvas.parentElement?.clientWidth || 520;
    const scaleOut = containerW / INTERNAL_W;

    canvas.width = containerW;
    canvas.height = Math.round(INTERNAL_H * scaleOut);

    ctx.fillStyle = '#fdf5ec';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textBaseline = 'top';

    let wordIdx = 0;

    for (let y = 0; y < INTERNAL_H; y += ROW_H) {
      for (let x = 0; x < INTERNAL_W; x += COL_W) {
        const idx = (y * INTERNAL_W + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        if (a < 10) continue;

        const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        if (brightness > 0.92) continue;

        const t = 1 - brightness;
        const lightness = Math.round(15 + (1 - t) * 60);
        const alpha = 0.25 + t * 0.75;
        const fSize = Math.round(FONT_SIZE * (0.85 + t * 0.4));
        const italic = t > 0.5 ? 'italic ' : '';

        ctx.font = `${italic}${fSize}px "Cormorant Garamond", serif`;
        ctx.fillStyle = `hsla(350,65%,${lightness}%,${alpha})`;
        ctx.fillText(
          words[wordIdx % words.length],
          x * scaleOut,
          y * scaleOut
        );
        wordIdx++;
      }
    }

    canvas.style.opacity = '0';
    canvas.style.transition = 'opacity 1.6s ease';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => (canvas.style.opacity = '1'));
    });
  };

  img.onerror = function () {
    console.error('Failed to load portrait image: photo1.png');
  };
}

/* ================= TRANSITION TO MAIN ================= */

function transitionToMain() {
  const letStage = document.getElementById('letter-stage');
  const mainStage = document.getElementById('main-stage');

  if (!letStage || !mainStage) return;

  letStage.style.opacity = '0';
  letStage.style.transition = 'opacity 1s ease';

  setTimeout(() => {
    letStage.style.visibility = 'hidden';
    mainStage.classList.add('active');
    startMusic();
    spawnFloatingHearts();
    setupCardToggle();
  }, 900);
}

/* ================= CARD TOGGLE ================= */

let cardVisible = true;

function setupCardToggle() {
  const card = document.getElementById('messageCard');
  const hint = document.getElementById('toggleHint');
  const stage = document.getElementById('main-stage');

  if (!card || !hint || !stage) return;

  setTimeout(() => {
    card.style.animation = 'none';
    card.offsetHeight;
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    card.style.opacity = '1';
    card.style.transform = 'translateY(0) scale(1)';
    card.style.pointerEvents = 'all';

    hint.textContent = 'click the card to hide it';
    hint.style.opacity = '1';
    setTimeout(() => (hint.style.opacity = '0'), 3500);
  }, 2200);

  card.addEventListener('click', function (e) {
    e.stopPropagation();

    if (!cardVisible) return;
    cardVisible = false;

    card.style.opacity = '0';
    card.style.transform = 'translateY(12px) scale(0.96)';
    card.style.pointerEvents = 'none';

    hint.textContent = 'click anywhere to show again';
    hint.style.opacity = '1';
    setTimeout(() => (hint.style.opacity = '0'), 3500);
  });

  stage.addEventListener('click', function (e) {
    if (e.target.closest('.music-bar')) return;
    if (cardVisible) return;

    cardVisible = true;
    card.style.opacity = '1';
    card.style.transform = 'translateY(0) scale(1)';
    card.style.pointerEvents = 'all';

    hint.textContent = 'click the card to hide it';
    hint.style.opacity = '1';
    setTimeout(() => (hint.style.opacity = '0'), 3000);
  });
}

/* ================= MUSIC ================= */

function startMusic() {
  const music = document.getElementById('bgMusic');
  if (!music) {
    console.error('Audio element not found');
    return;
  }

  console.log('Starting music...', music.src);
  music.volume = 0;
  
  // Check if audio file can be loaded
  music.addEventListener('canplay', function onCanPlay() {
    console.log('Audio loaded and can play');
    music.removeEventListener('canplay', onCanPlay);
  });

  music.addEventListener('error', function(e) {
    console.error('Audio error:', e, music.error);
    if (music.error) {
      const errorCodes = {
        1: 'MEDIA_ERR_ABORTED',
        2: 'MEDIA_ERR_NETWORK', 
        3: 'MEDIA_ERR_DECODE',
        4: 'MEDIA_ERR_SRC_NOT_SUPPORTED'
      };
      console.error('Error code:', errorCodes[music.error.code]);
    }
  });

  // Add a small delay before attempting to play
  setTimeout(() => {
    attemptPlayAudio(music);
  }, 100);
}

function attemptPlayAudio(audio) {
  const playPromise = audio.play();
  
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        console.log('Audio playing successfully');
        fadeInMusic(audio);
      })
      .catch((error) => {
        console.log('Autoplay prevented, waiting for user click:', error.message);
        // Wait for user interaction
        document.addEventListener('click', () => {
          console.log('User clicked, attempting to play audio...');
          audio.play()
            .then(() => {
              console.log('Audio started after user click');
              fadeInMusic(audio);
            })
            .catch((err) => {
              console.error('Failed to play after user click:', err);
            });
        }, { once: true });
      });
  }
}

function fadeInMusic(audio) {
  let vol = 0;
  const targetVolume = 0.4;
  const fadeInterval = setInterval(() => {
    vol = Math.min(targetVolume, vol + 0.015);
    audio.volume = vol;
    if (vol >= targetVolume) {
      clearInterval(fadeInterval);
      console.log('Music faded in to', targetVolume);
    }
  }, 60);
}

/* ================= FLOATING HEARTS ================= */

function spawnFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  if (!container) return;

  const symbols = ['♥', '❤', '♡', '❥'];

  function addHeart() {
    const h = document.createElement('div');
    h.className = 'fheart';
    h.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    h.style.left = Math.random() * 100 + 'vw';
    h.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
    h.style.animationDuration = (7 + Math.random() * 10) + 's';
    h.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(h);
    setTimeout(() => h.remove(), 20000);
  }

  for (let i = 0; i < 8; i++) setTimeout(addHeart, i * 600);
  setInterval(addHeart, 2200);
}

/* ================= CLEANUP ================= */

window.addEventListener('beforeunload', function () {
  if (photoRotationInterval) {
    clearInterval(photoRotationInterval);
  }
});
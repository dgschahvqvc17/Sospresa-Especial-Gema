// ═══════════════════════════════════════
// FELIZ CUMPLEAÑOS GEMA — Main Script
// ═══════════════════════════════════════

// ─── Particles for cover ───
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 70; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random() * 5 + 2;
    p.style.width = s + 'px';
    p.style.height = s + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.bottom = '-10px';
    p.style.animationDuration = (Math.random() * 5 + 3) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.opacity = Math.random() * 0.6 + 0.2;
    container.appendChild(p);
  }
}

// ─── Section navigation ───
function switchSection(fromId, toId) {
  const from = document.getElementById(fromId);
  const to = document.getElementById(toId);
  if (from) {
    from.classList.remove('active');
    from.classList.add('exit');
    setTimeout(() => from.classList.remove('exit'), 800);
  }
  if (to) {
    setTimeout(() => {
      to.classList.add('active');
    }, 200);
  }
  // Scroll to top of page for safety
  window.scrollTo(0, 0);
}

// ─── Cover → Letter ───
function showLetter() {
  const btn = document.querySelector('.btn-cover');
  if (btn) { btn.style.transform = 'scale(0.95)'; btn.style.opacity = '0'; }
  switchSection('cover', 'letter-section');
}

// ─── Envelope open/close ───
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const env = document.getElementById('envelope');
  if (!env) return;

  env.classList.add('open');

  // Show the flower button after the letter is revealed
  setTimeout(() => {
    document.querySelector('.letter-footer').classList.add('show');
  }, 2500);

  // Auto-scroll the letter paper if content is long
  setTimeout(() => {
    const paper = document.querySelector('.letter-paper');
    if (paper) {
      paper.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 1200);
}

// ─── Letter → Flowers ───
function showFlowers() {
  const btn = document.querySelector('.btn-flowers');
  if (btn) { btn.style.transform = 'scale(0.95)'; btn.style.opacity = '0'; }

  const letterSection = document.getElementById('letter-section');
  if (letterSection) {
    letterSection.classList.remove('active');
    letterSection.classList.add('exit');
    setTimeout(() => letterSection.classList.remove('exit'), 800);
  }

  stopConfetti();

  const flowerSection = document.getElementById('flowers-section');
  if (flowerSection) {
    setTimeout(() => {
      flowerSection.classList.add('active');

      // Unpause flower animations
      const container = document.querySelector('.flowers-container');
      if (container) {
        container.classList.remove('paused');
      }
    }, 400);
  }

  window.scrollTo(0, 0);
}

// ─── Music autoplay helper ───
function initMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;
  // Try to play (most browsers require user interaction)
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Autoplay blocked — will be started on first user interaction
      const startAudio = () => {
        audio.play();
        document.removeEventListener('click', startAudio);
        document.removeEventListener('touchstart', startAudio);
      };
      document.addEventListener('click', startAudio);
      document.addEventListener('touchstart', startAudio);
    });
  }
}

// ─── Flowers → Surprises ───
function showSurprises() {
  const btn = document.querySelector('.btn-more');
  if (btn) { btn.style.transform = 'scale(0.95)'; btn.style.opacity = '0'; }

  const flowerSection = document.getElementById('flowers-section');
  if (flowerSection) {
    flowerSection.classList.remove('active');
    flowerSection.classList.add('exit');
    setTimeout(() => flowerSection.classList.remove('exit'), 800);
  }

  const surprisesSection = document.getElementById('surprises-section');
  if (surprisesSection) {
    setTimeout(() => {
      surprisesSection.classList.add('active');
      startConfetti();
      showSwipeHint();
    }, 400);
  }

  window.scrollTo(0, 0);
}

// ─── Confetti / Fireworks ───
let confettiInterval = null;
let fireworksInterval = null;

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  stopConfetti();
  const colors = ['#FFD700', '#FF6B35', '#FF1493', '#00CED1', '#FF4500', '#7B68EE', '#32CD32', '#FF69B4'];
  confettiInterval = setInterval(() => {
    for (let i = 0; i < 3; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.width = (Math.random() * 8 + 4) + 'px';
      c.style.height = (Math.random() * 8 + 4) + 'px';
      c.style.animationDuration = (Math.random() * 3 + 2) + 's';
      c.style.animationDelay = (Math.random() * 0.5) + 's';
      canvas.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  }, 200);
}

function stopConfetti() {
  if (confettiInterval) {
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
}

// ─── Open gift ───
function openGift(index) {
  const gifts = document.querySelectorAll('.gift');
  const gift = gifts[index];
  if (!gift) return;

  const overlay = gift.querySelector('.gift-overlay');
  if (!overlay) return;

  if (overlay.classList.contains('open')) return;

  // Animate lid
  const lid = gift.querySelector('.gift-lid');
  const body = gift.querySelector('.gift-body');
  if (lid) {
    lid.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
    lid.style.transform = 'translateY(-80%) rotateX(-120deg) scale(0.6)';
    lid.style.opacity = '0';
  }
  if (body) {
    body.style.transition = 'transform 0.4s ease';
    body.style.transform = 'translateY(4px)';
  }

  // Show overlay with message
  setTimeout(() => {
    overlay.classList.add('open');
  }, 400);

  // Fireworks on every gift
  setTimeout(() => launchFireworks(), 600);
}


// ─── Cake gift → Final section ───
function openCakeGift() {
  const gift = document.querySelector('.gift-cake');
  if (!gift) return;

  const overlay = gift.querySelector('.gift-overlay');
  if (!overlay) return;

  if (overlay.classList.contains('open')) return;

  const lid = gift.querySelector('.gift-lid');
  const body = gift.querySelector('.gift-body');
  if (lid) {
    lid.style.transition = 'transform 0.6s cubic-bezier(0.4,0,0.2,1)';
    lid.style.transform = 'translateY(-80%) rotateX(-120deg) scale(0.6)';
    lid.style.opacity = '0';
  }
  if (body) {
    body.style.transition = 'transform 0.4s ease';
    body.style.transform = 'translateY(4px)';
  }

  setTimeout(() => {
    overlay.classList.add('open');
  }, 400);

  setTimeout(() => launchFireworks(), 300);
  setTimeout(() => {
    const surprises = document.getElementById('surprises-section');
    if (surprises) {
      surprises.classList.remove('active');
      surprises.classList.add('exit');
      setTimeout(() => surprises.classList.remove('exit'), 800);
    }
    const finalSection = document.getElementById('final-section');
    if (finalSection) {
      setTimeout(() => finalSection.classList.add('active'), 200);
    }
    stopConfetti();
    setTimeout(() => {
      const container = document.getElementById('fireworks-container');
      if (container) {
        if (fireworksInterval) clearInterval(fireworksInterval);
        launchFireworks();
        setTimeout(launchFireworks, 600);
        setTimeout(launchFireworks, 1200);
        fireworksInterval = setInterval(launchFireworks, 2500);
      }
    }, 600);
  }, 1600);
}

// ─── Back to cover ───
function backToCover() {
  const finalSection = document.getElementById('final-section');
  if (finalSection) {
    finalSection.classList.remove('active');
    finalSection.classList.add('exit');
    setTimeout(() => finalSection.classList.remove('exit'), 800);
  }
  setTimeout(() => {
    window.location.reload();
  }, 600);
}

// ─── Fireworks (one-shot burst) ───
function launchFireworks() {
  const container = document.getElementById('fireworks-container');
  if (!container) return;

  const cx = Math.random() * 80 + 10;
  const cy = Math.random() * 60 + 10;
  const colors = ['#FFD700', '#FF1493', '#00CED1', '#FF4500', '#7B68EE', '#32CD32', '#FF69B4', '#FF6347', '#00FF7F'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'firework';
    const angle = (Math.PI * 2 * i) / 30;
    const dist = Math.random() * 120 + 60;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    p.style.cssText = `left: ${cx}%; top: ${cy}%; background: ${color}; --tx: ${tx}px; --ty: ${ty}px; width: ${Math.random() * 4 + 3}px; height: ${Math.random() * 4 + 3}px;`;
    container.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

// ─── Swipe hint for gifts ───
function showSwipeHint() {
  const hint = document.getElementById('swipeHint');
  if (!hint) return;
  hint.style.display = 'flex';

  const surprises = document.getElementById('surprises-section');
  if (!surprises) return;

  const hideHint = () => {
    hint.style.opacity = '0';
    hint.style.transform = 'translateY(20px)';
    setTimeout(() => {
      hint.style.display = 'none';
    }, 500);
    surprises.removeEventListener('scroll', hideHint);
    surprises.removeEventListener('touchmove', hideHint);
  };

  surprises.addEventListener('scroll', hideHint, { once: true });
  surprises.addEventListener('touchmove', hideHint, { once: true });

  setTimeout(() => {
    if (hint.style.display !== 'none') {
      hideHint();
    }
  }, 6000);
}

// ─── Init ───
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initMusic();
});

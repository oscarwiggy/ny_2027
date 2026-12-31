// --- 1. GENERATE TWINKLING STARS ---
const sky = document.getElementById('night-sky');
const starCount = window.innerWidth < 640 ? 90 : 150;

for (let i = 0; i < starCount; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const size = Math.random() * 2.5 + 0.5;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.animationDuration = `${Math.random() * 3 + 1.5}s`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  sky.appendChild(star);
}

// --- 2. RIBBON OPENING & CONFETTI ---
function openRibbon() {
  const overlay = document.getElementById('ribbon-overlay');
  const home = document.getElementById('home-screen');

  overlay.classList.add('ribbon-open');
  home.classList.add('visible');

  launchConfetti();

  setTimeout(() => {
    overlay.style.display = 'none';
  }, 1300);
}

// --- 3. MESSAGE NAVIGATION ---
function openMessage() {
  document.getElementById('message-screen').classList.add('active');
}

function closeMessage() {
  document.getElementById('message-screen').classList.remove('active');
}

// --- 4. CONFETTI EFFECT (DPR-AWARE) ---
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let confettiFrameId = null;
let viewW = window.innerWidth;
let viewH = window.innerHeight;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  canvas.width = Math.floor(viewW * dpr);
  canvas.height = Math.floor(viewH * dpr);
  canvas.style.width = `${viewW}px`;
  canvas.style.height = `${viewH}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchConfetti() {
  const colors = ['#60a5fa', '#93c5fd', '#ffffff', '#fbbf24', '#38bdf8'];
  const spread = Math.min(viewW, viewH) / 900;

  for (let i = 0; i < 160; i++) {
    confettiParticles.push({
      x: viewW / 2,
      y: viewH / 2,
      vx: (Math.random() - 0.5) * 18 * Math.max(0.7, spread),
      vy: (Math.random() - 0.7) * 18 * Math.max(0.7, spread) - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      gravity: 0.25,
      opacity: 1
    });
  }

  if (!confettiFrameId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, viewW, viewH);

  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.rotation += p.rotationSpeed;
    p.opacity -= 0.006;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();

    if (p.opacity <= 0) {
      confettiParticles.splice(i, 1);
    }
  }

  if (confettiParticles.length > 0) {
    confettiFrameId = requestAnimationFrame(animateConfetti);
  } else {
    confettiFrameId = null;
  }
}

// --- 5. GALLERY NAVIGATION ---
function openGallery() {
  const gallery = document.getElementById('gallery-screen');
  document.getElementById('message-screen').classList.remove('active');
  gallery.scrollTop = 0;
  gallery.classList.add('active');
}

function closeGallery() {
  document.getElementById('gallery-screen').classList.remove('active');
  document.getElementById('message-screen').classList.add('active');
}
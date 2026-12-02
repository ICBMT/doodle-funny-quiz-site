/* ════════════════════════════════════════════════════════════
   DOODLE BRAIN™ — main orchestrator
   GSAP choreography, cursor, preloader, confetti, counters.
   ════════════════════════════════════════════════════════════ */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';
import './three.js';
import { initQuiz } from './quiz.js';
import { initDoodle, initReviews } from './doodle.js';

gsap.registerPlugin(ScrollTrigger);
window.__gsap = gsap;

/* ───────────────────────── TOAST ───────────────────────── */
let toastTimer;
window.__toast = (msg) => {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
};

/* ───────────────────────── CONFETTI ───────────────────────── */
const CONFETTI_EMOJI = ['🎉', '⭐', '🧠', '✨', '🎈', '💖', '🔥', '✎'];
window.__confetti = (count = 50) => {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = CONFETTI_EMOJI[Math.floor(Math.random() * CONFETTI_EMOJI.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = '-40px';
    document.body.appendChild(piece);
    gsap.to(piece, {
      y: window.innerHeight + 100,
      x: `+=${(Math.random() - 0.5) * 240}`,
      rotation: Math.random() * 720 - 360,
      opacity: 0,
      duration: 1.6 + Math.random() * 1.4,
      delay: Math.random() * 0.4,
      ease: 'power1.in',
      onComplete: () => piece.remove(),
    });
  }
};

/* ───────────────────────── SPLIT TEXT ───────────────────────── */
function splitChars(el) {
  const text = el.textContent;
  el.textContent = '';
  el.setAttribute('aria-label', text);
  [...text].forEach((ch) => {
    const span = document.createElement('span');
    span.className = 'char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
  return el.querySelectorAll('.char');
}

document.querySelectorAll('[data-split]').forEach((el) => {
  if (el.closest('.hero-title')) return; // hero handled separately
  splitChars(el);
});

/* Hero split */
const heroChars = [];
document.querySelectorAll('.hero-title [data-split]').forEach((word) => {
  heroChars.push(...splitChars(word));
});

/* ───────────────────────── PRELOADER ───────────────────────── */
const preNotes = [
  'warming up your brain…',
  'hiding the answers…',
  'feeding Gerald the goldfish…',
  'inflating the confetti…',
  'sharpening the roasts…',
  'almost there. probably.',
];
let preProgress = 0;
const preFill = document.getElementById('preFill');
const prePct = document.getElementById('prePct');
const preNote = document.getElementById('preNote');

const preInterval = setInterval(() => {
  preProgress += Math.random() * 14 + 4;
  if (preProgress >= 100) {
    preProgress = 100;
    clearInterval(preInterval);
    finishPreload();
  }
  preFill.style.width = `${preProgress}%`;
  prePct.textContent = `${Math.floor(preProgress)}%`;
  preNote.textContent = preNotes[Math.min(Math.floor(preProgress / 20), preNotes.length - 1)];
}, 110);

function finishPreload() {
  const pre = document.getElementById('preloader');
  gsap.to(pre, {
    yPercent: -100, duration: .8, ease: 'power4.inOut', delay: .3,
    onComplete: () => { pre.remove(); heroIntro(); },
  });
  gsap.fromTo('#preLogo', { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .6, ease: 'back.out(2)' });
}

/* ───────────────────────── HERO INTRO ───────────────────────── */
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo('#heroKicker', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: .5 })
    .fromTo(heroChars, { y: 120, opacity: 0, rotate: () => gsap.utils.random(-25, 25) }, {
      y: 0, opacity: 1, rotate: 0, duration: .9, stagger: .035, ease: 'elastic.out(1, .55)',
    }, '-=.2')
    .fromTo('#squigglePath', { strokeDasharray: 1200, strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, '-=.5')
    .fromTo('#heroSub', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, '-=.6')
    .fromTo('#heroCta .btn', { y: 30, opacity: 0, scale: .9 }, { y: 0, opacity: 1, scale: 1, duration: .5, stagger: .1, ease: 'back.out(2)' }, '-=.4')
    .fromTo('#heroMeta', { opacity: 0 }, { opacity: 1, duration: .5 }, '-=.2')
    .fromTo('.sticker', { scale: 0, rotate: () => gsap.utils.random(-30, 30) }, {
      scale: 1, duration: .6, stagger: .08, ease: 'back.out(2.5)',
    }, '-=.5')
    .fromTo('.scroll-hint', { opacity: 0 }, { opacity: 1, duration: .5 }, '-=.3');

  /* Idle life: hero letters wave */
  heroChars.forEach((ch, i) => {
    gsap.to(ch, {
      y: -8, duration: .9 + Math.random() * .5, yoyo: true, repeat: -1,
      delay: i * .08, ease: 'sine.inOut',
    });
  });

  /* Squiggle redraw loop */
  gsap.to('#squigglePath', {
    strokeDashoffset: 0, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut',
    onRepeat: () => gsap.set('#squigglePath', { strokeDashoffset: 1200 }),
  });
}

/* ───────────────────────── CUSTOM CURSOR ───────────────────────── */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
const cursorLabel = document.getElementById('cursorLabel');
let mouse = { x: innerWidth / 2, y: innerHeight / 2 };
let ringPos = { x: mouse.x, y: mouse.y };

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  dot.style.left = `${mouse.x}px`;
  dot.style.top = `${mouse.y}px`;
}, { passive: true });

gsap.ticker.add(() => {
  ringPos.x += (mouse.x - ringPos.x) * 0.16;
  ringPos.y += (mouse.y - ringPos.y) * 0.16;
  ring.style.left = `${ringPos.x}px`;
  ring.style.top = `${ringPos.y}px`;
});

document.addEventListener('mouseover', (e) => {
  const target = e.target.closest('[data-hover], a, button, .quiz-card, .review-card, summary, select, input, textarea');
  if (target) {
    ring.classList.add('is-hover');
    cursorLabel.textContent = target.dataset.cursor || '';
  } else {
    ring.classList.remove('is-hover');
  }
});
document.addEventListener('mousedown', () => ring.classList.add('is-down'));
document.addEventListener('mouseup', () => ring.classList.remove('is-down'));

/* ───────────────────────── MAGNETIC BUTTONS ───────────────────────── */
document.querySelectorAll('[data-magnetic]').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * .3, y: y * .3, duration: .3, ease: 'power2.out' });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(el, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' });
  });
});

/* ───────────────────────── 3D TILT ───────────────────────── */
document.addEventListener('mouseover', (e) => {
  const card = e.target.closest('[data-tilt]');
  if (!card || card._tiltBound) return;
  card._tiltBound = true;
  card.addEventListener('mousemove', (ev) => {
    const rect = card.getBoundingClientRect();
    const rx = ((ev.clientY - rect.top) / rect.height - .5) * -14;
    const ry = ((ev.clientX - rect.left) / rect.width - .5) * 14;
    gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 700, duration: .4, ease: 'power2.out' });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: .6, ease: 'elastic.out(1,.5)' });
  });
});

/* ───────────────────────── MARQUEES ───────────────────────── */
function buildMarquee(id, items) {
  const track = document.getElementById(id);
  const chunk = items.map(t => `<span class="marquee-item">${t} <span class="star">★</span></span>`).join('');
  track.innerHTML = chunk + chunk + chunk + chunk;
  gsap.to(track, {
    xPercent: -50, duration: 22, ease: 'none', repeat: -1,
  });
}
buildMarquee('marquee1', ['100% unnecessary', '0% useful', 'certified silly', 'no refunds (it\'s free)', 'brain melting in progress', 'Gerald approved']);
buildMarquee('marquee2', ['take the quiz', 'draw a potato', 'leave a review', 'get roasted', 'repeat', 'doodle brain forever']);

/* ───────────────────────── SCROLL ANIMATIONS ───────────────────────── */
/* Manifesto word reveal */
const manifesto = document.getElementById('manifestoText');
{
  const words = manifesto.textContent.trim().split(/\s+/);
  manifesto.innerHTML = words.map(w => {
    const isEm = w === 'public' || w === 'service';
    return `<span class="mword ${isEm ? 'em' : ''}">${w}</span>`;
  }).join(' ');
  gsap.to('.mword', {
    opacity: 1, stagger: .06, ease: 'none',
    scrollTrigger: { trigger: manifesto, start: 'top 80%', end: 'bottom 45%', scrub: true },
  });
}

/* Section titles: chars fly in */
document.querySelectorAll('[data-split-title]').forEach((title) => {
  const chars = splitChars(title);
  gsap.fromTo(chars, { y: 60, opacity: 0, rotate: () => gsap.utils.random(-12, 12) }, {
    y: 0, opacity: 1, rotate: 0, duration: .7, stagger: .02, ease: 'back.out(1.8)',
    scrollTrigger: { trigger: title, start: 'top 85%', once: true },
  });
});

/* Generic reveals */
document.querySelectorAll('.section-tag, .section-sub, .manifesto-sign').forEach((el) => {
  gsap.fromTo(el, { y: 30, opacity: 0 }, {
    y: 0, opacity: 1, duration: .6, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  });
});

/* Quiz cards stagger */
gsap.fromTo('.quiz-card', { y: 80, opacity: 0, rotate: () => gsap.utils.random(-4, 4) }, {
  y: 0, opacity: 1, rotate: 0, duration: .7, stagger: .09, ease: 'back.out(1.6)',
  scrollTrigger: { trigger: '#quizGrid', start: 'top 85%', once: true },
});

/* Stat counters */
document.querySelectorAll('.stat-num').forEach((el) => {
  const target = parseInt(el.dataset.count, 10);
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target, duration: 2, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString(); },
  });
});
gsap.fromTo('.stat-card', { y: 50, opacity: 0 }, {
  y: 0, opacity: 1, duration: .6, stagger: .1, ease: 'back.out(1.7)',
  scrollTrigger: { trigger: '#stats', start: 'top 85%', once: true },
});

/* Hero parallax on scroll */
gsap.to('.hero-title', {
  yPercent: -18, opacity: .25, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
});
gsap.to('.hero-stickers', {
  yPercent: 30, ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
});

/* Floating stickers idle */
document.querySelectorAll('[data-float]').forEach((el, i) => {
  gsap.to(el, { y: -12, duration: 1.6 + i * .2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to(el, { rotate: '+=4', duration: 2 + i * .3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
});

/* FAQ open animation */
document.querySelectorAll('.faq').forEach((faq) => {
  faq.addEventListener('toggle', () => {
    if (faq.open) {
      gsap.fromTo(faq.querySelector('p'), { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: 'power2.out' });
    }
  });
});

/* ───────────────────────── NAV ───────────────────────── */
const nav = document.getElementById('nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 60);
  if (y > 300 && y > lastScroll + 5) nav.classList.add('hidden');
  else if (y < lastScroll - 5) nav.classList.remove('hidden');
  lastScroll = y;
}, { passive: true });

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  if (mobileMenu.classList.contains('open')) {
    gsap.fromTo('.mobile-menu a', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .07, ease: 'back.out(2)' });
  }
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ───────────────────────── BRAIN STATUS ───────────────────────── */
const brainStatuses = [
  'BRAIN: MELTING', 'BRAIN: MELTED', 'BRAIN: POTATO', 'BRAIN: LOADING…',
  'BRAIN: 404 NOT FOUND', 'BRAIN: SNACKING', 'BRAIN: VIBING', 'BRAIN: GERONIMO',
];
const brainEl = document.getElementById('brainStatusText');
let brainIdx = 0;
setInterval(() => {
  brainIdx = (brainIdx + 1) % brainStatuses.length;
  brainEl.textContent = brainStatuses[brainIdx];
}, 4000);

/* ───────────────────────── LIVE STATS TICKER ───────────────────────── */
setInterval(() => {
  const cards = document.querySelectorAll('.stat-num');
  if (!cards.length) return;
  const idx = Math.floor(Math.random() * 3); // first 3 tick up
  const el = cards[idx];
  const current = parseInt(el.textContent.replace(/,/g, ''), 10) || 0;
  el.textContent = (current + Math.floor(Math.random() * 7 + 1)).toLocaleString();
}, 3000);

/* ───────────────────────── EASTER EGG: logo x5 ───────────────────────── */
let logoClicks = 0;
document.getElementById('logoBtn').addEventListener('click', () => {
  logoClicks += 1;
  if (logoClicks === 5) {
    window.__confetti(80);
    window.__toast('🧠 You found the secret. Gerald is proud. Gerald forgot why.');
    logoClicks = 0;
  }
});

/* ───────────────────────── INIT MODULES ───────────────────────── */
initQuiz();
initDoodle();
initReviews();

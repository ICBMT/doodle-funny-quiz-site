/* ════════════════════════════════════════════════════════════
   DOODLE BRAIN™ — doodle canvas + review wall
   ════════════════════════════════════════════════════════════ */

const LS_DOODLES = 'doodle-brain-doodles';
const LS_REVIEWS = 'doodle-brain-reviews';
const LS_LIKES = 'doodle-brain-likes';

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* quota */ }
}

/* ───────────────────────── DOODLE CANVAS ───────────────────────── */
export function initDoodle() {
  const canvas = document.getElementById('doodleCanvas');
  const ctx = canvas.getContext('2d');
  const wrap = canvas.parentElement;
  const hint = document.getElementById('doodleHint');

  let color = '#141414';
  let size = 7;
  let drawing = false;
  let last = null;
  let hasDrawn = false;

  function setup() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prev = hasDrawn ? canvas.toDataURL() : null;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (prev) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
      img.src = prev;
    }
  }
  setup();
  window.addEventListener('resize', setup);

  function pos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    last = pos(e);
    canvas.setPointerCapture(e.pointerId);
    if (!hasDrawn) { hasDrawn = true; wrap.classList.add('drawn'); }
    dot(last);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  });

  const stop = () => { drawing = false; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);
  canvas.addEventListener('pointerleave', stop);

  function dot(p) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Tools */
  document.getElementById('toolColors').addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch');
    if (!btn) return;
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    color = btn.dataset.color;
  });

  document.getElementById('toolSizes').addEventListener('click', (e) => {
    const btn = e.target.closest('.size-btn');
    if (!btn) return;
    document.querySelectorAll('.size-btn').forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    size = parseInt(btn.dataset.size, 10);
  });

  document.getElementById('doodleClear').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawn = false;
    wrap.classList.remove('drawn');
    if (window.__toast) window.__toast('🧹 Canvas cleared. A fresh crime scene.');
  });

  document.getElementById('doodlePin').addEventListener('click', () => {
    if (!hasDrawn) {
      if (window.__toast) window.__toast('✏️ Draw something first! Even a potato counts.');
      return;
    }
    const doodles = load(LS_DOODLES, []);
    doodles.unshift({
      id: Date.now(),
      img: canvas.toDataURL('image/png'),
      author: 'You (legend)',
      likes: 0,
      rot: (Math.random() * 6 - 3).toFixed(1),
    });
    save(LS_DOODLES, doodles.slice(0, 24));
    renderGallery();
    if (window.__confetti) window.__confetti(40);
    if (window.__toast) window.__toast('📌 Pinned to the wall! The world will judge you now.');
    // scroll gallery into view
    document.getElementById('doodleGallery').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  renderGallery();
}

function renderGallery() {
  const gallery = document.getElementById('doodleGallery');
  const doodles = load(LS_DOODLES, []);
  gallery.innerHTML = '';

  if (!doodles.length) {
    gallery.innerHTML = '<p class="gallery-empty" id="galleryEmpty">The wall is empty. Coward. Draw something.</p>';
    return;
  }

  doodles.forEach((d) => {
    const fig = document.createElement('figure');
    fig.className = 'doodle-pin';
    fig.style.setProperty('--rot', `${d.rot}deg`);
    fig.innerHTML = `
      <img src="${d.img}" alt="Doodle by ${d.author}" />
      <figcaption><span>✎ ${d.author}</span><span class="pin-likes">♥ ${d.likes}</span></figcaption>
    `;
    fig.addEventListener('click', () => {
      d.likes += 1;
      save(LS_DOODLES, load(LS_DOODLES, []).map(x => x.id === d.id ? d : x));
      fig.querySelector('.pin-likes').textContent = `♥ ${d.likes}`;
      if (window.__gsap) window.__gsap.fromTo(fig, { scale: .95 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.5)' });
    });
    gallery.appendChild(fig);
  });

  if (window.__gsap) {
    window.__gsap.fromTo('.doodle-pin', { y: 30, opacity: 0, rotate: 3 }, { y: 0, opacity: 1, rotate: 0, duration: .5, stagger: .06, ease: 'back.out(1.7)' });
  }
}

/* ───────────────────────── REVIEW WALL ───────────────────────── */
const SEED_REVIEWS = [
  { name: 'Chad from Ohio', country: '🇺🇸 USA', stars: 5, text: 'I came for a quiz and stayed because my result called me a "potato with Wi-Fi" and honestly? Accurate. I\'ve never felt so seen. 10/10 would be roasted again.', likes: 1284, verified: true, time: Date.now() - 86400000 * 1 },
  { name: 'Yuki 🇯🇵', country: '🇯🇵 Japan', stars: 5, text: 'Took the Gremlin quiz at 3 AM. Got Chaos Gremlin. My cat left the room. My plants filed a complaint. This site understands me better than my own family.', likes: 1102, verified: true, time: Date.now() - 86400000 * 2 },
  { name: 'Big Mike', country: '🇬🇧 UK', stars: 4, text: 'The doodle wall is a crime scene and I contributed. My drawing of a potato got 47 likes. I peaked. I\'m done. This is my legacy now.', likes: 987, verified: true, time: Date.now() - 86400000 * 3 },
  { name: 'Priya', country: '🇮🇳 India', stars: 5, text: 'My spirit animal is a raccoon and I have never been so called out in my life. I eat trash. I wear a mask. I wash my food. This is not a quiz, this is a documentary.', likes: 876, verified: true, time: Date.now() - 86400000 * 4 },
  { name: 'Lucas 🇧🇷', country: '🇧🇷 Brazil', stars: 5, text: 'I ghosted my friends, took the Ghosting quiz, and got "Professional Ghost." I have never been so proud and so ashamed at the same time. Art.', likes: 743, verified: false, time: Date.now() - 86400000 * 5 },
  { name: 'Sofia', country: '🇪🇸 Spain', stars: 4, text: 'The animations on this site are unhinged in the best way. Every letter moves. Every button squishes. I came for a quiz, I stayed for the vibes. My brain is melting in a good way.', likes: 692, verified: true, time: Date.now() - 86400000 * 6 },
  { name: 'Dmitri', country: '🇷🇺 Russia', stars: 3, text: 'It told me I\'m a "mild inconvenience." I have been thinking about this for 3 days. I signal when I turn. I whisper in libraries. The quiz is wrong. Or is it? I need answers.', likes: 534, verified: false, time: Date.now() - 86400000 * 7 },
  { name: 'Aisha', country: '🇵🇰 Pakistan', stars: 5, text: 'Took all six quizzes. My results: Goldfish, Chaos Gremlin, Public Nuisance, Raccoon, Professional Ghost, and "The Office But It\'s Your Brain." I am a whole universe of chaos. Thank you.', likes: 1203, verified: true, time: Date.now() - 86400000 * 8 },
  { name: 'Tom from Sydney', country: '🇦🇺 Australia', stars: 5, text: 'The Three.js background, the squishy buttons, the confetti — this site has more personality than most humans I know. I\'ve sent it to everyone I\'ve ever met. Including my enemies.', likes: 658, verified: true, time: Date.now() - 86400000 * 9 },
  { name: 'Anonymous Coward', country: '🌍 Earth', stars: 2, text: 'It said I\'m a "potato with Wi-Fi." I have been staring at the wall for an hour. I don\'t know what to do with this information. I don\'t know who I am anymore. 2 stars because it\'s probably true.', likes: 891, verified: false, time: Date.now() - 86400000 * 10 },
  { name: 'Emma 🇨🇦', country: '🇨🇦 Canada', stars: 5, text: 'I drew a doodle, pinned it, and someone from Brazil liked it. We\'re friends now. This site is building international relations one potato at a time.', likes: 445, verified: true, time: Date.now() - 86400000 * 11 },
  { name: 'Kenji', country: '🇯🇵 Japan', stars: 4, text: 'The manifesto says "this is a public service." I believe it. I took the quiz, got roasted, drew a doodle, left a review. I have completed the circle of life. I am at peace.', likes: 389, verified: false, time: Date.now() - 86400000 * 12 },
];

const AVATAR_COLORS = ['#FF4D8D', '#FFD02F', '#4D7CFE', '#3DDC97', '#9B5DE5', '#FF8A3D'];
let reviewFilter = 'all';
let reviewSort = 'new';

function getReviews() {
  const stored = load(LS_REVIEWS, null);
  if (!stored) {
    save(LS_REVIEWS, SEED_REVIEWS);
    return [...SEED_REVIEWS];
  }
  return stored;
}

function starsHTML(n) {
  let html = '';
  for (let i = 1; i <= 5; i++) html += `<span class="${i <= n ? '' : 'off'}">★</span>`;
  return html;
}

function timeAgo(t) {
  const s = Math.floor((Date.now() - t) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

export function renderReviews() {
  const grid = document.getElementById('reviewGrid');
  const likes = load(LS_LIKES, {});
  let reviews = getReviews();

  if (reviewFilter !== 'all') reviews = reviews.filter(r => r.stars === parseInt(reviewFilter, 10));

  if (reviewSort === 'top') reviews = [...reviews].sort((a, b) => b.likes - a.likes);
  else if (reviewSort === 'stars') reviews = [...reviews].sort((a, b) => b.stars - a.stars || b.likes - a.likes);
  else if (reviewSort === 'roast') reviews = [...reviews].sort((a, b) => a.stars - b.stars || b.likes - a.likes);
  else reviews = [...reviews].sort((a, b) => b.time - a.time);

  grid.innerHTML = '';

  if (!reviews.length) {
    grid.innerHTML = '<p class="review-empty">No reviews here. The silence is deafening. Be the first to yell.</p>';
    return;
  }

  reviews.forEach((r, i) => {
    const card = document.createElement('article');
    card.className = 'review-card';
    card.style.setProperty('--rot', `${(i % 3 - 1) * 0.8}deg`);
    const initial = (r.name || '?').trim()[0].toUpperCase();
    const color = AVATAR_COLORS[(r.name.charCodeAt(0) || 0) % AVATAR_COLORS.length];
    const liked = !!likes[r.id || r.name + r.time];
    card.innerHTML = `
      <div class="review-card-top">
        <div class="review-avatar" style="background:${color}">${initial}</div>
        <div>
          <div class="review-name">${escapeHTML(r.name)}</div>
          <div class="review-country">${escapeHTML(r.country)} · ${timeAgo(r.time)}</div>
        </div>
      </div>
      <div class="review-stars">${starsHTML(r.stars)}</div>
      <p class="review-text">"${escapeHTML(r.text)}"</p>
      <div class="review-foot">
        ${r.verified ? '<span class="review-verified">✓ VERIFIED BRAIN</span>' : '<span class="review-verified" style="background:var(--paper)">UNVERIFIED (COWARD)</span>'}
        <button class="review-like ${liked ? 'liked' : ''}" data-hover>♥ ${r.likes}</button>
      </div>
    `;
    const likeBtn = card.querySelector('.review-like');
    likeBtn.addEventListener('click', () => {
      const all = getReviews();
      const idx = all.findIndex(x => (x.id || x.name + x.time) === (r.id || r.name + r.time));
      if (idx === -1) return;
      const key = r.id || r.name + r.time;
      if (likes[key]) { all[idx].likes -= 1; delete likes[key]; }
      else { all[idx].likes += 1; likes[key] = true; }
      save(LS_REVIEWS, all);
      save(LS_LIKES, likes);
      likeBtn.textContent = `♥ ${all[idx].likes}`;
      likeBtn.classList.toggle('liked', !!likes[key]);
      if (window.__gsap) window.__gsap.fromTo(likeBtn, { scale: 1.3 }, { scale: 1, duration: .4, ease: 'elastic.out(1,.5)' });
    });
    grid.appendChild(card);
  });

  if (window.__gsap) {
    window.__gsap.fromTo('.review-card', { y: 40, opacity: 0, rotate: 2 }, { y: 0, opacity: 1, rotate: 0, duration: .55, stagger: .05, ease: 'power3.out', overwrite: true });
  }
}

function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function initReviews() {
  renderReviews();

  document.getElementById('reviewFilters').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    reviewFilter = chip.dataset.filter;
    renderReviews();
  });

  document.getElementById('reviewSort').addEventListener('change', (e) => {
    reviewSort = e.target.value;
    renderReviews();
  });

  /* Star picker */
  let selectedStars = 0;
  const starBtns = document.querySelectorAll('#starPicker button');
  const starLabel = document.getElementById('starLabel');
  const STAR_LABELS = ['', '1 star. Bold.', '2 stars. Ouch.', '3 stars. Mid.', '4 stars. Nice!', '5 stars. LEGEND.'];

  starBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedStars = parseInt(btn.dataset.star, 10);
      starBtns.forEach(b => b.classList.toggle('on', parseInt(b.dataset.star, 10) <= selectedStars));
      starLabel.textContent = STAR_LABELS[selectedStars];
      if (window.__gsap) window.__gsap.fromTo(btn, { scale: 1.6, rotate: -15 }, { scale: 1, rotate: 0, duration: .4, ease: 'elastic.out(1,.5)' });
    });
  });

  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('revName').value.trim();
    const country = document.getElementById('revCountry').value.trim();
    const text = document.getElementById('revText').value.trim();

    if (!name || !country || !text) {
      if (window.__toast) window.__toast('✍️ Fill in everything, legend. Even the country.');
      return;
    }
    if (!selectedStars) {
      if (window.__toast) window.__toast('★ Tap a star first. We need to know your pain level.');
      return;
    }

    const all = getReviews();
    all.unshift({
      id: 'u' + Date.now(),
      name, country, stars: selectedStars, text,
      likes: 0, verified: false, time: Date.now(),
    });
    save(LS_REVIEWS, all);

    e.target.reset();
    selectedStars = 0;
    starBtns.forEach(b => b.classList.remove('on'));
    starLabel.textContent = 'Tap a star, legend';

    reviewFilter = 'all';
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
    renderReviews();
    if (window.__confetti) window.__confetti(50);
    if (window.__toast) window.__toast('🌍 Review posted! The world has been notified.');
  });
}

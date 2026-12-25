/* UNITDEA — Results Week 2 · app */

// ===== VIDEO CONFIG =====
// Чтобы заменить локальные файлы на внешние ссылки — поменяй src/poster здесь.
const VIDEOS = [
  {
    num: '01',
    title: '«Ты пахнешь как любовь»',
    sku: 'U-CAREMB-09',
    dur: '0:40',
    src: 'assets/videos/ep2_love.mp4',
    poster: 'assets/posters/ep2_love.jpg',
  },
  {
    num: '02',
    title: 'UniPlush 4-в-1 · поп-арт панно',
    sku: 'арт. 1910127963',
    dur: '0:45',
    src: 'assets/videos/ep3_uniplush.mp4',
    poster: 'assets/posters/ep3_uniplush.jpg',
  },
  {
    num: '03',
    title: '«Тюльпан на подрамнике»',
    sku: 'U-CAREMB-13',
    dur: '0:55',
    src: 'assets/videos/ep4_tulip.mp4',
    poster: 'assets/posters/ep4_tulip.jpg',
  },
  {
    num: '04',
    title: '«Мемные животные»',
    sku: 'U-UniMagnet-01',
    dur: '0:54',
    src: 'assets/videos/ep5_memes.mp4',
    poster: 'assets/posters/ep5_memes.jpg',
  },
  {
    num: '05',
    title: '«Анти-скролл терапия»',
    sku: 'U-UniMagnet-10',
    dur: '0:56',
    src: 'assets/videos/ep6_antiscroll.mp4',
    poster: 'assets/posters/ep6_antiscroll.jpg',
  },
];

// ===== WEEK PLAN =====
// tracks: mila / businka / null(пусто)
const DAYS = [
  { d: 'ПН', mila: 'Публикация эпизода 2 · старт 3D-референсов и оценки качества', businka: 'Публикация видео 1' },
  { d: 'ВТ', mila: 'Рендер 3D-референсов · улучшение качества', businka: 'Публикация видео 2 · разработка новых эпизодов' },
  { d: 'СР', mila: 'Публикация эпизода 3', businka: 'Генерация и сборка новых эпизодов' },
  { d: 'ЧТ', mila: 'Публикация эпизода 4 · фиксация стоимости видео', businka: 'Разработка и генерация' },
  { d: 'ПТ', mila: 'Публикация эпизода 5 · тест 3D-референсов', businka: 'Монтаж и сборка роликов' },
  { d: 'СБ', mila: 'Публикация эпизода 6', businka: 'Продолжение работ' },
  { d: 'ВС', mila: 'Статистика по публикациям · план на 4-ю неделю', businka: 'Подготовка роликов к след. неделе' },
];

// ===== RENDER GALLERY =====
const grid = document.getElementById('videoGrid');
VIDEOS.forEach((v, i) => {
  const card = document.createElement('article');
  card.className = 'video-card reveal';
  card.style.setProperty('--index', i);
  card.dataset.index = i;
  card.innerHTML = `
    <img src="${v.poster}" alt="${v.title}" loading="lazy">
    <span class="v-num">${v.num}</span>
    <span class="v-dur">${v.dur}</span>
    <span class="v-play" aria-hidden="true">
      <svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>
    </span>
    <div class="v-info">
      <div class="v-title">${v.title}</div>
      <div class="v-sku">${v.sku}</div>
    </div>`;
  card.addEventListener('click', () => openPlayer(i));
  grid.appendChild(card);
});

// ===== RENDER WEEK GRID =====
const weekGrid = document.getElementById('weekGrid');
DAYS.forEach((day, i) => {
  const cell = document.createElement('div');
  cell.className = 'day-cell reveal';
  cell.style.setProperty('--index', i);
  const mila = day.mila ? `<div class="task task--mila">${day.mila}</div>` : '<div class="task task--empty">—</div>';
  const businka = day.businka ? `<div class="task task--businka">${day.businka}</div>` : '<div class="task task--empty">—</div>';
  cell.innerHTML = `
    <div class="day-head">${day.d}</div>
    <div class="day-body">${mila}${businka}</div>`;
  weekGrid.appendChild(cell);
});

// ===== SCROLL REVEAL =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ===== PLAYER =====
const player = document.getElementById('player');
const playerVideo = document.getElementById('playerVideo');
const playerTitle = document.getElementById('playerTitle');
const playerCounter = document.getElementById('playerCounter');
const playerProgress = document.getElementById('playerProgress');
let current = 0;

function pad(n) { return String(n).padStart(2, '0'); }

function loadVideo(i) {
  current = (i + VIDEOS.length) % VIDEOS.length;
  const v = VIDEOS[current];
  playerVideo.src = v.src;
  playerVideo.poster = v.poster;
  playerTitle.textContent = `${v.title} · ${v.sku}`;
  playerCounter.textContent = `${pad(current + 1)} / ${pad(VIDEOS.length)}`;
  playerProgress.style.width = '0%';
  playerVideo.play().catch(() => {});
}

function openPlayer(i) {
  loadVideo(i);
  player.classList.add('is-open');
  player.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  player.classList.remove('is-open');
  player.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  playerVideo.pause();
}

function step(d) { loadVideo(current + d); }

document.getElementById('playerClose').addEventListener('click', closePlayer);
player.querySelector('.player-backdrop').addEventListener('click', closePlayer);
document.getElementById('playerPrev').addEventListener('click', () => step(-1));
document.getElementById('playerNext').addEventListener('click', () => step(1));

playerVideo.addEventListener('timeupdate', () => {
  if (playerVideo.duration) {
    playerProgress.style.width = (playerVideo.currentTime / playerVideo.duration * 100) + '%';
  }
});
playerVideo.addEventListener('ended', () => step(1));

document.addEventListener('keydown', (e) => {
  if (!player.classList.contains('is-open')) return;
  if (e.key === 'Escape') closePlayer();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
});

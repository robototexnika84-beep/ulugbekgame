/* =========================================================
   BEK_GAME — Interactive Gaming Platform Engine (Vanilla ES6+)
   Features: Web Crypto PBKDF2 Auth, 16 Playable Mini-Games,
   Search, Age Filters, Sorting, Dark/Light Mode, LocalStorage
   ========================================================= */

'use strict';

// ---------- 1. GAME CATALOG DATA (16 GAMES ACROSS 4 AGE GROUPS) ----------
const GAMES_DATA = [
  // A. 3-5 YOSH — KICHKINTOYLAR
  {
    id: 'color-finder',
    title: 'Ranglarni topish',
    ageGroup: '3-5',
    ageLabel: '3–5 yosh',
    rating: 4.9,
    featured: true,
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    description: 'Ekranda ko‘rsatilgan yorqin rangni toping va kichkintoylar bilan ranglarni o‘rganing!'
  },
  {
    id: 'shape-match',
    title: 'Shakllarni moslashtirish',
    ageGroup: '3-5',
    ageLabel: '3–5 yosh',
    rating: 4.8,
    featured: false,
    icon: '⭐',
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80',
    description: 'Doira, kvadrat, uchburchak va yulduz shakllarini to‘g‘ri nomiga moslashtiring.'
  },
  {
    id: 'animal-finder',
    title: 'Hayvonlarni topish',
    ageGroup: '3-5',
    ageLabel: '3–5 yosh',
    rating: 4.9,
    featured: false,
    icon: '🦁',
    image: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80',
    description: 'Yoqimtoy hayvonlarning ovozi va ko‘rinishiga qarab ularning nomini toping.'
  },
  {
    id: 'memory-match',
    title: 'Memory Match',
    ageGroup: '3-5',
    ageLabel: '3–5 yosh',
    rating: 5.0,
    featured: true,
    icon: '🃏',
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=800&q=80',
    description: 'Yopiq kartochkalar ortidagi bir xil hayvonlarni topib xotirani kuchaytiring.'
  },

  // B. 6-9 YOSH — BOSHLANG'ICH SINF
  {
    id: 'fast-math',
    title: 'Tezkor matematika',
    ageGroup: '6-9',
    ageLabel: '6–9 yosh',
    rating: 4.9,
    featured: true,
    icon: '➕',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
    description: 'Qo‘shish, ayirish, ko‘paytirish va bo‘lish misollarini vaqt tugashidan oldin yeching.'
  },
  {
    id: 'word-builder',
    title: 'So‘z yasash',
    ageGroup: '6-9',
    ageLabel: '6–9 yosh',
    rating: 4.7,
    featured: false,
    icon: '🔤',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
    description: 'Aralashib ketgan harflardan to‘g‘ri o‘zbekcha so‘zni tuzing va ball to‘plang.'
  },
  {
    id: 'logic-sequence',
    title: 'Mantiqiy ketma-ketlik',
    ageGroup: '6-9',
    ageLabel: '6–9 yosh',
    rating: 4.8,
    featured: false,
    icon: '🔢',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
    description: 'Sonlar va shakllar orasidagi yashirin qonuniyatni topib keyingi elementni aniqlang.'
  },
  {
    id: 'math-challenge',
    title: 'Matematika Challenge',
    ageGroup: '6-9',
    ageLabel: '6–9 yosh',
    rating: 4.9,
    featured: false,
    icon: '🏅',
    image: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&w=800&q=80',
    description: '10 bosqichli qiziqarli matematik savollar ketma-ketligida rekord o‘rnating.'
  },

  // C. 10-15 YOSH — O'SMIRLAR
  {
    id: 'game-2048',
    title: '2048 Klassik',
    ageGroup: '10-15',
    ageLabel: '10–15 yosh',
    rating: 5.0,
    featured: true,
    icon: '🧊',
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=800&q=80',
    description: 'Bir xil raqamli bloklarni birlashtiring va afsonaviy 2048 plitkasiga yeting!'
  },
  {
    id: 'maze-runner',
    title: 'Labirint',
    ageGroup: '10-15',
    ageLabel: '10–15 yosh',
    rating: 4.8,
    featured: false,
    icon: '🧭',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    description: 'Murakkab yo‘laklar orasidan eng qisqa yo‘lni topib chiqish eshigiga yetib boring.'
  },
  {
    id: 'teen-iq-test',
    title: 'IQ Test',
    ageGroup: '10-15',
    ageLabel: '10–15 yosh',
    rating: 4.9,
    featured: false,
    icon: '🧠',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80',
    description: 'O‘smirlar uchun maxsus mantiqiy savollar to‘plami bilan intellekt darajangizni sinang.'
  },
  {
    id: 'number-puzzle-15',
    title: 'Sonli jumboq (15-Puzzle)',
    ageGroup: '10-15',
    ageLabel: '10–15 yosh',
    rating: 4.7,
    featured: false,
    icon: '🔢',
    image: 'https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=800&q=80',
    description: '1 dan 15 gacha bo‘lgan raqamlarni eng kam yurish bilan tartibga keltiring.'
  },

  // D. 16-20 YOSH — YOSHLAR
  {
    id: 'advanced-iq',
    title: 'Advanced IQ Test',
    ageGroup: '16-20',
    ageLabel: '16–20 yosh',
    rating: 4.9,
    featured: false,
    icon: '🎓',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    description: 'Analitik fikrlash va chuqur mantiqni talab qiluvchi murakkab intellektual test.'
  },
  {
    id: 'reaction-test',
    title: 'Reaction Test (ms)',
    ageGroup: '16-20',
    ageLabel: '16–20 yosh',
    rating: 5.0,
    featured: true,
    icon: '⚡',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    description: 'Ekran yashil rangga kirishi bilanoq bosing! Reaksiya tezligingizni millisekundda o‘lchang.'
  },
  {
    id: 'chess-puzzles',
    title: 'Shaxmat jumboqlari',
    ageGroup: '16-20',
    ageLabel: '16–20 yosh',
    rating: 4.9,
    featured: false,
    icon: '♟️',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80',
    description: '1 yurishda mot! Haqiqiy shaxmat taxtasida g‘alaba keltiruvchi yurishni toping.'
  },
  {
    id: 'strategic-challenge',
    title: 'Strategic Challenge',
    ageGroup: '16-20',
    ageLabel: '16–20 yosh',
    rating: 4.8,
    featured: false,
    icon: '♟',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    description: 'Murakkab algebraik va strategik ketma-ketliklarni yechib yuqori ball to‘plang.'
  }
];

const AGE_SECTIONS_META = [
  { key: '3-5', title: '3–5 yosh — Kichkintoylar', subtitle: 'Ranglar, shakllar va xotirani rivojlantiruvchi quvnoq o‘yinlar', icon: '🧸' },
  { key: '6-9', title: '6–9 yosh — Boshlang‘ich sinf', subtitle: 'Tezkor hisoblash, so‘z boyligi va mantiqiy fikrlash', icon: '🚀' },
  { key: '10-15', title: '10–15 yosh — O‘smirlar', subtitle: 'Klassik boshqotirmalar, labirint va IQ sinovlari', icon: '🧩' },
  { key: '16-20', title: '16–20 yosh — Yoshlar', subtitle: 'Shaxmat etyudlari, reaksiya tezligi va strategik tahlil', icon: '🏆' }
];

// ---------- 2. STATE & STORAGE KEYS ----------
const STORAGE_KEYS = {
  USERS: 'bek_game_users_v1',
  CURRENT_USER: 'bek_game_active_login_v1',
  THEME: 'bek_game_theme_v1'
};

let appState = {
  currentUser: null,
  selectedAge: 'all',
  searchQuery: '',
  sortBy: 'default',
  slideIndex: 0,
  activeGameId: null,
  gameTimerInterval: null,
  gameSeconds: 0,
  currentScore: 0
};

// ---------- 3. WEB CRYPTO API (PBKDF2 PASSWORD HASHING) ----------
function bufferToHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
  }
  return bytes;
}

async function hashPasswordPBKDF2(password, existingSaltHex = null) {
  const encoder = new TextEncoder();
  const salt = existingSaltHex
    ? hexToBytes(existingSaltHex)
    : crypto.getRandomValues(new Uint8Array(16));

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );

  return {
    salt: bufferToHex(salt),
    hash: bufferToHex(derivedBits)
  };
}

// ---------- 4. USER ACCOUNT & LOCALSTORAGE MANAGEMENT ----------
function getAllUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || {};
  } catch {
    return {};
  }
}

function saveAllUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function loadSession() {
  const savedLogin = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  const users = getAllUsers();
  if (savedLogin && users[savedLogin]) {
    appState.currentUser = users[savedLogin];
  } else {
    appState.currentUser = null;
  }
  updateAuthUI();
}

function updateAuthUI() {
  const regBtn = document.getElementById('openRegisterBtn');
  const loginBtn = document.getElementById('openLoginBtn');
  const profileChip = document.getElementById('profileBtn');

  if (appState.currentUser) {
    regBtn.classList.add('hidden');
    profileChip.classList.remove('hidden');
    document.getElementById('navAvatar').textContent = appState.currentUser.name.charAt(0).toUpperCase();
    document.getElementById('navUserName').textContent = appState.currentUser.name;
    document.getElementById('navUserScore').textContent = `${appState.currentUser.totalScore || 0} ball`;
  } else {
    regBtn.classList.remove('hidden');
    profileChip.classList.add('hidden');
  }
  loginBtn.classList.remove('hidden');
}

function recordGameResult(gameId, score) {
  const cleanScore = Math.max(0, Math.round(score));
  if (!appState.currentUser) return;

  const users = getAllUsers();
  const user = users[appState.currentUser.login];
  if (!user) return;

  user.gamesPlayed = (user.gamesPlayed || 0) + 1;
  user.totalScore = (user.totalScore || 0) + cleanScore;
  user.records = user.records || {};
  if (!user.records[gameId] || cleanScore > user.records[gameId]) {
    user.records[gameId] = cleanScore;
  }

  users[user.login] = user;
  saveAllUsers(users);
  appState.currentUser = user;
  updateAuthUI();
  renderCatalog();
}

function getUserBestForGame(gameId) {
  if (!appState.currentUser || !appState.currentUser.records) return 0;
  return appState.currentUser.records[gameId] || 0;
}

// Optional Secure Backend-Only Telegram Hook Placeholder (Never stores tokens or sends passwords)
async function notifyLeaderboardBackend(eventSummary) {
  // Server-side endpoint required. Never place Telegram Bot tokens in frontend code.
  return Promise.resolve({ queued: false, reason: 'Backend endpoint not configured', eventSummary });
}

// ---------- 5. SOUND EFFECTS (WEB AUDIO API) ----------
function playBeep(freq = 520, duration = 0.12, type = 'sine') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio blocked by browser policy until interaction
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ---------- 6. RENDER HERO SLIDER & GAME CATALOG ----------
function renderHeroSlider() {
  const featured = GAMES_DATA.filter(g => g.featured);
  const sliderEl = document.getElementById('heroSlider');
  const dotsEl = document.getElementById('sliderDots');

  if (!featured.length) return;
  const current = featured[appState.slideIndex % featured.length];

  sliderEl.innerHTML = `
    <div class="slide-card" data-game-id="${current.id}">
      <img src="${current.image}" alt="${current.title}" loading="lazy"
           onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');">
      <div class="card-fallback hidden">${current.icon}<span>${current.title}</span></div>
      <div class="slide-overlay">
        <span class="slide-tag">${current.ageLabel} • ⭐ ${current.rating}</span>
        <h3>${current.title}</h3>
        <p>${current.description}</p>
        <button class="btn btn-primary btn-sm">▶ Hozir o'ynash</button>
      </div>
    </div>
  `;

  sliderEl.querySelector('.slide-card').addEventListener('click', () => openGameModal(current.id));

  dotsEl.innerHTML = featured.map((_, idx) => `
    <button class="slider-dot ${idx === (appState.slideIndex % featured.length) ? 'active' : ''}" data-idx="${idx}" aria-label="Slayd ${idx + 1}"></button>
  `).join('');

  dotsEl.querySelectorAll('.slider-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      appState.slideIndex = Number(dot.dataset.idx);
      renderHeroSlider();
    });
  });
}

function getFilteredGames() {
  let list = [...GAMES_DATA];

  if (appState.selectedAge !== 'all') {
    list = list.filter(g => g.ageGroup === appState.selectedAge);
  }

  if (appState.searchQuery.trim() !== '') {
    const q = appState.searchQuery.trim().toLowerCase();
    list = list.filter(g =>
      g.title.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q) ||
      g.ageLabel.toLowerCase().includes(q)
    );
  }

  if (appState.sortBy === 'popular') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (appState.sortBy === 'name-asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (appState.sortBy === 'name-desc') {
    list.sort((a, b) => b.title.localeCompare(a.title));
  }

  return list;
}

function createGameCardHTML(game) {
  const best = getUserBestForGame(game.id);
  return `
    <article class="game-card" data-game-id="${game.id}">
      <div class="card-thumb">
        <img src="${game.image}" alt="${game.title}" loading="lazy"
             onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');">
        <div class="card-fallback hidden">${game.icon}<span>${game.title}</span></div>
        <div class="card-badges">
          <span class="badge-age">${game.ageLabel}</span>
          <span class="badge-rating">⭐ ${game.rating.toFixed(1)}</span>
        </div>
      </div>
      <div class="card-body">
        <h3 class="card-title">${game.title}</h3>
        <p class="card-desc">${game.description}</p>
        <div class="card-footer">
          <span class="card-best">Rekord: <strong>${best}</strong></span>
          <button class="btn btn-primary btn-sm">▶ O'ynash</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const container = document.getElementById('catalogContainer');
  const emptyState = document.getElementById('emptyState');
  const filtered = getFilteredGames();

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  // If custom sort or search is active, or a specific age is selected
  if (appState.selectedAge !== 'all' || appState.sortBy !== 'default' || appState.searchQuery.trim() !== '') {
    const meta = AGE_SECTIONS_META.find(m => m.key === appState.selectedAge);
    const headingTitle = meta ? meta.title : `Topilgan o'yinlar (${filtered.length})`;
    const headingSub = meta ? meta.subtitle : 'Qidiruv va saralash natijalari';
    const headingIcon = meta ? meta.icon : '🎮';

    container.innerHTML = `
      <div class="age-section-block">
        <div class="section-header">
          <div class="section-title-wrap">
            <div class="section-icon">${headingIcon}</div>
            <div>
              <h2>${headingTitle}</h2>
              <p>${headingSub}</p>
            </div>
          </div>
        </div>
        <div class="games-grid">
          ${filtered.map(createGameCardHTML).join('')}
        </div>
      </div>
    `;
  } else {
    // Group by all 4 Age Categories
    container.innerHTML = AGE_SECTIONS_META.map(section => {
      const sectionGames = filtered.filter(g => g.ageGroup === section.key);
      if (!sectionGames.length) return '';
      return `
        <div class="age-section-block">
          <div class="section-header">
            <div class="section-title-wrap">
              <div class="section-icon">${section.icon}</div>
              <div>
                <h2>${section.title}</h2>
                <p>${section.subtitle}</p>
              </div>
            </div>
          </div>
          <div class="games-grid">
            ${sectionGames.map(createGameCardHTML).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  container.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => openGameModal(card.dataset.gameId));
  });
}

// ---------- 7. MODAL & ARENA CONTROLLER ----------
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function stopArenaTimer() {
  if (appState.gameTimerInterval) {
    clearInterval(appState.gameTimerInterval);
    appState.gameTimerInterval = null;
  }
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function startStopwatch() {
  stopArenaTimer();
  appState.gameSeconds = 0;
  document.getElementById('hudTimer').textContent = '00:00';
  appState.gameTimerInterval = setInterval(() => {
    appState.gameSeconds++;
    document.getElementById('hudTimer').textContent = formatTime(appState.gameSeconds);
  }, 1000);
}

function startCountdown(seconds, onEnd) {
  stopArenaTimer();
  appState.gameSeconds = seconds;
  document.getElementById('hudTimer').textContent = formatTime(appState.gameSeconds);
  appState.gameTimerInterval = setInterval(() => {
    appState.gameSeconds--;
    document.getElementById('hudTimer').textContent = formatTime(Math.max(0, appState.gameSeconds));
    if (appState.gameSeconds <= 0) {
      stopArenaTimer();
      onEnd();
    }
  }, 1000);
}

function setHudScore(val) {
  appState.currentScore = val;
  document.getElementById('hudScore').textContent = val;
}

function finishGame(finalScore, summaryText = 'Ajoyib natija!') {
  stopArenaTimer();
  setHudScore(finalScore);
  recordGameResult(appState.activeGameId, finalScore);
  const best = getUserBestForGame(appState.activeGameId);
  document.getElementById('hudBest').textContent = best;
  playBeep(780, 0.25, 'triangle');

  const arenaBody = document.getElementById('arenaBody');
  arenaBody.innerHTML = `
    <div class="game-result-box">
      <div class="victory-stars">🏆🎉⭐</div>
      <h2>O'yin yakunlandi!</h2>
      <p style="margin: 10px 0; color: var(--text-secondary);">${summaryText}</p>
      <h3 style="font-size: 1.8rem; color: var(--accent-secondary); margin-bottom: 6px;">${finalScore} ball</h3>
      <p style="font-size: 0.9rem; margin-bottom: 20px;">Shaxsiy rekord: <strong>${best} ball</strong></p>
      <button id="playAgainInnerBtn" class="btn btn-primary btn-lg">↻ Yana o'ynash</button>
    </div>
  `;
  document.getElementById('playAgainInnerBtn').addEventListener('click', () => launchMiniGame(appState.activeGameId));
}

function openGameModal(gameId) {
  const game = GAMES_DATA.find(g => g.id === gameId);
  if (!game) return;

  stopArenaTimer();
  appState.activeGameId = gameId;
  setHudScore(0);

  document.getElementById('arenaAgeTag').textContent = game.ageLabel;
  document.getElementById('arenaGameTitle').textContent = `${game.icon} ${game.title}`;
  document.getElementById('hudTimer').textContent = '00:00';
  document.getElementById('hudBest').textContent = getUserBestForGame(gameId);

  const arenaBody = document.getElementById('arenaBody');
  arenaBody.innerHTML = `
    <div class="game-intro-box">
      <div class="game-intro-icon">${game.icon}</div>
      <h3>${game.title}</h3>
      <p>${game.description}</p>
      <button id="innerStartGameBtn" class="btn btn-primary btn-lg">▶ O'yinni boshlash</button>
    </div>
  `;

  document.getElementById('innerStartGameBtn').addEventListener('click', () => launchMiniGame(gameId));
  openModal('gameModal');
}

// ---------- 8. ALL 16 INTERACTIVE MINI-GAMES IMPLEMENTATION ----------
function launchMiniGame(gameId) {
  stopArenaTimer();
  setHudScore(0);
  const arena = document.getElementById('arenaBody');

  switch (gameId) {
    case 'color-finder': playColorFinder(arena); break;
    case 'shape-match': playShapeMatch(arena); break;
    case 'animal-finder': playAnimalFinder(arena); break;
    case 'memory-match': playMemoryMatch(arena); break;
    case 'fast-math': playFastMath(arena); break;
    case 'word-builder': playWordBuilder(arena); break;
    case 'logic-sequence': playLogicSequence(arena); break;
    case 'math-challenge': playMathChallenge(arena); break;
    case 'game-2048': play2048(arena); break;
    case 'maze-runner': playMazeRunner(arena); break;
    case 'teen-iq-test': playIQTest(arena, false); break;
    case 'number-puzzle-15': play15Puzzle(arena); break;
    case 'advanced-iq': playIQTest(arena, true); break;
    case 'reaction-test': playReactionTest(arena); break;
    case 'chess-puzzles': playChessPuzzles(arena); break;
    case 'strategic-challenge': playStrategicChallenge(arena); break;
  }
}

// GAME 1: Ranglarni topish (3-5)
function playColorFinder(arena) {
  const colors = [
    { name: 'Qizil', hex: '#ef4444' },
    { name: 'Ko‘k', hex: '#3b82f6' },
    { name: 'Yashil', hex: '#10b981' },
    { name: 'Sariq', hex: '#eab308' },
    { name: 'Binafsha', hex: '#8b5cf6' },
    { name: 'To‘q sariq', hex: '#f97316' }
  ];
  let round = 0;
  const maxRounds = 6;
  startStopwatch();

  function nextRound() {
    if (round >= maxRounds) {
      finishGame(appState.currentScore, 'Barcha ranglarni a’lo darajada topdingiz!');
      return;
    }
    const target = colors[Math.floor(Math.random() * colors.length)];
    const options = [...colors].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!options.some(o => o.name === target.name)) options[0] = target;
    options.sort(() => Math.random() - 0.5);

    arena.innerHTML = `
      <p>Bosqich ${round + 1} / ${maxRounds}</p>
      <h3>Bu qaysi rang?</h3>
      <div class="color-target-box" style="background:${target.hex}"></div>
      <div class="game-options-grid">
        ${options.map(opt => `<button class="option-btn" data-name="${opt.name}">${opt.name}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.name === target.name) {
          btn.classList.add('correct');
          playBeep(660, 0.14);
          setHudScore(appState.currentScore + 20);
        } else {
          btn.classList.add('wrong');
          playBeep(220, 0.2, 'sawtooth');
        }
        round++;
        setTimeout(nextRound, 450);
      });
    });
  }
  nextRound();
}

// GAME 2: Shakllarni moslashtirish (3-5)
function playShapeMatch(arena) {
  const shapes = [
    { name: 'Doira', symbol: '🔴' },
    { name: 'Kvadrat', symbol: '🟦' },
    { name: 'Uchburchak', symbol: '🔺' },
    { name: 'Yulduz', symbol: '⭐' }
  ];
  let round = 0;
  startStopwatch();

  function nextShape() {
    if (round >= 6) {
      finishGame(appState.currentScore, 'Barcha shakllarni to‘g‘ri moslashtirdingiz!');
      return;
    }
    const target = shapes[round % shapes.length];
    const shuffled = [...shapes].sort(() => Math.random() - 0.5);

    arena.innerHTML = `
      <p>Bosqich ${round + 1} / 6</p>
      <h3>Quyidagi shaklning nomini tanlang:</h3>
      <div class="shape-display">${target.symbol}</div>
      <div class="game-options-grid">
        ${shuffled.map(s => `<button class="option-btn" data-name="${s.name}">${s.name}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.name === target.name) {
          btn.classList.add('correct');
          playBeep(700, 0.12);
          setHudScore(appState.currentScore + 25);
        } else {
          btn.classList.add('wrong');
          playBeep(200, 0.2);
        }
        round++;
        setTimeout(nextShape, 450);
      });
    });
  }
  nextShape();
}

// GAME 3: Hayvonlarni topish (3-5)
function playAnimalFinder(arena) {
  const animals = [
    { name: 'Sher', emoji: '🦁', sound: 'R-r-r! O‘rmon shohi!', freq: 180 },
    { name: 'Fil', emoji: '🐘', sound: 'Puuu! Katta xartumli hayvon!', freq: 240 },
    { name: 'Mushuk', emoji: '🐱', sound: 'Miyov-miyov!', freq: 620 },
    { name: 'Kuchuk', emoji: '🐶', sound: 'Vov-vov!', freq: 420 },
    { name: 'Quyon', emoji: '🐰', sound: 'Sakrab-sakrab yuradi!', freq: 740 },
    { name: 'Maymun', emoji: '🐵', sound: 'U-u-a-a! Banan yaxshi ko‘radi!', freq: 540 }
  ];
  let idx = 0;
  startStopwatch();

  function showAnimal() {
    if (idx >= 5) {
      finishGame(appState.currentScore, 'Hayvonlar olami bilimdoni!');
      return;
    }
    const current = animals[idx];
    playBeep(current.freq, 0.2, 'triangle');
    const opts = [...animals].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!opts.some(a => a.name === current.name)) opts[0] = current;
    opts.sort(() => Math.random() - 0.5);

    arena.innerHTML = `
      <p>Savol ${idx + 1} / 5 • 🔊 "${current.sound}"</p>
      <div class="shape-display">${current.emoji}</div>
      <h3>Bu qaysi hayvon?</h3>
      <div class="game-options-grid">
        ${opts.map(a => `<button class="option-btn" data-name="${a.name}">${a.name}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.name === current.name) {
          btn.classList.add('correct');
          playBeep(750, 0.14);
          setHudScore(appState.currentScore + 30);
        } else {
          btn.classList.add('wrong');
          playBeep(210, 0.2);
        }
        idx++;
        setTimeout(showAnimal, 450);
      });
    });
  }
  showAnimal();
}

// GAME 4: Memory Match (3-5)
function playMemoryMatch(arena) {
  const icons = ['🐶', '🐱', '🦁', '🐼', '🦊', '🐸'];
  const deck = [...icons, ...icons].sort(() => Math.random() - 0.5);
  let flipped = [];
  let matchedCount = 0;
  let lock = false;
  startStopwatch();

  arena.innerHTML = `
    <h3>Bir xil hayvon juftliklarini toping!</h3>
    <div class="memory-grid">
      ${deck.map((icon, i) => `<button class="memory-tile" data-idx="${i}" data-icon="${icon}">?</button>`).join('')}
    </div>
  `;

  arena.querySelectorAll('.memory-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      if (lock || tile.classList.contains('flipped') || tile.classList.contains('matched')) return;
      tile.classList.add('flipped');
      tile.textContent = tile.dataset.icon;
      playBeep(520, 0.08);
      flipped.push(tile);

      if (flipped.length === 2) {
        lock = true;
        const [a, b] = flipped;
        if (a.dataset.icon === b.dataset.icon) {
          a.classList.add('matched');
          b.classList.add('matched');
          matchedCount += 2;
          setHudScore(appState.currentScore + 30);
          playBeep(760, 0.15);
          flipped = [];
          lock = false;
          if (matchedCount === deck.length) {
            const bonus = Math.max(10, 100 - appState.gameSeconds);
            setTimeout(() => finishGame(appState.currentScore + bonus, `Barcha juftliklar ${appState.gameSeconds} soniyada topildi!`), 400);
          }
        } else {
          setTimeout(() => {
            a.classList.remove('flipped');
            b.classList.remove('flipped');
            a.textContent = '?';
            b.textContent = '?';
            flipped = [];
            lock = false;
          }, 650);
        }
      }
    });
  });
}

// GAME 5: Tezkor matematika (6-9)
function playFastMath(arena) {
  startCountdown(45, () => finishGame(appState.currentScore, 'Vaqt tugadi! Tezkor hisoblash natijangiz:'));

  function nextProblem() {
    const ops = ['+', '-', '×', '÷'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, ans;
    if (op === '+') { a = rand(2, 25); b = rand(2, 25); ans = a + b; }
    else if (op === '-') { a = rand(10, 35); b = rand(1, a); ans = a - b; }
    else if (op === '×') { a = rand(2, 10); b = rand(2, 10); ans = a * b; }
    else { b = rand(2, 9); ans = rand(2, 10); a = b * ans; }

    const choices = new Set([ans]);
    while (choices.size < 4) choices.add(Math.max(0, ans + rand(-8, 9)));
    const sortedChoices = [...choices].sort(() => Math.random() - 0.5);

    arena.innerHTML = `
      <p>45 soniya ichida iloji boricha ko'p misol yeching!</p>
      <h2 style="font-size: 2.6rem; margin: 18px 0;">${a} ${op} ${b} = ?</h2>
      <div class="game-options-grid">
        ${sortedChoices.map(c => `<button class="option-btn" data-val="${c}">${c}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (Number(btn.dataset.val) === ans) {
          setHudScore(appState.currentScore + 15);
          playBeep(680, 0.1);
        } else {
          playBeep(220, 0.15);
        }
        nextProblem();
      });
    });
  }
  nextProblem();
}

// GAME 6: So'z yasash (6-9)
function playWordBuilder(arena) {
  const words = [
    { word: 'KITOB', hint: 'Bilim manbai' },
    { word: 'MAKTAB', hint: 'O‘quvchilar bilim oladigan maskan' },
    { word: 'QUYOSH', hint: 'Kunduzi osmonni yoritadi' },
    { word: 'OLMA', hint: 'Shirindan-shirin meva' },
    { word: 'VATAN', hint: 'Har bir insonning tug‘ilgan yurti' }
  ];
  let idx = 0;
  startStopwatch();

  function renderWord() {
    if (idx >= words.length) {
      finishGame(appState.currentScore, 'Barcha so‘zlarni to‘g‘ri tuzdingiz!');
      return;
    }
    const item = words[idx];
    const scrambled = item.word.split('').sort(() => Math.random() - 0.5);
    let built = '';

    function updateUI() {
      arena.innerHTML = `
        <p>So‘z ${idx + 1} / ${words.length} • Yordam: <strong>${item.hint}</strong></p>
        <div style="font-size: 2rem; font-weight: 900; letter-spacing: 6px; margin: 18px 0; min-height: 46px; color: var(--accent-secondary);">
          ${built || '_ '.repeat(item.word.length)}
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-bottom:16px;">
          ${scrambled.map((ch, i) => `<button class="option-btn" style="width:54px; padding:12px;" data-i="${i}" data-ch="${ch}">${ch}</button>`).join('')}
        </div>
        <button id="clearWordBtn" class="btn btn-outline btn-sm">Tozalash</button>
      `;

      arena.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          btn.disabled = true;
          btn.style.opacity = '0.35';
          built += btn.dataset.ch;
          playBeep(580, 0.08);
          const display = arena.querySelector('div');
          display.textContent = built;

          if (built.length === item.word.length) {
            if (built === item.word) {
              setHudScore(appState.currentScore + 30);
              playBeep(780, 0.16);
              idx++;
              setTimeout(renderWord, 450);
            } else {
              playBeep(200, 0.2);
              setTimeout(updateUI, 450);
            }
          }
        });
      });

      document.getElementById('clearWordBtn').addEventListener('click', updateUI);
    }
    updateUI();
  }
  renderWord();
}

// GAME 7: Mantiqiy ketma-ketlik (6-9)
function playLogicSequence(arena) {
  const puzzles = [
    { seq: '2, 4, 6, 8, ?', ans: '10', opts: ['9', '10', '12', '11'] },
    { seq: '5, 10, 15, 20, ?', ans: '25', opts: ['22', '30', '25', '24'] },
    { seq: '🔴, 🔵, 🔴, 🔵, ?', ans: '🔴', opts: ['🟢', '🔴', '🟡', '🔵'] },
    { seq: '1, 2, 4, 8, ?', ans: '16', opts: ['10', '12', '16', '14'] },
    { seq: '30, 25, 20, 15, ?', ans: '10', opts: ['10', '5', '12', '0'] }
  ];
  let idx = 0;
  startStopwatch();

  function showSeq() {
    if (idx >= puzzles.length) {
      finishGame(appState.currentScore, 'Mantiqiy ketma-ketliklarni a’lo yechdingiz!');
      return;
    }
    const p = puzzles[idx];
    arena.innerHTML = `
      <p>Savol ${idx + 1} / ${puzzles.length}</p>
      <h3>Keyingi elementni toping:</h3>
      <h2 style="font-size: 2rem; margin: 18px 0;">${p.seq}</h2>
      <div class="game-options-grid">
        ${p.opts.map(o => `<button class="option-btn" data-val="${o}">${o}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.val === p.ans) {
          btn.classList.add('correct');
          setHudScore(appState.currentScore + 25);
          playBeep(700, 0.12);
        } else {
          btn.classList.add('wrong');
          playBeep(210, 0.18);
        }
        idx++;
        setTimeout(showSeq, 450);
      });
    });
  }
  showSeq();
}

// GAME 8: Matematika Challenge (6-9)
function playMathChallenge(arena) {
  let step = 0;
  const total = 8;
  startStopwatch();

  function renderQ() {
    if (step >= total) {
      const speedBonus = Math.max(10, 90 - appState.gameSeconds);
      finishGame(appState.currentScore + speedBonus, `8 ta bosqich ${appState.gameSeconds} soniyada yakunlandi!`);
      return;
    }
    const a = rand(5, 20 + step * 3);
    const b = rand(3, 15 + step * 2);
    const isPlus = step % 2 === 0;
    const ans = isPlus ? a + b : a * 2 - b;
    const prompt = isPlus ? `${a} + ${b}` : `(${a} × 2) - ${b}`;
    const opts = new Set([ans]);
    while (opts.size < 4) opts.add(ans + rand(-7, 8));

    arena.innerHTML = `
      <p>Challenge bosqichi: ${step + 1} / ${total}</p>
      <h2 style="font-size: 2.2rem; margin: 16px 0;">${prompt} = ?</h2>
      <div class="game-options-grid">
        ${[...opts].sort(() => Math.random() - 0.5).map(v => `<button class="option-btn" data-v="${v}">${v}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (Number(btn.dataset.v) === ans) {
          btn.classList.add('correct');
          setHudScore(appState.currentScore + 25);
          playBeep(720, 0.12);
        } else {
          btn.classList.add('wrong');
          playBeep(210, 0.2);
        }
        step++;
        setTimeout(renderQ, 400);
      });
    });
  }
  renderQ();
}

// GAME 9: 2048 Klassik (10-15)
function play2048(arena) {
  let grid = Array.from({ length: 4 }, () => Array(4).fill(0));
  startStopwatch();

  function addRandomTile() {
    const empty = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) empty.push([r, c]);
      }
    }
    if (empty.length) {
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      grid[r][c] = Math.random() < 0.9 ? 2 : 4;
    }
  }

  addRandomTile();
  addRandomTile();

  const tileColors = {
    2: '#334155', 4: '#475569', 8: '#d97706', 16: '#ea580c',
    32: '#dc2626', 64: '#db2777', 128: '#7c3aed', 256: '#2563eb',
    512: '#0891b2', 1024: '#059669', 2048: '#eab308'
  };

  function slideRow(row) {
    let arr = row.filter(v => v !== 0);
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        setHudScore(appState.currentScore + arr[i]);
        arr[i + 1] = 0;
      }
    }
    arr = arr.filter(v => v !== 0);
    while (arr.length < 4) arr.push(0);
    return arr;
  }

  function move(dir) {
    if (appState.activeGameId !== 'game-2048') return;
    const prev = JSON.stringify(grid);
    if (dir === 'left') {
      grid = grid.map(r => slideRow(r));
    } else if (dir === 'right') {
      grid = grid.map(r => slideRow([...r].reverse()).reverse());
    } else if (dir === 'up') {
      for (let c = 0; c < 4; c++) {
        const col = slideRow([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
        for (let r = 0; r < 4; r++) grid[r][c] = col[r];
      }
    } else if (dir === 'down') {
      for (let c = 0; c < 4; c++) {
        const col = slideRow([grid[3][c], grid[2][c], grid[1][c], grid[0][c]]).reverse();
        for (let r = 0; r < 4; r++) grid[r][c] = col[r];
      }
    }

    if (JSON.stringify(grid) !== prev) {
      playBeep(480, 0.06);
      addRandomTile();
      renderBoard();
      if (isGameOver2048()) {
        setTimeout(() => finishGame(appState.currentScore, 'Boshqa yurish qolmadi!'), 500);
      }
    }
  }

  function isGameOver2048() {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === 0) return false;
        if (c < 3 && grid[r][c] === grid[r][c + 1]) return false;
        if (r < 3 && grid[r][c] === grid[r + 1][c]) return false;
      }
    }
    return true;
  }

  function renderBoard() {
    arena.innerHTML = `
      <p>Klaviatura strelkalari yoki pastdagi tugmalar bilan o‘ynang</p>
      <div class="board-2048">
        ${grid.flat().map(val => `
          <div class="tile-2048" style="background:${val ? (tileColors[val] || '#7c3aed') : 'rgba(255,255,255,0.07)'}">
            ${val || ''}
          </div>
        `).join('')}
      </div>
      <div class="dpad-controls">
        <div></div><button class="dpad-btn" data-dir="up">▲</button><div></div>
        <button class="dpad-btn" data-dir="left">◀</button>
        <button class="dpad-btn" data-dir="down">▼</button>
        <button class="dpad-btn" data-dir="right">▶</button>
      </div>
    `;

    arena.querySelectorAll('.dpad-btn').forEach(b => {
      b.addEventListener('click', () => move(b.dataset.dir));
    });
  }

  const keyHandler = (e) => {
    if (appState.activeGameId !== 'game-2048') {
      window.removeEventListener('keydown', keyHandler);
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      move(e.key.replace('Arrow', '').toLowerCase());
    }
  };
  window.addEventListener('keydown', keyHandler);
  renderBoard();
}

// GAME 10: Labirint (10-15)
function playMazeRunner(arena) {
  const maze = [
    [0,1,0,0,0,1,0,0,0],
    [0,1,0,1,0,1,0,1,0],
    [0,0,0,1,0,0,0,1,0],
    [1,1,0,1,1,1,0,1,0],
    [0,0,0,0,0,1,0,0,0],
    [0,1,1,1,0,1,1,1,0],
    [0,0,0,1,0,0,0,0,0]
  ];
  let player = { r: 0, c: 0 };
  const goal = { r: 6, c: 8 };
  startStopwatch();

  function step(dr, dc) {
    const nr = player.r + dr;
    const nc = player.c + dc;
    if (nr >= 0 && nr < 7 && nc >= 0 && nc < 9 && maze[nr][nc] === 0) {
      player = { r: nr, c: nc };
      playBeep(500, 0.05);
      renderMaze();
      if (player.r === goal.r && player.c === goal.c) {
        const score = Math.max(50, 250 - appState.gameSeconds * 3);
        finishGame(score, `Labirintdan ${appState.gameSeconds} soniyada chiqdingiz!`);
      }
    }
  }

  function renderMaze() {
    let cells = '';
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 9; c++) {
        let content = '';
        if (r === player.r && c === player.c) content = '🏃';
        else if (r === goal.r && c === goal.c) content = '🏁';
        cells += `<div class="maze-cell ${maze[r][c] === 1 ? 'maze-wall' : 'maze-path'}">${content}</div>`;
      }
    }

    arena.innerHTML = `
      <p>🏃 ni 🏁 bayroqchaga olib boring!</p>
      <div class="maze-grid" style="grid-template-columns: repeat(9, 34px);">${cells}</div>
      <div class="dpad-controls">
        <div></div><button class="dpad-btn" id="mzUp">▲</button><div></div>
        <button class="dpad-btn" id="mzLeft">◀</button>
        <button class="dpad-btn" id="mzDown">▼</button>
        <button class="dpad-btn" id="mzRight">▶</button>
      </div>
    `;

    document.getElementById('mzUp').onclick = () => step(-1, 0);
    document.getElementById('mzDown').onclick = () => step(1, 0);
    document.getElementById('mzLeft').onclick = () => step(0, -1);
    document.getElementById('mzRight').onclick = () => step(0, 1);
  }

  const mazeKey = (e) => {
    if (appState.activeGameId !== 'maze-runner') {
      window.removeEventListener('keydown', mazeKey);
      return;
    }
    if (e.key === 'ArrowUp') { e.preventDefault(); step(-1, 0); }
    if (e.key === 'ArrowDown') { e.preventDefault(); step(1, 0); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(0, -1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(0, 1); }
  };
  window.addEventListener('keydown', mazeKey);
  renderMaze();
}

// GAME 11 & 13: IQ Test (10-15) & Advanced IQ Test (16-20)
function playIQTest(arena, isAdvanced) {
  const teenQuestions = [
    { q: 'Agar 3 ta mushuk 3 ta sichqonni 3 daqiqada tutsa, 100 ta mushuk 100 ta sichqonni necha daqiqada tutadi?', opts: ['100 daqiqa', '3 daqiqa', '30 daqiqa', '1 daqiqa'], ans: '3 daqiqa' },
    { q: 'Qaysi so‘z ortiqcha: Olma, Banan, Sabzi, Uzum?', opts: ['Olma', 'Banan', 'Sabzi', 'Uzum'], ans: 'Sabzi' },
    { q: 'Yilda nechta oyda 28 kun bor?', opts: ['1 ta', '6 ta', '12 ta', '4 ta'], ans: '12 ta' },
    { q: 'Ketma-ketlikni davom ettiring: 1, 4, 9, 16, ?', opts: ['20', '25', '36', '24'], ans: '25' }
  ];

  const advQuestions = [
    { q: 'Agar BARCHA Z lar X bo‘lsa va BA’ZI Y lar Z bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?', opts: ['Barcha X lar Y', 'Ba’zi Y lar X', 'Hech bir Y X emas', 'Barcha Y lar Z'], ans: 'Ba’zi Y lar X' },
    { q: 'Sonlar qatoridagi keyingi hadni toping: 2, 6, 12, 20, 30, ?', opts: ['40', '42', '36', '44'], ans: '42' },
    { q: 'Soat 3:15 da soat va minut strelkalari orasidagi burchak necha gradus?', opts: ['0°', '7.5°', '15°', '5°'], ans: '7.5°' },
    { q: 'Bir savatda 5 ta olma bor. 5 kishiga 1 tadan olma berildi, lekin savatda 1 ta olma qoldi. Qanday qilib?', opts: ['Biri olmadi', 'Oxirgi kishiga savat bilan berildi', 'Olma ko‘paydi', 'Mumkin emas'], ans: 'Oxirgi kishiga savat bilan berildi' }
  ];

  const list = isAdvanced ? advQuestions : teenQuestions;
  let idx = 0;
  let correctCount = 0;
  startStopwatch();

  function renderQuestion() {
    if (idx >= list.length) {
      const iqScore = 95 + correctCount * 12;
      finishGame(appState.currentScore, `To‘g‘ri javoblar: ${correctCount}/${list.length} • Taxminiy IQ ko‘rsatkichi: ${iqScore}`);
      return;
    }
    const item = list[idx];
    arena.innerHTML = `
      <p>Savol ${idx + 1} / ${list.length}</p>
      <h3 style="max-width:560px; margin: 14px auto; line-height:1.5;">${item.q}</h3>
      <div class="game-options-grid">
        ${item.opts.map(o => `<button class="option-btn" data-o="${o}">${o}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.o === item.ans) {
          btn.classList.add('correct');
          correctCount++;
          setHudScore(appState.currentScore + (isAdvanced ? 50 : 35));
          playBeep(740, 0.15);
        } else {
          btn.classList.add('wrong');
          playBeep(200, 0.2);
        }
        idx++;
        setTimeout(renderQuestion, 500);
      });
    });
  }
  renderQuestion();
}

// GAME 12: Sonli jumboq 15-Puzzle (10-15)
function play15Puzzle(arena) {
  // Start from solved and make 35 valid random moves so it is guaranteed solvable
  let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
  let moves = 0;
  startStopwatch();

  function getNeighbors(emptyIdx) {
    const r = Math.floor(emptyIdx / 4);
    const c = emptyIdx % 4;
    const res = [];
    if (r > 0) res.push(emptyIdx - 4);
    if (r < 3) res.push(emptyIdx + 4);
    if (c > 0) res.push(emptyIdx - 1);
    if (c < 3) res.push(emptyIdx + 1);
    return res;
  }

  for (let i = 0; i < 35; i++) {
    const emptyIdx = tiles.indexOf(0);
    const neighbors = getNeighbors(emptyIdx);
    const swapIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
    [tiles[emptyIdx], tiles[swapIdx]] = [tiles[swapIdx], tiles[emptyIdx]];
  }

  function isSolved() {
    for (let i = 0; i < 15; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return true;
  }

  function renderPuzzle() {
    arena.innerHTML = `
      <p>Raqamlarni 1 dan 15 gacha tartiblang • Yurishlar: <strong>${moves}</strong></p>
      <div class="puzzle-grid">
        ${tiles.map((val, i) => `
          <button class="puzzle-tile ${val === 0 ? 'empty' : ''}" data-idx="${i}">
            ${val || ''}
          </button>
        `).join('')}
      </div>
    `;

    arena.querySelectorAll('.puzzle-tile').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const emptyIdx = tiles.indexOf(0);
        if (getNeighbors(emptyIdx).includes(idx)) {
          [tiles[emptyIdx], tiles[idx]] = [tiles[idx], tiles[emptyIdx]];
          moves++;
          playBeep(560, 0.07);
          setHudScore(Math.max(10, 300 - moves * 2));
          renderPuzzle();
          if (isSolved()) {
            finishGame(appState.currentScore, `Jumboq ${moves} ta yurishda yechildi!`);
          }
        }
      });
    });
  }
  renderPuzzle();
}

// GAME 14: Reaction Test (16-20)
function playReactionTest(arena) {
  let state = 'waiting'; // waiting | ready | clicked
  let startTime = 0;
  let timeoutId = null;

  arena.innerHTML = `
    <h3>Reaksiya tezligi sinovi</h3>
    <p>Qizil rang <strong>YASHIL</strong> rangga o'zgarishi bilanoq bosing!</p>
    <div id="reactionPad" class="reaction-pad" style="background:#dc2626;">
      Kuting... Yashil bo'lganda bosing!
    </div>
  `;

  const pad = document.getElementById('reactionPad');
  timeoutId = setTimeout(() => {
    state = 'ready';
    startTime = performance.now();
    pad.style.background = '#10b981';
    pad.textContent = 'HOZIR BOSING! ⚡';
  }, rand(1600, 3800));

  pad.addEventListener('click', () => {
    if (state === 'waiting') {
      clearTimeout(timeoutId);
      playBeep(200, 0.25);
      pad.style.background = '#f59e0b';
      pad.textContent = 'Juda erta bosdingiz! Qayta urining.';
      setTimeout(() => playReactionTest(arena), 1100);
    } else if (state === 'ready') {
      state = 'clicked';
      const ms = Math.round(performance.now() - startTime);
      const score = Math.max(20, Math.round(1000 - ms * 1.8));
      playBeep(820, 0.16);
      finishGame(score, `Reaksiya vaqtingiz: ${ms} millisekund (ms)!`);
    }
  });
}

// GAME 15: Shaxmat jumboqlari (16-20)
function playChessPuzzles(arena) {
  // Mate in 1 interactive puzzles
  const puzzles = [
    {
      title: '1-masala: Oqlar yuradi va 1 yurishda mot qiladi!',
      pieces: { '0-4': '♚', '1-3': '♟', '1-5': '♟', '4-4': '♕', '7-4': '♔' },
      from: '4-4',
      to: '0-7',
      hint: 'Oq Farzinni (♕) h8 katagiga olib chiqing.'
    },
    {
      title: '2-masala: Rux bilan oxirgi gorizontalda mot!',
      pieces: { '0-6': '♚', '1-5': '♟', '1-6': '♟', '1-7': '♟', '5-0': '♖', '7-6': '♔' },
      from: '5-0',
      to: '0-0',
      hint: 'Oq Ruxni (♖) a8 katagiga yurib shoh va mot qiling.'
    }
  ];

  let pIdx = 0;
  startStopwatch();

  function renderChess() {
    if (pIdx >= puzzles.length) {
      finishGame(appState.currentScore, 'Barcha shaxmat etyudlarini a’lo darajada yechdingiz!');
      return;
    }
    const p = puzzles[pIdx];
    let selected = null;

    function draw() {
      let squares = '';
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const key = `${r}-${c}`;
          const isLight = (r + c) % 2 === 0;
          const piece = p.pieces[key] || '';
          const isSel = selected === key ? 'selected' : '';
          squares += `<div class="chess-sq ${isLight ? 'chess-light' : 'chess-dark'} ${isSel}" data-pos="${key}">${piece}</div>`;
        }
      }

      arena.innerHTML = `
        <h3>${p.title}</h3>
        <p style="font-size:0.86rem; color:var(--text-secondary);">Avval oq figurani tanlang, so'ngra maqsad katagini bosing.</p>
        <div class="chess-board">${squares}</div>
        <button id="chessHintBtn" class="btn btn-outline btn-sm">💡 Yordam ko'rish</button>
      `;

      document.getElementById('chessHintBtn').onclick = () => showToast(p.hint, 'info');

      arena.querySelectorAll('.chess-sq').forEach(sq => {
        sq.addEventListener('click', () => {
          const pos = sq.dataset.pos;
          if (!selected) {
            if (p.pieces[pos]) {
              selected = pos;
              playBeep(500, 0.06);
              draw();
            }
          } else {
            if (selected === p.from && pos === p.to) {
              playBeep(820, 0.2);
              setHudScore(appState.currentScore + 100);
              showToast('Shoh va mot! Ajoyib yurish!', 'success');
              pIdx++;
              setTimeout(renderChess, 650);
            } else {
              playBeep(200, 0.18);
              showToast('Bu yurish mot qilmaydi, qayta urining!', 'error');
              selected = null;
              draw();
            }
          }
        });
      });
    }
    draw();
  }
  renderChess();
}

// GAME 16: Strategic Challenge (16-20)
function playStrategicChallenge(arena) {
  const levels = [
    { q: 'Fibonacci modifikatsiyasi: 3, 5, 8, 13, 21, ?', opts: ['32', '34', '31', '36'], ans: '34' },
    { q: 'Kriptografik mantiq: A=1, C=3, F=6, J=10, O=?', opts: ['14', '15', '16', '13'], ans: '15' },
    { q: 'Strategik resurs: Har bosqichda daromad 2 barobar oshadi (5 → 10 → 20). 6-bosqichdagi qiymat?', opts: ['80', '160', '320', '120'], ans: '160' },
    { q: 'Matritsa qonuniyati: (4 × 3) + 2 = 14; (5 × 4) + 3 = 23; (6 × 5) + 4 = ?', opts: ['30', '34', '36', '32'], ans: '34' }
  ];
  let idx = 0;
  startStopwatch();

  function nextLevel() {
    if (idx >= levels.length) {
      finishGame(appState.currentScore, 'Strategik tahlil sinovidan muvaffaqiyatli o‘tdingiz!');
      return;
    }
    const lv = levels[idx];
    arena.innerHTML = `
      <p>Strategik bosqich ${idx + 1} / ${levels.length}</p>
      <h3 style="max-width:540px; margin:16px auto;">${lv.q}</h3>
      <div class="game-options-grid">
        ${lv.opts.map(o => `<button class="option-btn" data-o="${o}">${o}</button>`).join('')}
      </div>
    `;

    arena.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.o === lv.ans) {
          btn.classList.add('correct');
          setHudScore(appState.currentScore + 60);
          playBeep(760, 0.14);
        } else {
          btn.classList.add('wrong');
          playBeep(200, 0.2);
        }
        idx++;
        setTimeout(nextLevel, 450);
      });
    });
  }
  nextLevel();
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ---------- 9. INITIALIZATION & EVENT LISTENERS ----------
document.addEventListener('DOMContentLoaded', () => {
  // Hide loader smoothly
  setTimeout(() => {
    document.getElementById('loader').classList.add('fade-out');
  }, 650);

  // Apply saved theme
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeIcon').textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  // Load user session & render UI
  loadSession();
  renderHeroSlider();
  renderCatalog();

  // Auto-open Registration Modal on first visit if no users exist yet
  const users = getAllUsers();
  if (Object.keys(users).length === 0 && !appState.currentUser) {
    setTimeout(() => openModal('registerModal'), 900);
  }

  // Theme Switcher
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
  });

  // Search Input
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  searchInput.addEventListener('input', (e) => {
    appState.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle('hidden', !appState.searchQuery);
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    appState.searchQuery = '';
    clearSearchBtn.classList.add('hidden');
    renderCatalog();
  });

  // Age Filters
  document.querySelectorAll('#ageFilters .filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#ageFilters .filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      appState.selectedAge = pill.dataset.age;
      renderCatalog();
    });
  });

  // Sort Select
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    appState.sortBy = e.target.value;
    renderCatalog();
  });

  // Reset Filters
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    searchInput.value = '';
    appState.searchQuery = '';
    appState.selectedAge = 'all';
    appState.sortBy = 'default';
    clearSearchBtn.classList.add('hidden');
    document.getElementById('sortSelect').value = 'default';
    document.querySelectorAll('#ageFilters .filter-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.age === 'all');
    });
    renderCatalog();
  });

  // Hero Slider Controls
  document.getElementById('prevSlideBtn').addEventListener('click', () => {
    const count = GAMES_DATA.filter(g => g.featured).length;
    appState.slideIndex = (appState.slideIndex - 1 + count) % count;
    renderHeroSlider();
  });

  document.getElementById('nextSlideBtn').addEventListener('click', () => {
    appState.slideIndex++;
    renderHeroSlider();
  });

  setInterval(() => {
    appState.slideIndex++;
    renderHeroSlider();
  }, 5500);

  // Random Game Button
  document.getElementById('randomGameBtn').addEventListener('click', () => {
    const randomGame = GAMES_DATA[Math.floor(Math.random() * GAMES_DATA.length)];
    openGameModal(randomGame.id);
  });

  // Auth Modal Open/Switch
  document.getElementById('openRegisterBtn').addEventListener('click', () => openModal('registerModal'));
  document.getElementById('openLoginBtn').addEventListener('click', () => openModal('loginModal'));

  document.getElementById('switchToLoginBtn').addEventListener('click', () => {
    closeModal('registerModal');
    openModal('loginModal');
  });

  document.getElementById('switchToRegisterBtn').addEventListener('click', () => {
    closeModal('loginModal');
    openModal('registerModal');
  });

  // Close Modals
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.getElementById('closeGameModalBtn').addEventListener('click', () => {
    stopArenaTimer();
    appState.activeGameId = null;
    closeModal('gameModal');
  });

  document.getElementById('arenaStartBtn').addEventListener('click', () => {
    if (appState.activeGameId) launchMiniGame(appState.activeGameId);
  });

  document.getElementById('arenaRestartBtn').addEventListener('click', () => {
    if (appState.activeGameId) launchMiniGame(appState.activeGameId);
  });

  // Registration Form Submit (PBKDF2 Hashing)
  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('regError');
    errEl.classList.add('hidden');

    const name = document.getElementById('regName').value.trim();
    const age = Number(document.getElementById('regAge').value);
    const login = document.getElementById('regLogin').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;

    const users = getAllUsers();
    if (users[login]) {
      errEl.textContent = 'Bu login band! Boshqa login tanlang yoki eski akkauntga kiring.';
      errEl.classList.remove('hidden');
      return;
    }

    const { salt, hash } = await hashPasswordPBKDF2(password);
    const newUser = {
      name,
      age,
      login,
      passwordSalt: salt,
      passwordHash: hash,
      gamesPlayed: 0,
      totalScore: 0,
      records: {}
    };

    users[login] = newUser;
    saveAllUsers(users);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, login);
    appState.currentUser = newUser;

    updateAuthUI();
    renderCatalog();
    closeModal('registerModal');
    e.target.reset();
    showToast(`Xush kelibsiz, ${name}! Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.`, 'success');
  });

  // Login Form Submit (Verify PBKDF2 Hash)
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginError');
    errEl.classList.add('hidden');

    const login = document.getElementById('loginUsername').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getAllUsers();
    const existing = users[login];

    if (!existing) {
      errEl.textContent = 'Bunday login topilmadi. Iltimos, tekshirib qayta kiriting.';
      errEl.classList.remove('hidden');
      return;
    }

    const { hash } = await hashPasswordPBKDF2(password, existing.passwordSalt);
    if (hash !== existing.passwordHash) {
      errEl.textContent = 'Parol noto‘g‘ri! Qaytadan urinib ko‘ring.';
      errEl.classList.remove('hidden');
      return;
    }

    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, login);
    appState.currentUser = existing;
    updateAuthUI();
    renderCatalog();
    closeModal('loginModal');
    e.target.reset();
    showToast(`Qaytganingiz bilan, ${existing.name}!`, 'success');
  });

  // Profile Modal Open & Logout
  document.getElementById('profileBtn').addEventListener('click', () => {
    if (!appState.currentUser) return;
    const u = appState.currentUser;
    document.getElementById('profileAvatarLg').textContent = u.name.charAt(0).toUpperCase();
    document.getElementById('profileFullName').textContent = u.name;
    document.getElementById('profileLogin').textContent = u.login;
    document.getElementById('profileAge').textContent = u.age;
    document.getElementById('profilePlayedCount').textContent = u.gamesPlayed || 0;
    document.getElementById('profileTotalScore').textContent = u.totalScore || 0;

    const recordEntries = Object.entries(u.records || {});
    const bestOverall = recordEntries.length ? Math.max(...recordEntries.map(r => r[1])) : 0;
    document.getElementById('profileBestScore').textContent = bestOverall;

    const listEl = document.getElementById('profileRecordsList');
    if (recordEntries.length === 0) {
      listEl.innerHTML = '<p style="color:var(--text-secondary); font-size:0.86rem;">Hali o‘yin o‘ynalmagan. Birinchi o‘yinni boshlang!</p>';
    } else {
      listEl.innerHTML = recordEntries.map(([gId, score]) => {
        const gObj = GAMES_DATA.find(g => g.id === gId);
        return `<div class="record-row"><span>${gObj ? gObj.icon + ' ' + gObj.title : gId}</span><strong>${score} ball</strong></div>`;
      }).join('');
    }

    openModal('profileModal');
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    appState.currentUser = null;
    updateAuthUI();
    renderCatalog();
    closeModal('profileModal');
    showToast('Akkauntdan chiqdingiz.', 'info');
  });
});

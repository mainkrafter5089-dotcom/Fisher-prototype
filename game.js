"use strict";

// ============================================================
// Рыбалка на Дону — Станица Кременская
// Полный игровой код на чистом JavaScript
// ============================================================

// ---------- Утилиты ----------
const $ = (id) => document.getElementById(id);
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------- Константы ----------
const DEPTH_ZONES = {
  SHORE: "берег",
  MIDDLE: "средняя вода",
  DEEP: "яма",
};

// ============================================================
// БАЗА РЫБ (22 вида)
// ============================================================
const FISH_DB = [
  // --- Мирная и белая рыба ---
  {
    id: "ukleyka",
    name: "Уклейка",
    icon: "🐟",
    minWeight: 0.02,
    maxWeight: 0.12,
    rarity: "обычная",
    pricePerKg: 80,
    depth: DEPTH_ZONES.SHORE,
    preferredBaits: ["опарыш", "мотыль", "тесто"],
  },
  {
    id: "plotva",
    name: "Плотва",
    icon: "🐟",
    minWeight: 0.08,
    maxWeight: 0.8,
    rarity: "обычная",
    pricePerKg: 120,
    depth: DEPTH_ZONES.SHORE,
    preferredBaits: ["опарыш", "мотыль", "перловка", "тесто"],
  },
  {
    id: "gustera",
    name: "Густера",
    icon: "🐟",
    minWeight: 0.1,
    maxWeight: 0.9,
    rarity: "обычная",
    pricePerKg: 100,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["опарыш", "червь", "кукуруза"],
  },
  {
    id: "karas",
    name: "Карась серебряный",
    icon: "🐠",
    minWeight: 0.15,
    maxWeight: 1.8,
    rarity: "обычная",
    pricePerKg: 150,
    depth: DEPTH_ZONES.SHORE,
    preferredBaits: ["червь", "тесто", "кукуруза", "перловка"],
  },
  {
    id: "lin",
    name: "Линь",
    icon: "🐠",
    minWeight: 0.2,
    maxWeight: 2.5,
    rarity: "необычная",
    pricePerKg: 250,
    depth: DEPTH_ZONES.SHORE,
    preferredBaits: ["червь", "тесто", "мотыль"],
  },
  {
    id: "podleshik",
    name: "Подлещик",
    icon: "🐟",
    minWeight: 0.1,
    maxWeight: 0.7,
    rarity: "обычная",
    pricePerKg: 110,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["мотыль", "опарыш", "перловка"],
  },
  {
    id: "lesh",
    name: "Лещ",
    icon: "🐟",
    minWeight: 0.5,
    maxWeight: 4.5,
    rarity: "необычная",
    pricePerKg: 200,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["червь", "перловка", "кукуруза", "тесто"],
  },
  {
    id: "sazan",
    name: "Сазан",
    icon: "🐡",
    minWeight: 1.5,
    maxWeight: 12.0,
    rarity: "редкая",
    pricePerKg: 350,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["кукуруза", "червь", "тесто", "малёк"],
  },
  {
    id: "belyi_amur",
    name: "Белый амур",
    icon: "🐡",
    minWeight: 2.0,
    maxWeight: 15.0,
    rarity: "редкая",
    pricePerKg: 400,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["кукуруза", "тесто", "перловка"],
  },
  {
    id: "tolstolobik",
    name: "Толстолобик",
    icon: "🐡",
    minWeight: 3.0,
    maxWeight: 18.0,
    rarity: "редкая",
    pricePerKg: 380,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["тесто", "кукуруза"],
  },
  {
    id: "chehon",
    name: "Чехонь",
    icon: "🐟",
    minWeight: 0.1,
    maxWeight: 0.5,
    rarity: "необычная",
    pricePerKg: 180,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["опарыш", "мотыль", "малёк"],
  },
  {
    id: "rybets",
    name: "Рыбец донской",
    icon: "🐠",
    minWeight: 0.2,
    maxWeight: 1.2,
    rarity: "редкая",
    pricePerKg: 500,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["опарыш", "червь", "мотыль"],
  },
  // --- Хищная и крупная рыба ---
  {
    id: "okun",
    name: "Окунь",
    icon: "🐟",
    minWeight: 0.1,
    maxWeight: 1.5,
    rarity: "обычная",
    pricePerKg: 160,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["червь", "мотыль", "малёк"],
  },
  {
    id: "shuka",
    name: "Щука",
    icon: "🐊",
    minWeight: 0.8,
    maxWeight: 8.0,
    rarity: "необычная",
    pricePerKg: 280,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["малёк", "кусок рыбы", "лягушка"],
  },
  {
    id: "sudak",
    name: "Судак",
    icon: "🐊",
    minWeight: 0.6,
    maxWeight: 6.0,
    rarity: "необычная",
    pricePerKg: 320,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["малёк", "кусок рыбы"],
  },
  {
    id: "bersh",
    name: "Берш",
    icon: "🐊",
    minWeight: 0.3,
    maxWeight: 2.5,
    rarity: "необычная",
    pricePerKg: 300,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["малёк", "кусок рыбы", "червь"],
  },
  {
    id: "zhereh",
    name: "Жерех",
    icon: "🐟",
    minWeight: 1.0,
    maxWeight: 7.0,
    rarity: "редкая",
    pricePerKg: 340,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["малёк", "опарыш", "кусок рыбы"],
  },
  {
    id: "golavl",
    name: "Голавль",
    icon: "🐟",
    minWeight: 0.4,
    maxWeight: 4.0,
    rarity: "необычная",
    pricePerKg: 260,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["малёк", "червь", "лягушка", "кукуруза"],
  },
  {
    id: "yaz",
    name: "Язь",
    icon: "🐟",
    minWeight: 0.5,
    maxWeight: 3.5,
    rarity: "необычная",
    pricePerKg: 240,
    depth: DEPTH_ZONES.MIDDLE,
    preferredBaits: ["червь", "опарыш", "тесто", "малёк"],
  },
  {
    id: "nalim",
    name: "Налим",
    icon: "🐊",
    minWeight: 0.8,
    maxWeight: 5.0,
    rarity: "редкая",
    pricePerKg: 420,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["кусок рыбы", "малёк", "червь", "лягушка"],
  },
  {
    id: "som",
    name: "Сом европейский",
    icon: "🐋",
    minWeight: 3.0,
    maxWeight: 25.0,
    rarity: "легендарная",
    pricePerKg: 600,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["кусок рыбы", "лягушка", "малёк"],
  },
  {
    id: "beluga_small",
    name: "Стерлядь",
    icon: "🐋",
    minWeight: 0.5,
    maxWeight: 3.0,
    rarity: "эпическая",
    pricePerKg: 900,
    depth: DEPTH_ZONES.DEEP,
    preferredBaits: ["червь", "кусок рыбы", "малёк"],
  },
];

const FISH_MAP = {};
FISH_DB.forEach((f) => (FISH_MAP[f.id] = f));

// ============================================================
// СНАСТИ
// ============================================================
const RODS = [
  { id: "rod_basic", name: "Бамбуковая удочка", maxDepth: "берег", price: 0, desc: "Простая, но надёжная. Только у берега." },
  { id: "rod_carbon", name: "Карбоновое удилище", maxDepth: "средняя вода", price: 800, desc: "Лёгкое и прочное. До средней воды." },
  { id: "rod_heavy", name: "Мощное донное удилище", maxDepth: "яма", price: 2500, desc: "Для глубоких ям Дона." },
];

const REELS = [
  { id: "reel_basic", name: "Инерционная катушка", tensionBonus: 0, price: 0, desc: "Простая, без бонусов." },
  { id: "reel_spinning", name: "Безынерционная катушка", tensionBonus: 0.15, price: 600, desc: "Плавный ход, +15% к выносливости." },
  { id: "reel_pro", name: "Профессиональная катушка", tensionBonus: 0.3, price: 1800, desc: "Лучшая подмотка, +30% выносливости." },
];

const LINES = [
  { id: "line_basic", name: "Леска 0.2 мм", strength: 1.0, price: 0, desc: "Стандартная прочность." },
  { id: "line_strong", name: "Леска 0.3 мм", strength: 1.4, price: 400, desc: "Прочнее на 40%." },
  { id: "line_braid", name: "Плетёный шнур", strength: 2.0, price: 1200, desc: "Двойная прочность." },
];

const HOOKS = [
  { id: "hook_basic", name: "Крючок №8", catchBonus: 0, price: 0, desc: "Универсальный." },
  { id: "hook_strong", name: "Крючок №4", catchBonus: 0.1, price: 300, desc: "+10% к шансу поимки." },
  { id: "hook_giant", name: "Крючок №1", catchBonus: 0.2, price: 900, desc: "+20% к шансу крупняка." },
];

const BAITS = [
  { id: "worm", name: "Червь", price: 5, desc: "Универсальная наживка." },
  { id: "oparysh", name: "Опарыш", price: 4, desc: "Для мелочи у берега." },
  { id: "motyl", name: "Мотыль", price: 6, desc: "Любимая наживка плотвы." },
  { id: "testo", name: "Тесто", price: 3, desc: "Для мирной рыбы." },
  { id: "kukuruza", name: "Кукуруза", price: 4, desc: "Для сазана и амура." },
  { id: "perlovka", name: "Перловка", price: 3, desc: "Для леща и густеры." },
  { id: "malek", name: "Малёк", price: 10, desc: "Для хищника." },
  { id: "lyagushka", name: "Лягушка", price: 12, desc: "Для сома и налима." },
  { id: "kusok_ryby", name: "Кусок рыбы", price: 8, desc: "Для крупного хищника." },
];

// ============================================================
// ФРАЗЫ ДЕДА САШИ
// ============================================================
const GRANDPA_PHRASES = [
  "Сынок, на Дону без терпения — как без рук. Сиди тихо, рыба сама придёт.",
  "Утром на заре лещ берёт лучше всего. Приходи пораньше — не пожалеешь.",
  "В яме под кручей сом живёт. Только снасть нужна мощная, не порви.",
  "Плотва — рыба хитрая. Опарыша любит, но на перловку тоже клюёт.",
  "Кукурузу сазан уважает. Кидай за прикормку и жди.",
  "Щука у камыша стоит. Малька туда кидай — сразу схватит.",
  "Налим по ночам выходит. Днём его не жди.",
  "Берш — тот же судак, только поменьше и поглубже держится.",
  "Ты не торопись тянуть. Дай рыбе устать, потом подводи к берегу.",
  "Леска тонкая — рыба крупная. Вот такой закон Дона.",
  "В Кременской церковь на горе. Освяти снасть — и на воду с Богом.",
  "Рыбец донской — рыба благородная. Её много не ловят, берегут.",
  "Жерех бьёт малька на перекате. Слышишь всплеск — кидай туда.",
  "Голавль любит под нависшими деревьями стоять. Туда и забрасывай.",
  "Лягушка — лучшая наживка на сома. Только крючок покрепче ставь.",
  "Ночью на Дону тихо-тихо. Только сом плещется да звёзды горят.",
  "В садке рыбу не держи долго — продай, да монету в дело пусти.",
  "Удилище получше купишь — дальше забросишь, крупнее поймаешь.",
  "Старики говорят: когда дым над станицей столбом — быть затишью, клёв будет.",
  "Дон-батюшка щедрый, но жадных не любит. Лови в меру — и рыба к тебе потянется.",
];

// ============================================================
// СОСТОЯНИЕ ИГРЫ
// ============================================================
const DEFAULT_STATE = {
  coins: 150,
  level: 1,
  xp: 0,
  selectedRod: "rod_basic",
  selectedReel: "reel_basic",
  selectedLine: "line_basic",
  selectedHook: "hook_basic",
  selectedBait: "worm",
  ownedRods: ["rod_basic"],
  ownedReels: ["reel_basic"],
  ownedLines: ["line_basic"],
  ownedHooks: ["hook_basic"],
  baitInventory: { worm: 20, oparysh: 0, motyl: 0, testo: 0, kukuruza: 0, perlovka: 0, malek: 0, lyagushka: 0, kusok_ryby: 0 },
  keepnet: [],
  encyclopedia: [],
  totalCaught: 0,
  totalSold: 0,
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem("don_fishing_save_v2");
    if (raw) {
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed);
    }
  } catch (e) {
    console.warn("Ошибка загрузки:", e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  try {
    localStorage.setItem("don_fishing_save_v2", JSON.stringify(state));
  } catch (e) {
    console.warn("Ошибка сохранения:", e);
  }
}

// ============================================================
// ИГРОВОЙ ЦИКЛ — СОСТОЯНИЯ
// ============================================================
const GameState = {
  IDLE: "idle",
  FLYING: "flying",
  WAITING: "waiting",
  BITE: "bite",
  FIGHTING: "fighting",
};

let gameState = GameState.IDLE;
let flyingFloat = null; // снасть в полёте
let floatPos = null; // положение поплавка
let currentTargetDepth = DEPTH_ZONES.SHORE;
let biteTimer = 0;
let currentFish = null;
let fightProgress = 0; // 0..1
let fightTension = 0; // 0..1
let isHoldingAction = false;
let lastFishDepthText = "";
let frameTime = 0;
let dayTime = 0.35; // 0..1 утро-день-вечер-ночь

// ============================================================
// CANVAS И РЕНДЕР
// ============================================================
const canvas = $("game-canvas");
const ctx = canvas.getContext("2d");
let CW = 0, CH = 0, DPR = 1;

function resizeCanvas() {
  DPR = Math.min(window.devicePixelRatio || 1, 2.5);
  CW = window.innerWidth;
  CH = window.innerHeight;
  canvas.width = CW * DPR;
  canvas.height = CH * DPR;
  canvas.style.width = CW + "px";
  canvas.style.height = CH + "px";
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
window.addEventListener("orientationchange", () => setTimeout(resizeCanvas, 200));

// ---------- Горизонт и берег ----------
const HORIZON_Y = () => CH * 0.42;
const SHORE_Y = () => CH * 0.48;

// ---------- Облака ----------
const clouds = [];
function initClouds() {
  clouds.length = 0;
  for (let i = 0; i < 7; i++) {
    clouds.push({
      x: rand(-100, CW + 100),
      y: rand(CH * 0.05, CH * 0.32),
      scale: rand(0.6, 1.6),
      speed: rand(4, 12),
      alpha: rand(0.4, 0.8),
    });
  }
}

// ---------- Частицы дыма ----------
const smokeParticles = [];
let smokeSpawnTimer = 0;
const CHIMNEYS = [
  { x: 0.18, y: 0.38 },
  { x: 0.32, y: 0.36 },
  { x: 0.52, y: 0.37 },
  { x: 0.68, y: 0.35 },
  { x: 0.82, y: 0.38 },
];

function spawnSmoke() {
  for (const ch of CHIMNEYS) {
    if (Math.random() < 0.3) {
      smokeParticles.push({
        x: CW * ch.x + rand(-4, 4),
        y: CH * ch.y + rand(-3, 3),
        r: rand(3, 7),
        vx: rand(-4, 4),
        vy: rand(-14, -8),
        life: 0,
        maxLife: rand(3.5, 6),
        alpha: rand(0.25, 0.5),
      });
    }
  }
}

// ---------- Фигурки жителей ----------
const villagers = [];
function initVillagers() {
  villagers.length = 0;
  for (let i = 0; i < 4; i++) {
    villagers.push({
      x: rand(0.1, 0.9) * CW,
      dir: Math.random() < 0.5 ? -1 : 1,
      speed: rand(8, 20),
      scale: rand(0.7, 1.1),
      phase: rand(0, Math.PI * 2),
    });
  }
}

// ---------- Рыба в воде (декор) ----------
const waterFish = [];
function initWaterFish() {
  waterFish.length = 0;
  for (let i = 0; i < 5; i++) {
    waterFish.push({
      x: rand(0, CW),
      y: rand(SHORE_Y() + 20, CH - 60),
      speed: rand(15, 40),
      dir: Math.random() < 0.5 ? -1 : 1,
      size: rand(0.5, 1.1),
      wobble: rand(0, Math.PI * 2),
    });
  }
}

// ---------- Лодка деда Саши ----------
const boat = {
  x: 0,
  y: 0,
  baseX: 0,
  bobPhase: 0,
};

function updateBoat() {
  boat.baseX = CW * 0.62;
  boat.y = CH * 0.72;
  boat.bobPhase += 0.025;
  boat.x = boat.baseX + Math.sin(boat.bobPhase * 0.7) * 4;
}

// ============================================================
// ОТРИСОВКА СЦЕНЫ
// ============================================================
function getSkyColors() {
  // dayTime: 0=ночь, 0.25=утро, 0.5=день, 0.75=вечер, 1=ночь
  const t = dayTime;
  let top, bottom;
  if (t < 0.2) {
    // ночь
    top = "#0a1525"; bottom = "#1a2a40";
  } else if (t < 0.35) {
    // утро
    const k = (t - 0.2) / 0.15;
    top = lerpColor("#0a1525", "#7aa8c8", k);
    bottom = lerpColor("#1a2a40", "#f0c890", k);
  } else if (t < 0.6) {
    // день
    const k = (t - 0.35) / 0.25;
    top = lerpColor("#7aa8c8", "#5aa0d0", k);
    bottom = lerpColor("#f0c890", "#b8d8e8", k);
  } else if (t < 0.8) {
    // вечер
    const k = (t - 0.6) / 0.2;
    top = lerpColor("#5aa0d0", "#c85a40", k);
    bottom = lerpColor("#b8d8e8", "#f0a060", k);
  } else {
    // ночь
    const k = (t - 0.8) / 0.2;
    top = lerpColor("#c85a40", "#0a1525", k);
    bottom = lerpColor("#f0a060", "#1a2a40", k);
  }
  return { top, bottom };
}

function lerpColor(a, b, t) {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const r = Math.round(lerp(pa.r, pb.r, t));
  const g = Math.round(lerp(pa.g, pb.g, t));
  const bl = Math.round(lerp(pa.b, pb.b, t));
  return `rgb(${r},${g},${bl})`;
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  };
}

function drawSky() {
  const { top, bottom } = getSkyColors();
  const grad = ctx.createLinearGradient(0, 0, 0, HORIZON_Y());
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CW, HORIZON_Y() + 2);
}

function drawSunMoon() {
  const t = dayTime;
  const hz = HORIZON_Y();
  if (t > 0.25 && t < 0.8) {
    // солнце
    const sunT = (t - 0.25) / 0.55;
    const sx = lerp(CW * 0.15, CW * 0.85, sunT);
    const sy = hz * 0.75 - Math.sin(sunT * Math.PI) * hz * 0.55;
    const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 70);
    glow.addColorStop(0, "rgba(255,240,180,0.9)");
    glow.addColorStop(0.3, "rgba(255,220,120,0.4)");
    glow.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff4c0";
    ctx.beginPath();
    ctx.arc(sx, sy, 22, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // луна
    const moonT = t < 0.25 ? t / 0.25 : (t - 0.8) / 0.2;
    const mx = lerp(CW * 0.2, CW * 0.8, moonT);
    const my = hz * 0.4;
    const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 45);
    glow.addColorStop(0, "rgba(220,230,255,0.5)");
    glow.addColorStop(1, "rgba(180,200,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, 45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8ecff";
    ctx.beginPath();
    ctx.arc(mx, my, 16, 0, Math.PI * 2);
    ctx.fill();
    // звёзды
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 137.5) % 1) * CW;
      const sy = ((i * 73.3) % 1) * hz * 0.7;
      const a = 0.3 + ((i * 0.37) % 0.7);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }
  }
}

function drawClouds(dt) {
  for (const c of clouds) {
    c.x += c.speed * dt;
    if (c.x > CW + 120) c.x = -120;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.scale, c.scale);
    ctx.globalAlpha = c.alpha * (0.6 + 0.4 * Math.sin(dayTime * Math.PI * 2));
    ctx.fillStyle = dayTime > 0.25 && dayTime < 0.8 ? "#ffffff" : "#8899bb";
    // объёмное облако
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.arc(24, 4, 16, 0, Math.PI * 2);
    ctx.arc(-22, 5, 14, 0, Math.PI * 2);
    ctx.arc(10, -10, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawFarShore() {
  const hz = HORIZON_Y();
  const sy = SHORE_Y();
  // Дальние холмы
  ctx.fillStyle = "rgba(80,110,90,0.7)";
  ctx.beginPath();
  ctx.moveTo(0, hz);
  for (let x = 0; x <= CW; x += 40) {
    const y = hz - 12 - Math.sin(x * 0.008) * 8 - Math.cos(x * 0.013) * 6;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(CW, sy);
  ctx.lineTo(0, sy);
  ctx.closePath();
  ctx.fill();

  // Ближний берег (пологий)
  ctx.fillStyle = "rgba(100,130,80,0.85)";
  ctx.beginPath();
  ctx.moveTo(0, sy + 4);
  for (let x = 0; x <= CW; x += 20) {
    const y = sy + Math.sin(x * 0.01) * 3;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(CW, sy + 30);
  ctx.lineTo(0, sy + 30);
  ctx.closePath();
  ctx.fill();

  // Песчаная полоса
  ctx.fillStyle = "#c8b88a";
  ctx.beginPath();
  ctx.moveTo(0, sy + 24);
  for (let x = 0; x <= CW; x += 20) {
    ctx.lineTo(x, sy + 26 + Math.sin(x * 0.015) * 2);
  }
  ctx.lineTo(CW, sy + 34);
  ctx.lineTo(0, sy + 34);
  ctx.closePath();
  ctx.fill();
}

// ---------- Дома станицы ----------
function drawHouses() {
  const sy = SHORE_Y();
  const houses = [
    { x: 0.08, w: 38, h: 40, roof: "#7a3a2a", wall: "#d8c8a0" },
    { x: 0.15, w: 32, h: 32, roof: "#6a3a2a", wall: "#c8b890" },
    { x: 0.28, w: 44, h: 46, roof: "#8a4a3a", wall: "#e0d0a8" },
    { x: 0.35, w: 30, h: 28, roof: "#5a3a2a", wall: "#c8b890" },
    { x: 0.45, w: 40, h: 42, roof: "#7a3a2a", wall: "#d8c8a0" },
    { x: 0.55, w: 36, h: 36, roof: "#6a3a2a", wall: "#d0c098" },
    { x: 0.66, w: 42, h: 44, roof: "#8a4a3a", wall: "#e0d0a8" },
    { x: 0.76, w: 30, h: 30, roof: "#5a3a2a", wall: "#c8b890" },
    { x: 0.88, w: 38, h: 40, roof: "#7a3a2a", wall: "#d8c8a0" },
  ];
  for (const h of houses) {
    const hx = CW * h.x;
    const hy = sy - 4;
    // Забор рядом
    ctx.fillStyle = "#a89060";
    for (let i = 0; i < 6; i++) {
      const fx = hx - h.w * 0.4 + i * 5;
      ctx.fillRect(fx, hy - 12, 3, 12);
    }
    ctx.fillRect(hx - h.w * 0.4, hy - 12, 30, 2);
    // Стена
    ctx.fillStyle = h.wall;
    ctx.fillRect(hx - h.w / 2, hy - h.h, h.w, h.h);
    // Крыша
    ctx.fillStyle = h.roof;
    ctx.beginPath();
    ctx.moveTo(hx - h.w / 2 - 4, hy - h.h);
    ctx.lineTo(hx, hy - h.h - 16);
    ctx.lineTo(hx + h.w / 2 + 4, hy - h.h);
    ctx.closePath();
    ctx.fill();
    // Окна
    ctx.fillStyle = dayTime > 0.2 && dayTime < 0.75 ? "#88c0d0" : "#ffe8a0";
    ctx.fillRect(hx - 8, hy - h.h + 8, 5, 7);
    ctx.fillRect(hx + 3, hy - h.h + 8, 5, 7);
    // Труба
    ctx.fillStyle = "#6a5040";
    ctx.fillRect(hx + h.w * 0.25, hy - h.h - 14, 5, 8);
  }

  // Церковь
  drawChurch(CW * 0.5, sy);
}

function drawChurch(cx, baseY) {
  const scale = 1.4;
  ctx.save();
  ctx.translate(cx, baseY);
  ctx.scale(scale, scale);

  // Основание
  ctx.fillStyle = "#f4eee0";
  ctx.fillRect(-22, -50, 44, 50);

  // Боковые стены
  ctx.fillStyle = "#e8e0d0";
  ctx.fillRect(-30, -38, 12, 38);
  ctx.fillRect(18, -38, 12, 38);

  // Крыша главного здания
  ctx.fillStyle = "#8a6a4a";
  ctx.beginPath();
  ctx.moveTo(-26, -50);
  ctx.lineTo(0, -70);
  ctx.lineTo(26, -50);
  ctx.closePath();
  ctx.fill();

  // Боковые крыши
  ctx.fillStyle = "#7a5a3a";
  ctx.beginPath();
  ctx.moveTo(-34, -38);
  ctx.lineTo(-24, -50);
  ctx.lineTo(-18, -38);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(18, -38);
  ctx.lineTo(24, -50);
  ctx.lineTo(34, -38);
  ctx.closePath();
  ctx.fill();

  // Барабан купола
  ctx.fillStyle = "#f4eee0";
  ctx.fillRect(-10, -88, 20, 18);

  // Купол
  ctx.fillStyle = "#e8c860";
  ctx.beginPath();
  ctx.arc(0, -88, 14, Math.PI, 0);
  ctx.fill();
  // Блик на куполе
  ctx.fillStyle = "#fff4b0";
  ctx.beginPath();
  ctx.arc(-4, -94, 5, Math.PI, 0);
  ctx.fill();
  // Крест
  ctx.strokeStyle = "#e8c860";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -102);
  ctx.lineTo(0, -116);
  ctx.moveTo(-5, -110);
  ctx.lineTo(5, -110);
  ctx.stroke();

  // Колокольня
  ctx.fillStyle = "#f4eee0";
  ctx.fillRect(-6, -108, 12, 20);
  ctx.fillStyle = "#e8c860";
  ctx.beginPath();
  ctx.arc(0, -108, 7, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = "#e8c860";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -115);
  ctx.lineTo(0, -124);
  ctx.moveTo(-3, -120);
  ctx.lineTo(3, -120);
  ctx.stroke();

  ctx.restore();
}

// ---------- Деревья ----------
function drawTrees() {
  const sy = SHORE_Y();
  const trees = [
    { x: 0.03, size: 1.1 }, { x: 0.22, size: 0.9 }, { x: 0.42, size: 1.2 },
    { x: 0.6, size: 0.8 }, { x: 0.72, size: 1.0 }, { x: 0.94, size: 1.1 },
    { x: 0.13, size: 0.7 }, { x: 0.83, size: 0.85 },
  ];
  for (const t of trees) {
    const tx = CW * t.x;
    const ty = sy - 2;
    const s = t.size;
    // Ствол
    ctx.fillStyle = "#5a4020";
    ctx.fillRect(tx - 2 * s, ty - 20 * s, 4 * s, 20 * s);
    // Крона
    ctx.fillStyle = "#3a6a30";
    ctx.beginPath();
    ctx.arc(tx, ty - 30 * s, 14 * s, 0, Math.PI * 2);
    ctx.arc(tx - 8 * s, ty - 22 * s, 10 * s, 0, Math.PI * 2);
    ctx.arc(tx + 8 * s, ty - 22 * s, 10 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4a7a40";
    ctx.beginPath();
    ctx.arc(tx - 3 * s, ty - 33 * s, 8 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------- Дым из труб ----------
function drawSmoke(dt) {
  smokeSpawnTimer += dt;
  if (smokeSpawnTimer > 0.5) {
    smokeSpawnTimer = 0;
    spawnSmoke();
  }
  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    const p = smokeParticles[i];
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.r += dt * 2;
    p.alpha *= 0.997;
    if (p.life > p.maxLife) {
      smokeParticles.splice(i, 1);
      continue;
    }
    const lifeT = p.life / p.maxLife;
    const a = p.alpha * (1 - lifeT) * 0.8;
    ctx.fillStyle = `rgba(200,200,200,${a})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ---------- Жители ----------
function drawVillagers(dt) {
  const sy = SHORE_Y();
  for (const v of villagers) {
    v.x += v.dir * v.speed * dt;
    v.phase += dt * 6;
    if (v.x < CW * 0.05) { v.x = CW * 0.05; v.dir = 1; }
    if (v.x > CW * 0.95) { v.x = CW * 0.95; v.dir = -1; }
    const bob = Math.sin(v.phase) * 1.5;
    const vy = sy - 4 + bob;
    const s = v.scale;
    // Тело
    ctx.fillStyle = v.dir > 0 ? "#a04030" : "#304a80";
    ctx.fillRect(v.x - 3 * s, vy - 12 * s, 6 * s, 12 * s);
    // Голова
    ctx.fillStyle = "#e0b080";
    ctx.beginPath();
    ctx.arc(v.x, vy - 16 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
    // Ноги (анимация)
    ctx.strokeStyle = "#3a2a1a";
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.moveTo(v.x - 1.5 * s, vy);
    ctx.lineTo(v.x - 2 * s + Math.sin(v.phase) * 2 * s, vy + 4 * s);
    ctx.moveTo(v.x + 1.5 * s, vy);
    ctx.lineTo(v.x + 2 * s - Math.sin(v.phase) * 2 * s, vy + 4 * s);
    ctx.stroke();
  }
}

// ---------- Вода ----------
let waterPhase = 0;
function drawWater(dt) {
  waterPhase += dt;
  const sy = SHORE_Y() + 30;
  const bottom = CH;
  const grad = ctx.createLinearGradient(0, sy, 0, bottom);
  if (dayTime > 0.25 && dayTime < 0.75) {
    grad.addColorStop(0, "#3a7a9a");
    grad.addColorStop(0.4, "#2a5a7a");
    grad.addColorStop(1, "#1a3a5a");
  } else {
    grad.addColorStop(0, "#1a3a5a");
    grad.addColorStop(0.5, "#0f2840");
    grad.addColorStop(1, "#081828");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, sy, CW, bottom - sy);

  // Рябь — горизонтальные линии
  for (let i = 0; i < 12; i++) {
    const y = sy + 8 + i * ((bottom - sy) / 12);
    const offset = Math.sin(waterPhase * 1.5 + i * 0.7) * 20;
    ctx.strokeStyle = `rgba(160,220,240,${0.04 + 0.03 * Math.sin(i)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= CW; x += 30) {
      const yy = y + Math.sin(x * 0.02 + waterPhase * 1.2 + i) * 2;
      ctx.lineTo(x + offset, yy);
    }
    ctx.stroke();
  }

  // Блики от солнца/луны
  const hz = HORIZON_Y();
  const sunT = clamp((dayTime - 0.25) / 0.55, 0, 1);
  const blikX = dayTime > 0.25 && dayTime < 0.8 ? lerp(CW * 0.15, CW * 0.85, sunT) : CW * 0.5;
  for (let i = 0; i < 25; i++) {
    const by = sy + Math.random() * (bottom - sy);
    const bx = blikX + (Math.random() - 0.5) * 120;
    const a = 0.08 + Math.random() * 0.12;
    ctx.fillStyle = `rgba(255,240,180,${a})`;
    ctx.beginPath();
    ctx.ellipse(bx, by, 4 + Math.random() * 8, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Декоративные рыбки в воде
  for (const wf of waterFish) {
    wf.x += wf.dir * wf.speed * dt;
    wf.wobble += dt * 3;
    if (wf.x < -30) { wf.x = CW + 30; }
    if (wf.x > CW + 30) { wf.x = -30; }
    ctx.save();
    ctx.translate(wf.x, wf.y + Math.sin(wf.wobble) * 3);
    ctx.scale(wf.dir, 1);
    ctx.fillStyle = `rgba(60,90,110,${0.3 * wf.size})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8 * wf.size, 3 * wf.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8 * wf.size, 0);
    ctx.lineTo(-13 * wf.size, -3 * wf.size);
    ctx.lineTo(-13 * wf.size, 3 * wf.size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// ---------- Причал ----------
function drawPier() {
  const px = CW * 0.45;
  const py = SHORE_Y() + 34;
  // Сваи
  ctx.fillStyle = "#5a4028";
  for (let i = 0; i < 5; i++) {
    const x = px + i * 22;
    ctx.fillRect(x, py, 6, 50);
  }
  // Настил
  ctx.fillStyle = "#8a6a40";
  ctx.fillRect(px - 8, py - 6, 110, 10);
  ctx.fillStyle = "#7a5a30";
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(px - 8 + i * 11, py - 6, 1, 10);
  }
  // Перила
  ctx.strokeStyle = "#6a4a28";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px - 8, py - 12);
  ctx.lineTo(px + 102, py - 12);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(px - 8 + i * 20, py - 12);
    ctx.lineTo(px - 8 + i * 20, py - 6);
    ctx.stroke();
  }
}

// ---------- Лодка с дедом Сашей ----------
function drawBoat() {
  const bx = boat.x;
  const by = boat.y;
  const bob = Math.sin(boat.bobPhase) * 3;
  const tilt = Math.sin(boat.bobPhase * 0.7) * 0.04;

  ctx.save();
  ctx.translate(bx, by + bob);
  ctx.rotate(tilt);

  // Корпус лодки
  ctx.fillStyle = "#2d6b2d";
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.quadraticCurveTo(-50, 14, -30, 18);
  ctx.lineTo(30, 18);
  ctx.quadraticCurveTo(50, 14, 45, 0);
  ctx.closePath();
  ctx.fill();
  // Борт
  ctx.fillStyle = "#3a8a3a";
  ctx.fillRect(-45, -3, 90, 6);
  // Внутренность
  ctx.fillStyle = "#5a4020";
  ctx.fillRect(-38, 2, 76, 4);
  // Скамья
  ctx.fillStyle = "#7a5a30";
  ctx.fillRect(-20, 6, 40, 3);

  // Дед Саша
  // Тело/жилетка
  ctx.fillStyle = "#4a5a3a";
  ctx.fillRect(-8, -8, 18, 16);
  // Рука
  ctx.fillStyle = "#5a6a4a";
  ctx.fillRect(-2, -4, 8, 4);
  // Голова
  ctx.fillStyle = "#e8c8a0";
  ctx.beginPath();
  ctx.arc(2, -14, 7, 0, Math.PI * 2);
  ctx.fill();
  // Борода
  ctx.fillStyle = "#c8c8c8";
  ctx.beginPath();
  ctx.arc(2, -10, 4, 0, Math.PI);
  ctx.fill();
  // Кепка
  ctx.fillStyle = "#3a3a5a";
  ctx.beginPath();
  ctx.arc(2, -18, 7, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-3, -18, 14, 2);
  // Удочка
  ctx.strokeStyle = "#8a6a40";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(2, -2);
  ctx.lineTo(60, -35);
  ctx.stroke();
  // Леска от удочки
  ctx.strokeStyle = "rgba(220,240,240,0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, -35);
  ctx.lineTo(70, 30);
  ctx.stroke();

  ctx.restore();

  // Зона тапа (большая)
  boat.tapArea = { x: bx - 55, y: by + bob - 30, w: 110, h: 60 };
}

// ---------- Поплавок и леска ----------
function drawFloat() {
  if (!floatPos) return;
  const rodX = boat.x + 60;
  const rodY = boat.y - 35 + Math.sin(boat.bobPhase) * 3;
  // Леска
  ctx.strokeStyle = "rgba(230,240,240,0.6)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(rodX, rodY);
  ctx.quadraticCurveTo(
    (rodX + floatPos.x) / 2,
    Math.min(rodY, floatPos.y) - 20,
    floatPos.x,
    floatPos.y
  );
  ctx.stroke();

  // Поплавок
  const bob = Math.sin(frameTime * 4) * 2;
  const fy = floatPos.y + bob;
  // Антенна
  ctx.fillStyle = "#ff4040";
  ctx.fillRect(floatPos.x - 1, fy - 14, 2, 8);
  // Тело
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(floatPos.x, fy - 2, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e04040";
  ctx.beginPath();
  ctx.ellipse(floatPos.x, fy - 5, 4, 3, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- Прицел заброса ----------
let aimPoint = null;
function drawAim() {
  if (!aimPoint) return;
  const pulse = 0.6 + 0.4 * Math.sin(frameTime * 5);
  ctx.strokeStyle = `rgba(120,240,200,${pulse})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(aimPoint.x, aimPoint.y, 14 + pulse * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(aimPoint.x - 20, aimPoint.y);
  ctx.lineTo(aimPoint.x - 8, aimPoint.y);
  ctx.moveTo(aimPoint.x + 8, aimPoint.y);
  ctx.lineTo(aimPoint.x + 20, aimPoint.y);
  ctx.stroke();
}

// ---------- Полёт снасти ----------
function drawFlyingFloat() {
  if (!flyingFloat) return;
  const t = flyingFloat.t;
  const x = lerp(flyingFloat.sx, flyingFloat.ex, t);
  const y = lerp(flyingFloat.sy, flyingFloat.ey, t) - Math.sin(t * Math.PI) * 80;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(x, y - 2, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e04040";
  ctx.beginPath();
  ctx.ellipse(x, y - 5, 4, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff4040";
  ctx.fillRect(x - 1, y - 14, 2, 8);
}

// ---------- Главный рендер ----------
function render(dt) {
  frameTime += dt;
  // Смена времени суток
  dayTime += dt * 0.008;
  if (dayTime > 1) dayTime -= 1;

  ctx.clearRect(0, 0, CW, CH);

  drawSky();
  drawSunMoon();
  drawClouds(dt);
  drawFarShore();
  drawHouses();
  drawTrees();
  drawSmoke(dt);
  drawVillagers(dt);
  drawWater(dt);
  drawPier();
  drawBoat();
  drawFloat();
  drawFlyingFloat();
  drawAim();

  // Ночное затемнение
  if (dayTime > 0.8 || dayTime < 0.2) {
    const nightT = dayTime > 0.8 ? (dayTime - 0.8) / 0.2 : (0.2 - dayTime) / 0.2;
    ctx.fillStyle = `rgba(5,15,35,${nightT * 0.35})`;
    ctx.fillRect(0, 0, CW, CH);
  }
}

// ============================================================
// ИГРОВАЯ ЛОГИКА
// ============================================================

// Определение глубины по точке тапа
function depthFromPoint(x, y) {
  const sy = SHORE_Y() + 30;
  if (y < sy) return null;
  const depthRatio = clamp((y - sy) / (CH - sy), 0, 1);
  // Дальше от берега — глубже (по x тоже: центр — яма)
  const distFromShore = y - sy;
  const maxDist = CH - sy;
  const t = distFromShore / maxDist;
  if (t < 0.3) return DEPTH_ZONES.SHORE;
  if (t < 0.65) return DEPTH_ZONES.MIDDLE;
  return DEPTH_ZONES.DEEP;
}

// Проверка доступности глубины удочкой
function rodCanReach(depth) {
  const rod = RODS.find((r) => r.id === state.selectedRod);
  if (!rod) return depth === DEPTH_ZONES.SHORE;
  if (rod.maxDepth === "яма") return true;
  if (rod.maxDepth === "средняя вода") return depth !== DEPTH_ZONES.DEEP;
  return depth === DEPTH_ZONES.SHORE;
}

// Выбор рыбы по глубине и наживке
function rollFish(depth) {
  const bait = BAITS.find((b) => b.id === state.selectedBait);
  const baitName = bait ? bait.name : "червь";
  const hook = HOOKS.find((h) => h.id === state.selectedHook);
  const catchBonus = hook ? hook.catchBonus : 0;

  // Фильтр по глубине
  let candidates = FISH_DB.filter((f) => f.depth === depth);
  if (candidates.length === 0) candidates = FISH_DB.slice();

  // Взвешивание: любимая наживка повышает шанс
  const weights = candidates.map((f) => {
    let w = 1;
    if (f.preferredBaits.includes(baitName)) w *= 4;
    // Редкость
    switch (f.rarity) {
      case "обычная": w *= 10; break;
      case "необычная": w *= 5; break;
      case "редкая": w *= 2; break;
      case "эпическая": w *= 0.8; break;
      case "легендарная": w *= 0.3; break;
    }
    // Бонус крючка на крупняк
    if (f.maxWeight > 3 && catchBonus > 0) w *= (1 + catchBonus);
    return w;
  });

  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i];
  }
  return candidates[0];
}

// Генерация веса рыбы
function rollWeight(fish) {
  const t = Math.pow(Math.random(), 2.2); // смещение к мелким
  return fish.minWeight + (fish.maxWeight - fish.minWeight) * t;
}

// Заброс
function castTo(x, y) {
  if (gameState !== GameState.IDLE) return;
  const depth = depthFromPoint(x, y);
  if (!depth) {
    showToast("Тапните по воде, а не по берегу");
    return;
  }
  if (!rodCanReach(depth)) {
    showToast("Эта снасть не достанет до такой глубины. Купите получше в магазине.");
    return;
  }
  // Проверка наживки
  if ((state.baitInventory[state.selectedBait] || 0) <= 0) {
    showToast("Наживка закончилась! Купите в магазине.");
    return;
  }

  currentTargetDepth = depth;
  flyingFloat = {
    sx: boat.x + 60,
    sy: boat.y - 35,
    ex: x,
    ey: y,
    t: 0,
  };
  floatPos = { x: x, y: y };
  gameState = GameState.FLYING;
  aimPoint = null;
  updateActionButton("Подсечь", false);
  setHint("Ждём поклёвки...");
  hideHintDelayed(2);
}

// Поклёвка
function triggerBite() {
  gameState = GameState.BITE;
  currentFish = rollFish(currentTargetDepth);
  const w = rollWeight(currentFish);
  currentFish._rolledWeight = w;
  // Расход наживки
  state.baitInventory[state.selectedBait] = Math.max(0, (state.baitInventory[state.selectedBait] || 0) - 1);
  saveState();
  updateBaitLabel();
  updateActionButton("Подсечь!", true);
  showToast("Поклёвка! Тапните «Подсечь»!");
}

// Подсечка
function hookFish() {
  if (gameState !== GameState.BITE) return;
  const hook = HOOKS.find((h) => h.id === state.selectedHook);
  const bonus = hook ? hook.catchBonus : 0;
  // Шанс успешной подсечки
  const successChance = 0.7 + bonus * 0.5;
  if (Math.random() > successChance) {
    // Сорвалась
    showToast("Сорвалась! В следующий раз повезёт.");
    resetToIdle();
    return;
  }
  // Начинаем вываживание
  gameState = GameState.FIGHTING;
  fightProgress = 0;
  fightTension = 0.3;
  isHoldingAction = false;
  updateActionButton("Тянуть", false);
  setHint("Удерживайте кнопку «Тянуть», чтобы подматывать. Следите за натяжением!");
  hideHintDelayed(3);
}

// Вываживание — тик
function updateFight(dt) {
  const line = LINES.find((l) => l.id === state.selectedLine);
  const reel = REELS.find((r) => r.id === state.selectedReel);
  const strength = line ? line.strength : 1;
  const tensionBonus = reel ? reel.tensionBonus : 0;
  // Сложность зависит от веса
  const weight = currentFish._rolledWeight;
  const maxW = currentFish.maxWeight;
  const difficulty = 0.3 + (weight / maxW) * 0.7;

  if (isHoldingAction) {
    // Тянем
    fightProgress += dt * (0.12 + tensionBonus * 0.1) / difficulty;
    fightTension += dt * 0.35 * difficulty;
  } else {
    // Отдыхаем
    fightProgress -= dt * 0.02;
    fightTension -= dt * 0.25;
  }
  fightTension = clamp(fightTension, 0, 1);
  fightProgress = clamp(fightProgress, 0, 1);

  // Проверка обрыва
  const tensionLimit = 0.85 + strength * 0.1;
  if (fightTension > tensionLimit) {
    showToast("Леска не выдержала! Усильте снасть или тяните аккуратнее.");
    resetToIdle();
    return;
  }
  // Поймали
  if (fightProgress >= 1) {
    catchFish();
  }
}

// Поймали рыбу
function catchFish() {
  const fish = currentFish;
  const w = fish._rolledWeight;
  const price = Math.round(w * fish.pricePerKg);
  const entry = {
    fishId: fish.id,
    weight: Math.round(w * 100) / 100,
    price,
    time: Date.now(),
  };
  state.keepnet.push(entry);
  state.totalCaught++;
  // Энциклопедия
  if (!state.encyclopedia.includes(fish.id)) {
    state.encyclopedia.push(fish.id);
  }
  // XP
  state.xp += Math.round(10 + w * 2);
  const xpNeeded = state.level * 100;
  if (state.xp >= xpNeeded) {
    state.xp -= xpNeeded;
    state.level++;
    showToast(`Новый уровень: ${state.level}!`);
  }
  saveState();
  updateStatusBar();
  showToast(`Пойман ${fish.name}! Вес: ${entry.weight} кг. Цена: ${price} 🪙`);
  resetToIdle();
}

// Сброс в ожидание
function resetToIdle() {
  gameState = GameState.IDLE;
  currentFish = null;
  floatPos = null;
  flyingFloat = null;
  fightProgress = 0;
  fightTension = 0;
  isHoldingAction = false;
  updateActionButton("Подсечь", false);
  setHint("Тапните по воде, чтобы забросить снасть");
  hideHintDelayed(4);
}

// ============================================================
// ОБНОВЛЕНИЕ UI
// ============================================================
function updateStatusBar() {
  $("coins-label").textContent = state.coins;
  $("level-label").textContent = state.level;
  updateBaitLabel();
}

function updateBaitLabel() {
  const bait = BAITS.find((b) => b.id === state.selectedBait);
  const count = state.baitInventory[state.selectedBait] || 0;
  $("bait-label").textContent = `${bait ? bait.name : "—"} (${count})`;
}

function updateActionButton(text, pulse) {
  const btn = $("action-btn");
  btn.textContent = text;
  btn.classList.toggle("pulse", pulse);
  btn.classList.toggle("hold-mode", text === "Тянуть");
}

let hintTimeout = null;
function setHint(text) {
  const el = $("hint-bar");
  el.textContent = text;
  el.classList.remove("fade");
  clearTimeout(hintTimeout);
}
function hideHintDelayed(sec) {
  clearTimeout(hintTimeout);
  hintTimeout = setTimeout(() => {
    $("hint-bar").classList.add("fade");
  }, sec * 1000);
}

let toastTimeout = null;
function showToast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.remove("hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add("hidden"), 2800);
}

// ---------- Шкала натяжения ----------
const tensionCanvas = $("tension-gauge");
const tctx = tensionCanvas.getContext("2d");
let tensionCanvasW = 170, tensionCanvasH = 170;

function resizeTensionCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  tensionCanvas.width = tensionCanvasW * dpr;
  tensionCanvas.height = tensionCanvasH * dpr;
  tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawTensionGauge() {
  tctx.clearRect(0, 0, tensionCanvasW, tensionCanvasH);
  if (gameState !== GameState.FIGHTING) return;

  const cx = tensionCanvasW / 2;
  const cy = tensionCanvasH / 2;
  const r = 60;
  const startAngle = Math.PI * 0.75;
  const endAngle = Math.PI * 2.25;

  // Фон
  tctx.lineWidth = 10;
  tctx.strokeStyle = "rgba(30,60,80,0.5)";
  tctx.beginPath();
  tctx.arc(cx, cy, r, startAngle, endAngle);
  tctx.stroke();

  // Прогресс вываживания (внешнее кольцо)
  tctx.lineWidth = 6;
  tctx.strokeStyle = "#5fe0b0";
  tctx.beginPath();
  tctx.arc(cx, cy, r + 12, startAngle, startAngle + (endAngle - startAngle) * fightProgress);
  tctx.stroke();

  // Натяжение (внутренняя дуга)
  const tensionColor = fightTension > 0.7 ? "#ff5050" : fightTension > 0.45 ? "#ffb040" : "#4ab0ff";
  tctx.lineWidth = 12;
  tctx.strokeStyle = tensionColor;
  tctx.beginPath();
  tctx.arc(cx, cy, r, startAngle, startAngle + (endAngle - startAngle) * fightTension);
  tctx.stroke();

  // Риск-зона
  const riskStart = startAngle + (endAngle - startAngle) * 0.85;
  tctx.lineWidth = 3;
  tctx.strokeStyle = "rgba(255,60,60,0.7)";
  tctx.beginPath();
  tctx.arc(cx, cy, r + 2, riskStart, endAngle);
  tctx.stroke();
}

// ============================================================
// МОДАЛЬНЫЕ ОКНА
// ============================================================
function openModal(title) {
  $("modal-title").textContent = title;
  $("modal-overlay").classList.remove("hidden");
}
function closeModal() {
  $("modal-overlay").classList.add("hidden");
}

$("modal-close").addEventListener("click", closeModal);
$("modal-overlay").addEventListener("click", (e) => {
  if (e.target === $("modal-overlay")) closeModal();
});

// ---------- Модалка «Снасти» ----------
function renderTackleModal() {
  const body = $("modal-body");
  let html = "";

  // Удилища
  html += `<div class="modal-section-title">Удилища</div><div class="card-grid">`;
  for (const rod of RODS) {
    const owned = state.ownedRods.includes(rod.id);
    const selected = state.selectedRod === rod.id;
    html += `
      <div class="item-card ${selected ? "selected" : ""}" data-type="rod" data-id="${rod.id}">
        ${selected ? '<span class="item-badge badge-selected">Выбрано</span>' : owned ? '<span class="item-badge badge-owned">Есть</span>' : ""}
        <div class="item-name">${rod.name}</div>
        <div class="item-desc">${rod.desc}<br>До: ${rod.maxDepth}</div>
        ${!owned ? `<div class="item-price">${rod.price} 🪙</div>` : ""}
      </div>`;
  }
  html += `</div>`;

  // Катушки
  html += `<div class="modal-section-title">Катушки</div><div class="card-grid">`;
  for (const reel of REELS) {
    const owned = state.ownedReels.includes(reel.id);
    const selected = state.selectedReel === reel.id;
    html += `
      <div class="item-card ${selected ? "selected" : ""}" data-type="reel" data-id="${reel.id}">
        ${selected ? '<span class="item-badge badge-selected">Выбрано</span>' : owned ? '<span class="item-badge badge-owned">Есть</span>' : ""}
        <div class="item-name">${reel.name}</div>
        <div class="item-desc">${reel.desc}</div>
        ${!owned ? `<div class="item-price">${reel.price} 🪙</div>` : ""}
      </div>`;
  }
  html += `</div>`;

  // Лески
  html += `<div class="modal-section-title">Лески</div><div class="card-grid">`;
  for (const line of LINES) {
    const owned = state.ownedLines.includes(line.id);
    const selected = state.selectedLine === line.id;
    html += `
      <div class="item-card ${selected ? "selected" : ""}" data-type="line" data-id="${line.id}">
        ${selected ? '<span class="item-badge badge-selected">Выбрано</span>' : owned ? '<span class="item-badge badge-owned">Есть</span>' : ""}
        <div class="item-name">${line.name}</div>
        <div class="item-desc">${line.desc}</div>
        ${!owned ? `<div class="item-price">${line.price} 🪙</div>` : ""}
      </div>`;
  }
  html += `</div>`;

  // Крючки
  html += `<div class="modal-section-title">Крючки</div><div class="card-grid">`;
  for (const hook of HOOKS) {
    const owned = state.ownedHooks.includes(hook.id);
    const selected = state.selectedHook === hook.id;
    html += `
      <div class="item-card ${selected ? "selected" : ""}" data-type="hook" data-id="${hook.id}">
        ${selected ? '<span class="item-badge badge-selected">Выбрано</span>' : owned ? '<span class="item-badge badge-owned">Есть</span>' : ""}
        <div class="item-name">${hook.name}</div>
        <div class="item-desc">${hook.desc}</div>
        ${!owned ? `<div class="item-price">${hook.price} 🪙</div>` : ""}
      </div>`;
  }
  html += `</div>`;

  // Наживки
  html += `<div class="modal-section-title">Наживки</div><div class="card-grid">`;
  for (const bait of BAITS) {
    const count = state.baitInventory[bait.id] || 0;
    const selected = state.selectedBait === bait.id;
    html += `
      <div class="item-card ${selected ? "selected" : ""}" data-type="bait" data-id="${bait.id}">
        ${selected ? '<span class="item-badge badge-selected">Выбрано</span>' : ""}
        <div class="item-name">${bait.name}</div>
        <div class="item-desc">${bait.desc}</div>
        <div class="item-price">В наличии: ${count}</div>
      </div>`;
  }
  html += `</div>`;

  body.innerHTML = html;

  body.querySelectorAll(".item-card").forEach((card) => {
    card.addEventListener("click", () => {
      const type = card.dataset.type;
      const id = card.dataset.id;
      handleTackleClick(type, id);
    });
  });
}

function handleTackleClick(type, id) {
  if (type === "bait") {
    if ((state.baitInventory[id] || 0) <= 0) {
      showToast("Эта наживка закончилась. Купите в магазине.");
      return;
    }
    state.selectedBait = id;
    saveState();
    updateBaitLabel();
    renderTackleModal();
    showToast("Наживка выбрана: " + BAITS.find((b) => b.id === id).name);
    return;
  }

  const lists = {
    rod: { list: RODS, owned: "ownedRods", selected: "selectedRod" },
    reel: { list: REELS, owned: "ownedReels", selected: "selectedReel" },
    line: { list: LINES, owned: "ownedLines", selected: "selectedLine" },
    hook: { list: HOOKS, owned: "ownedHooks", selected: "selectedHook" },
  };
  const cfg = lists[type];
  if (!cfg) return;
  const owned = state[cfg.owned].includes(id);
  if (owned) {
    state[cfg.selected] = id;
    saveState();
    renderTackleModal();
    showToast("Снасть выбрана");
  } else {
    const item = cfg.list.find((x) => x.id === id);
    if (!item) return;
    if (state.coins < item.price) {
      showToast("Недостаточно монет");
      return;
    }
    state.coins -= item.price;
    state[cfg.owned].push(id);
    state[cfg.selected] = id;
    saveState();
    updateStatusBar();
    renderTackleModal();
    showToast("Куплено: " + item.name);
  }
}

// ---------- Модалка «Садок» ----------
function renderKeepnetModal() {
  const body = $("modal-body");
  if (state.keepnet.length === 0) {
    body.innerHTML = `<div class="empty-msg">Садок пуст. Пора на рыбалку!</div>`;
    return;
  }
  let html = "";
  let total = 0;
  for (const e of state.keepnet) {
    const f = FISH_MAP[e.fishId];
    if (!f) continue;
    total += e.price;
    html += `
      <div class="sell-row">
        <div>
          <div class="fish-info">${f.icon} ${f.name}</div>
          <div class="fish-meta">${e.weight} кг · ${e.price} 🪙</div>
        </div>
      </div>`;
  }
  html += `<button class="btn-primary" id="sell-all-btn">Продать всё за ${total} 🪙</button>`;
  html += `<button class="btn-primary" id="clear-keepnet-btn" style="background:linear-gradient(180deg,#8a3030,#501414);margin-top:6px">Выпустить всю рыбу</button>`;
  body.innerHTML = html;

  $("sell-all-btn").addEventListener("click", () => {
    state.coins += total;
    state.totalSold += total;
    state.keepnet = [];
    saveState();
    updateStatusBar();
    renderKeepnetModal();
    showToast(`Продано на ${total} 🪙`);
  });
  $("clear-keepnet-btn").addEventListener("click", () => {
    state.keepnet = [];
    saveState();
    renderKeepnetModal();
    showToast("Рыба выпущена");
  });
}

// ---------- Модалка «Магазин» ----------
function renderShopModal() {
  const body = $("modal-body");
  let html = `<div class="modal-section-title">Наживка</div><div class="card-grid">`;
  for (const bait of BAITS) {
    const count = state.baitInventory[bait.id] || 0;
    html += `
      <div class="item-card" data-buy="${bait.id}">
        <div class="item-name">${bait.name}</div>
        <div class="item-desc">${bait.desc}</div>
        <div class="item-price">${bait.price} 🪙 · есть: ${count}</div>
      </div>`;
  }
  html += `</div>`;
  body.innerHTML = html;

  body.querySelectorAll("[data-buy]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.buy;
      const bait = BAITS.find((b) => b.id === id);
      if (state.coins < bait.price) {
        showToast("Недостаточно монет");
        return;
      }
      state.coins -= bait.price;
      state.baitInventory[id] = (state.baitInventory[id] || 0) + 1;
      saveState();
      updateStatusBar();
      renderShopModal();
      showToast(`Куплено: ${bait.name}`);
    });
  });
}

// ---------- Модалка «Энциклопедия» ----------
function renderEncyclopediaModal() {
  const body = $("modal-body");
  let html = `<div class="modal-section-title">Поймано видов: ${state.encyclopedia.length} из ${FISH_DB.length}</div>`;
  for (const f of FISH_DB) {
    const known = state.encyclopedia.includes(f.id);
    html += `
      <div class="enc-entry ${known ? "" : "unknown"}">
        <div class="enc-fish-icon">${known ? f.icon : "❓"}</div>
        <div class="enc-info">
          <div class="enc-name">${known ? f.name : "Неизвестная рыба"}</div>
          <div class="enc-meta">
            ${known ? `Редкость: ${f.rarity} · Вес: ${f.minWeight}–${f.maxWeight} кг · Цена: ${f.pricePerKg} 🪙/кг<br>Глубина: ${f.depth} · Наживка: ${f.preferredBaits.join(", ")}` : "Поймайте, чтобы открыть"}
          </div>
        </div>
      </div>`;
  }
  body.innerHTML = html;
}

// ---------- Кнопки верхней панели ----------
document.querySelectorAll(".top-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = btn.dataset.modal;
    if (modal === "tackle") {
      openModal("Снасти и наживки");
      renderTackleModal();
    } else if (modal === "keepnet") {
      openModal("Садок");
      renderKeepnetModal();
    } else if (modal === "shop") {
      openModal("Магазин наживки");
      renderShopModal();
    } else if (modal === "encyclopedia") {
      openModal("Энциклопедия рыб");
      renderEncyclopediaModal();
    }
  });
});

// ============================================================
// ВВОД
// ============================================================

// Тап по canvas — заброс или открытие деда
canvas.addEventListener("pointerdown", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Проверка тапа по лодке
  if (boat.tapArea) {
    const ta = boat.tapArea;
    if (x >= ta.x && x <= ta.x + ta.w && y >= ta.y && y <= ta.y + ta.h) {
      openGrandpaDialog();
      return;
    }
  }

  // Иначе — заброс
  if (gameState === GameState.IDLE) {
    aimPoint = { x, y };
    castTo(x, y);
  }
});

// Кнопка действия: тап (подсечка) / удержание (тянуть)
const actionBtn = $("action-btn");

actionBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (gameState === GameState.BITE) {
    hookFish();
    return;
  }
  if (gameState === GameState.FIGHTING) {
    isHoldingAction = true;
  }
});

actionBtn.addEventListener("pointerup", (e) => {
  e.preventDefault();
  isHoldingAction = false;
});

actionBtn.addEventListener("pointercancel", (e) => {
  isHoldingAction = false;
});

actionBtn.addEventListener("pointerleave", (e) => {
  isHoldingAction = false;
});

// ============================================================
// ДЕД САША — ДИАЛОГ
// ============================================================
let lastPhrase = "";
function openGrandpaDialog() {
  let phrase;
  let attempts = 0;
  do {
    phrase = pick(GRANDPA_PHRASES);
    attempts++;
  } while (phrase === lastPhrase && attempts < 5);
  lastPhrase = phrase;
  $("grandpa-text").textContent = phrase;
  $("grandpa-dialog").classList.remove("hidden");
}

$("grandpa-close").addEventListener("click", () => {
  $("grandpa-dialog").classList.add("hidden");
});

$("grandpa-dialog").addEventListener("click", (e) => {
  if (e.target === $("grandpa-dialog")) {
    $("grandpa-dialog").classList.add("hidden");
  }
});

// ============================================================
// ГЛАВНЫЙ ЦИКЛ
// ============================================================
let lastTimestamp = 0;

function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;

  // Обновления логики
  updateBoat();

  if (gameState === GameState.FLYING && flyingFloat) {
    flyingFloat.t += dt * 1.8;
    if (flyingFloat.t >= 1) {
      flyingFloat.t = 1;
      flyingFloat = null;
      gameState = GameState.WAITING;
      biteTimer = rand(2.5, 6.5);
    }
  }

  if (gameState === GameState.WAITING) {
    biteTimer -= dt;
    // Лёгкое покачивание поплавка
    if (floatPos) {
      floatPos.y += Math.sin(frameTime * 2) * 0.1;
    }
    if (biteTimer <= 0) {
      // Проверка наживки
      if ((state.baitInventory[state.selectedBait] || 0) <= 0) {
        showToast("Наживка закончилась! Купите в магазине.");
        resetToIdle();
      } else {
        triggerBite();
      }
    }
  }

  if (gameState === GameState.FIGHTING) {
    updateFight(dt);
  }

  render(dt);
  drawTensionGauge();

  requestAnimationFrame(gameLoop);
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================
function checkOrientation() {
  const isPortrait = window.innerHeight > window.innerWidth;
  $("rotate-overlay").classList.toggle("active", isPortrait);
}

function init() {
  resizeCanvas();
  resizeTensionCanvas();
  initClouds();
  initVillagers();
  initWaterFish();
  updateBoat();
  updateStatusBar();
  checkOrientation();

  // Слушатель изменения ориентации
  window.addEventListener("resize", () => {
    checkOrientation();
    // Пересоздаём облака при изменении размера
    if (Math.abs(CW - window.innerWidth) > 50) {
      initClouds();
      initVillagers();
      initWaterFish();
    }
    resizeCanvas();
    updateBoat();
  });

  if (screen.orientation && screen.orientation.addEventListener) {
    screen.orientation.addEventListener("change", checkOrientation);
  }

  requestAnimationFrame(gameLoop);
}

// Запуск
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

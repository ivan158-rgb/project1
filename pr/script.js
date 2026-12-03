/* =========================================================
   ДАННЫЕ КАТАЛОГА
   ========================================================= */

const MOVIES = [
  {
    id: "m1",
    title: "Один дома",
    year: 1990,
    mood: "Семейная классика",
    duration: "1ч 43м",
    coziness: 5,
    emoji: "🏠",
    gradient: "linear-gradient(135deg, #8b1e3f, #2c5e3b)",
    image: "images/movies/home alone.jpg",
    description: "Восьмилетний Кевин остаётся один на Рождество и защищает дом от незадачливых грабителей."
  },
  {
    id: "m2",
    title: "Клаус",
    year: 2019,
    mood: "Уют и магия",
    duration: "1ч 36м",
    coziness: 5,
    emoji: "✉️",
    gradient: "linear-gradient(135deg, #1b4353, #a83c32)",
    image: "images/movies/klaus.jpg",
    description: "Трогательный мультфильм о ленивом почтальоне и таинственном плотнике, подаривших городу праздник."
  },
  {
    id: "m3",
    title: "Отпуск по обмену",
    year: 2006,
    mood: "Романтика",
    duration: "2ч 16м",
    coziness: 5,
    emoji: "🧣",
    gradient: "linear-gradient(135deg, #6d3b47, #b88b4a)",
    image: "images/movies/holiday.jpg",
    description: "Две женщины меняются домами перед Рождеством — заснеженный английский коттедж против солнечной Калифорнии."
  },
  {
    id: "m4",
    title: "Гарри Поттер и философский камень",
    year: 2001,
    mood: "Уют и магия",
    duration: "2ч 32м",
    coziness: 5,
    emoji: "🦉",
    gradient: "linear-gradient(135deg, #1b2845, #5c2c2c)",
    image: "images/movies/harry potter.jpg",
    description: "Большой зал в снегу, свитеры с инициалами и ощущение настоящего зимнего волшебства."
  },
  {
    id: "m5",
    title: "Реальная любовь",
    year: 2003,
    mood: "Романтика",
    duration: "2ч 15м",
    coziness: 4,
    emoji: "💌",
    gradient: "linear-gradient(135deg, #7f1d1d, #3b1d36)",
    image: "images/movies/love.jpg",
    description: "Девять переплетающихся историй о любви, дружбе и предпраздничном Лондоне."
  },
  {
    id: "m6",
    title: "Полярный экспресс",
    year: 2004,
    mood: "Уют и магия",
    duration: "1ч 40м",
    coziness: 4,
    emoji: "🚂",
    gradient: "linear-gradient(135deg, #102a43, #334e68)",
    image: "images/movies/polar.jpg",
    description: "Ночное путешествие на волшебном поезде к Северному полюсу с горячим шоколадом."
  },
  {
    id: "m7",
    title: "Ирония судьбы, или С лёгким паром!",
    year: 1975,
    mood: "Семейная классика",
    duration: "3ч 04м",
    coziness: 5,
    emoji: "🗝️",
    gradient: "linear-gradient(135deg, #2d4739, #8c6239)",
    image: "images/movies/ironia.jpg",
    description: "Главный символ предновогодней суеты, мандаринов и неожиданных встреч."
  },
  {
    id: "m8",
    title: "Эльф",
    year: 2003,
    mood: "Для компании",
    duration: "1ч 37м",
    coziness: 4,
    emoji: "🧝",
    gradient: "linear-gradient(135deg, #1f5c3a, #b07d2b)",
    image: "images/movies/elf.jpg",
    description: "Добрая комедия о человеке, выросшем среди эльфов Санты и приехавшем в Нью-Йорк."
  }
];

const RECIPES = [
  {
    id: "r1",
    title: "Пряный безалкогольный глинтвейн",
    category: "Напитки",
    time: "20 мин",
    difficulty: "Легко",
    emoji: "🍷",
    gradient: "linear-gradient(135deg, #6b1227, #2e0f18)",
    image: "images/recipes/glintveyn.jpg",
    description: "Ароматный виноградно-вишнёвый напиток с апельсином, корицей и бадьяном.",
    ingredients: [
      "Виноградный или вишнёвый сок — 1 л",
      "Апельсин — 1 шт.",
      "Яблоко — 1 шт.",
      "Палочки корицы — 2 шт.",
      "Гвоздика — 4 бутона",
      "Бадьян — 2 звёздочки",
      "Мёд — 2 ст. л."
    ],
    steps: [
      "Нарежьте апельсин кружочками, а яблоко — тонкими дольками.",
      "Перелейте сок в сотейник, добавьте фрукты и все специи.",
      "Томите на слабом огне 15 минут, не доводя до кипения.",
      "Снимите с плиты, добавьте мёд и дайте настояться 10 минут под крышкой."
    ],
    tip: "Не кипятите напиток — при температуре выше 80 °C специи начинают горчить, а аромат цитрусов улетучивается."
  },
  {
    id: "r2",
    title: "Утка с яблоками и мандаринами",
    category: "Горячее",
    time: "2ч 15м",
    difficulty: "Средне",
    emoji: "🍗",
    gradient: "linear-gradient(135deg, #7c3a1d, #3b1c0e)",
    image: "images/recipes/utka.jpg",
    description: "Румяная запечённая птица с цитрусовой глазурью и нежной карамельной корочкой.",
    ingredients: [
      "Утка — 2 кг",
      "Кисло-сладкие яблоки — 3 шт.",
      "Мандарины — 3 шт.",
      "Мёд — 2 ст. л.",
      "Соевый соус — 3 ст. л.",
      "Чеснок — 3 зубчика",
      "Соль, чёрный перец, тимьян — по вкусу"
    ],
    steps: [
      "Натрите утку солью, перцем и измельчённым чесноком, оставьте на 1 час.",
      "Начините тушку дольками яблок и половинками мандаринов, скрепите края.",
      "Запекайте в рукаве при 180 °C около 1 часа 40 минут.",
      "Разрежьте рукав, смажьте смесью мёда и соевого соуса и подрумяньте ещё 15–20 минут."
    ],
    tip: "Слейте вытопившийся утиный жир — на нём на следующий день получается отличный запечённый картофель."
  },
  {
    id: "r3",
    title: "Имбирные пряники с глазурью",
    category: "Десерты",
    time: "45 мин",
    difficulty: "Легко",
    emoji: "🍪",
    gradient: "linear-gradient(135deg, #8a5324, #472812)",
    image: "images/recipes/pryaniki.jpg",
    description: "Хрустящие пряники, от аромата которых вся квартира пахнет Рождеством.",
    ingredients: [
      "Мука — 300 г",
      "Сливочное масло — 100 г",
      "Сахар — 100 г",
      "Мёд — 3 ст. л.",
      "Яйцо — 1 шт.",
      "Молотый имбирь и корица — по 1,5 ч. л.",
      "Разрыхлитель — 1 ч. л."
    ],
    steps: [
      "Растопите масло с мёдом и сахаром до однородности, остудите до тёплого состояния.",
      "Вмешайте яйцо, пряности, муку с разрыхлителем и замесите мягкое тесто.",
      "Охладите тесто 30 минут, раскатайте пласт 5 мм и вырежьте фигурки.",
      "Выпекайте 8–10 минут при 180 °C, затем украсьте сахарной глазурью."
    ],
    tip: "Если положить в банку с пряниками дольку свежего яблока, они останутся мягкими всю праздничную неделю."
  },
  {
    id: "r4",
    title: "Тарталетки с красной рыбой и творожным сыром",
    category: "Закуски",
    time: "15 мин",
    difficulty: "Легко",
    emoji: "🥂",
    gradient: "linear-gradient(135deg, #275849, #14332a)",
    image: "images/recipes/tartar.jpg",
    description: "Быстрая и элегантная закуска с ноткой укропа и лимонной цедры.",
    ingredients: [
      "Песочные тарталетки — 12 шт.",
      "Сливочный творожный сыр — 180 г",
      "Слабосолёный лосось или форель — 150 г",
      "Свежий огурец — 1 шт.",
      "Свежий укроп и цедра лимона — по вкусу"
    ],
    steps: [
      "Смешайте творожный сыр с мелко нарезанным укропом и щепоткой лимонной цедры.",
      "Выложите крем в тарталетки с помощью ложки или кондитерского мешка.",
      "Добавьте тонкий ломтик огурца и свёрнутый розочкой кусочек рыбы."
    ],
    tip: "Наполняйте тарталетки максимум за 30 минут до подачи, чтобы тесто оставалось хрустящим."
  },
  {
    id: "r5",
    title: "Сливочный какао с маршмеллоу",
    category: "Напитки",
    time: "10 мин",
    difficulty: "Легко",
    emoji: "☕",
    gradient: "linear-gradient(135deg, #4b2c20, #23130d)",
    image: "images/recipes/marshmello.jpg",
    description: "Густой шоколадный напиток для просмотра фильмов под тёплым пледом.",
    ingredients: [
      "Молоко — 500 мл",
      "Тёмный шоколад — 50 г",
      "Какао-порошок — 2 ст. л.",
      "Сахар — 1–2 ст. л.",
      "Щепотка корицы и соли",
      "Мини-маршмеллоу для подачи"
    ],
    steps: [
      "Подогрейте молоко на среднем огне, не доводя до кипения.",
      "Венчиком вмешайте какао, сахар, соль и поломанный шоколад.",
      "Перемешивайте до полного растворения шоколада и разливайте по кружкам.",
      "Сверху щедро выложите маршмеллоу."
    ],
    tip: "Щепотка морской соли неожиданно ярко раскрывает вкус настоящего тёмного шоколада."
  },
  {
    id: "r6",
    title: "Запечённый камамбер с розмарином и клюквой",
    category: "Закуски",
    time: "20 мин",
    difficulty: "Легко",
    emoji: "🧀",
    gradient: "linear-gradient(135deg, #8c5c23, #4a2d0d)",
    image: "images/recipes/karamber.jpg",
    description: "Тягучий сливочный сыр с пряным чесноком и хрустящим багетом.",
    ingredients: [
      "Сыр камамбер — 1 головка",
      "Клюквенный соус — 2 ст. л.",
      "Веточка розмарина — 1 шт.",
      "Грецкие орехи — горсть",
      "Хрустящий багет — для подачи"
    ],
    steps: [
      "Сделайте на верхней корочке сыра неглубокие надрезы крест-накрест.",
      "Выложите камамбер в форму, добавьте розмарин, клюкву и орехи.",
      "Запекайте 12–15 минут при 190 °C до мягкой текучей серединки.",
      "Подавайте сразу с подсушенными ломтиками багета."
    ],
    tip: "Камамбер вкуснее всего в первые 10 минут после духовки, пока сердцевина полностью расплавлена."
  },
  {
    id: "r7",
    title: "Мандариновый чизкейк без выпечки",
    category: "Десерты",
    time: "35 мин + охлаждение",
    difficulty: "Средне",
    emoji: "🍊",
    gradient: "linear-gradient(135deg, #b5541a, #5c2708)",
    image: "images/recipes/orange.jpg",
    description: "Нежный сливочный десерт с ярким цитрусовым желе сверху.",
    ingredients: [
      "Песочное печенье — 200 г",
      "Сливочное масло — 80 г",
      "Творожный сыр — 400 г",
      "Сливки 33% — 200 мл",
      "Сахарная пудра — 90 г",
      "Мандариновый сок — 250 мл",
      "Желатин — 15 г"
    ],
    steps: [
      "Измельчите печенье в крошку, смешайте с растопленным маслом и утрамбуйте в форму.",
      "Взбейте сливки с пудрой и соедините с творожным сыром и половиной желатина.",
      "Выложите крем на основу и охладите 2 часа.",
      "Растворите оставшийся желатин в тёплом мандариновом соке, залейте верхний слой и уберите в холодильник."
    ],
    tip: "Перед подачей украсьте чизкейк дольками свежих мандаринов и веточкой розмарина."
  }
];

const PLACES = [
  {
    id: "p1",
    title: "Бурабай (Боровое)",
    country: "Казахстан",
    format: "Уютный домик",
    budget: "Средний",
    emoji: "🌲",
    gradient: "linear-gradient(135deg, #174536, #0d241c)",
    image: "images/places/borovoe.jpg",
    description: "Заснеженный сосновый бор, свежий морозный воздух, катание на хаски и тёплые деревянные домики у озёр."
  },
  {
    id: "p2",
    title: "Шымбулак, Алматы",
    country: "Казахстан",
    format: "Горы и лыжи",
    budget: "Выше среднего",
    emoji: "⛷️",
    gradient: "linear-gradient(135deg, #1f4e79, #102a43)",
    image: "images/places/almaty.jpg",
    description: "Высокогорные трассы, ночные катания под огнями прожекторов, панорамные кофейни и каток Медеу."
  },
  {
    id: "p3",
    title: "Рованиеми, Лапландия",
    country: "Финляндия",
    format: "Уютный домик",
    budget: "Высокий",
    emoji: "🦌",
    gradient: "linear-gradient(135deg, #1b3b5f, #3b1d52)",
    image: "images/places/finlandya.jpg",
    description: "Официальная деревня Санта-Клауса, Полярный круг, оленьи упряжки и шанс увидеть северное сияние."
  },
  {
    id: "p4",
    title: "Прага",
    country: "Чехия",
    format: "Праздничный город",
    budget: "Средний",
    emoji: "🏰",
    gradient: "linear-gradient(135deg, #7a283b, #36151e)",
    image: "images/places/praga.jpg",
    description: "Рождественские ярмарки на Староместской площади, аромат трдельника и огни Карлова моста."
  },
  {
    id: "p5",
    title: "Карелия",
    country: "Россия",
    format: "Уютный домик",
    budget: "Средний",
    emoji: "🏡",
    gradient: "linear-gradient(135deg, #1e4237, #273e47)",
    image: "images/places/russian.jpg",
    description: "Сказка из заснеженных елей, мраморный каньон Рускеала с вечерней подсветкой и настоящая баня."
  },
  {
    id: "p6",
    title: "Вена",
    country: "Австрия",
    format: "Праздничный город",
    budget: "Высокий",
    emoji: "🎻",
    gradient: "linear-gradient(135deg, #6e4e1f, #2e1f09)",
    image: "images/places/vena.jpg",
    description: "Классическая музыка, сияющие гирлянды в центре города, пунш у Ратуши и знаменитые кофейни."
  }
];

const DEFAULT_STORIES = [
  {
    id: "s1",
    author: "Альберт",
    category: "Традиция",
    title: "Письмо себе в следующий декабрь",
    text: "Каждый год 31 декабря мы с семьёй пишем короткие письма себе на год вперёд и прячем их в коробку с ёлочными игрушками. Когда в следующем декабре наряжаем ёлку, читаем их за чаем — это всегда море смеха и тёплых эмоций.",
    likes: 24,
    createdAt: Date.now() - 1000 * 60 * 60 * 48
  },
  {
    id: "s2",
    author: "Дмитрий",
    category: "Совет",
    title: "Как не устать 31 декабря",
    text: "Главное правило, к которому мы пришли: готовить сложные закуски и варить овощи 30-го вечером, а 31-го оставить только заправку салатов, горячее и прогулку на свежем воздухе. Тогда к полуночи действительно есть силы праздновать!",
    likes: 31,
    createdAt: Date.now() - 1000 * 60 * 60 * 36
  },
  {
    id: "s3",
    author: "Марина",
    category: "История",
    title: "Новый год без электричества",
    text: "Однажды за два часа до курантов во всём квартале отключили свет. Сначала расстроились, а потом зажгли все свечи в доме, включили музыку с телефона и пели под гитару. Это оказался самый душевный Новый год в моей жизни.",
    likes: 42,
    createdAt: Date.now() - 1000 * 60 * 60 * 24
  },
  {
    id: "s4",
    author: "Тимур",
    category: "Совет",
    title: "Тёплый свет решает половину атмосферы",
    text: "Если хотите настоящего уюта, выбирайте гирлянды с тёплым жёлтым светом (2700K), а не холодным белым. И вешайте их не только на ёлку, но и вдоль окна или книжной полки.",
    likes: 19,
    createdAt: Date.now() - 1000 * 60 * 60 * 14
  },
  {
    id: "s5",
    author: "Елена",
    category: "Традиция",
    title: "Коробка «Тайного Деда Мороза» для друзей",
    text: "Вместо дорогих подарков мы заранее ставим лимит по сумме и просим каждого положить что-то съедобное, что-то тёплое и маленькую записку с пожеланием. Получается очень душевно и без лишнего стресса.",
    likes: 15,
    createdAt: Date.now() - 1000 * 60 * 60 * 8
  },
  {
    id: "s6",
    author: "Никита",
    category: "История",
    title: "Случайная поездка в горы 1 января",
    text: "В прошлом году мы проснулись 1 января в 9 утра, поняли, что в городе тишина, собрали термос с чаем и уехали в ближайший лес кататься на санках. Лучшее начало года — без суеты и пробок.",
    likes: 27,
    createdAt: Date.now() - 1000 * 60 * 60 * 3
  }
];

/* =========================================================
   СОСТОЯНИЕ И ХРАНИЛИЩЕ (ОБЩЕЕ ДЛЯ ВСЕХ ВКЛАДОК)
   ========================================================= */

const STORAGE_KEYS = {
  favorites: "winter_tale_favorites_v1",
  stories: "winter_tale_stories_v1",
  likedStories: "winter_tale_liked_v1",
  snow: "winter_tale_snow_v1"
};

const state = {
  movieFilter: "all",
  recipeFilter: "all",
  placeFilter: "all",
  storyFilter: "all",
  storySort: "newest",
  snowEnabled: loadStorage(STORAGE_KEYS.snow, true),
  favorites: loadStorage(STORAGE_KEYS.favorites, []),
  stories: loadStorage(STORAGE_KEYS.stories, DEFAULT_STORIES),
  likedStories: loadStorage(STORAGE_KEYS.likedStories, [])
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Игнорируем ошибку квоты браузера
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderCoverMedia(item) {
  if (!item.image) {
    return `<div class="card-cover-emoji">${item.emoji}</div>`;
  }

  return `
    <img
      src="${item.image}"
      alt="${escapeHtml(item.title)}"
      class="card-cover-img"
      loading="lazy"
      onerror="this.remove()"
    />
    <div class="card-cover-emoji">${item.emoji}</div>
  `;
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

/* =========================================================
   ОБРАТНЫЙ ОТСЧЁТ (ТОЛЬКО НА ГЛАВНОЙ)
   ========================================================= */

function updateCountdown() {
  const titleEl = document.getElementById("countdownTitle");
  if (!titleEl) return;

  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  titleEl.textContent = `До ${nextYear} года осталось:`;
  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

/* =========================================================
   СНЕГОПАД (НА ВСЕХ СТРАНИЦАХ)
   ========================================================= */

function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let flakes = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(110, Math.floor(window.innerWidth / 14));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.6 + 1,
      speedY: Math.random() * 1.1 + 0.4,
      drift: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.6 + 0.25
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (state.snowEnabled) {
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.y * 0.01) * 0.25;

        if (f.y > canvas.height + 5) {
          f.y = -5;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 5) f.x = -5;
        if (f.x < -5) f.x = canvas.width + 5;
      }
    }

    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

function updateSnowButtonUI() {
  const snowBtn = document.getElementById("toggleSnowBtn");
  if (snowBtn) {
    snowBtn.classList.toggle("active", state.snowEnabled);
  }
}

/* =========================================================
   ИЗБРАННОЕ (ОБЩЕЕ ДЛЯ ВСЕХ СТРАНИЦ)
   ========================================================= */

function isFavorite(id) {
  return state.favorites.some((item) => item.id === id);
}

function toggleFavorite(item) {
  const exists = isFavorite(item.id);
  if (exists) {
    state.favorites = state.favorites.filter((f) => f.id !== item.id);
    showToast(`Удалено из избранного: ${item.title}`);
  } else {
    state.favorites.unshift(item);
    showToast(`Добавлено в избранное: ${item.title}`);
  }
  saveStorage(STORAGE_KEYS.favorites, state.favorites);
  refreshCurrentPageUI();
}

function updateFavoritesUI() {
  const countEl = document.getElementById("favoritesCount");
  const list = document.getElementById("favoritesList");
  if (!countEl || !list) return;

  countEl.textContent = state.favorites.length;

  if (!state.favorites.length) {
    list.innerHTML = `<p class="empty-state">Пока пусто. Нажимайте на звёздочку в карточках фильмов, рецептов и мест, чтобы сохранить их на праздники.</p>`;
    return;
  }

  list.innerHTML = state.favorites
    .map(
      (item) => `
      <div class="fav-item">
        <div>
          <small>${escapeHtml(item.type)}</small>
          <strong>${escapeHtml(item.title)}</strong>
        </div>
        <button class="close-mini" data-remove-fav="${item.id}" title="Удалить">✕</button>
      </div>
    `
    )
    .join("");
}

/* =========================================================
   СТРАНИЦА ФИЛЬМОВ
   ========================================================= */

function renderMovies(highlightedId = null) {
  const grid = document.getElementById("moviesGrid");
  if (!grid) return;

  const list =
    state.movieFilter === "all"
      ? MOVIES
      : MOVIES.filter((m) => m.mood === state.movieFilter);

  grid.innerHTML = list
    .map((m) => {
      const saved = isFavorite(m.id);
      const stars = "★".repeat(m.coziness) + "☆".repeat(5 - m.coziness);
      return `
        <article class="card ${highlightedId === m.id ? "highlight" : ""}" data-movie-id="${m.id}">
          <div class="card-cover" style="background: ${m.gradient}">
            <span class="card-badge">${m.mood}</span>
            <button
              class="fav-toggle ${saved ? "saved" : ""}"
              data-fav-id="${m.id}"
              data-fav-type="Фильм"
              data-fav-title="${escapeHtml(m.title)}"
              title="В избранное"
            >${saved ? "★" : "☆"}</button>
            ${renderCoverMedia(m)}
          </div>
          <div class="card-body">
            <h3>${m.title}</h3>
            <div class="card-meta">
              <span>${m.year}</span>
              <span>${m.duration}</span>
            </div>
            <p class="card-desc">${m.description}</p>
            <div class="card-footer">
              <span>Уют:</span>
              <span class="cozy-meter">${stars}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

let isSpinning = false;
function spinMovieRoulette() {
  if (isSpinning) return;
  isSpinning = true;

  state.movieFilter = "all";
  document.querySelectorAll("#movieFilters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });

  const banner = document.getElementById("rouletteResult");
  const titleEl = document.getElementById("rouletteTitle");
  const metaEl = document.getElementById("rouletteMeta");
  banner.classList.remove("hidden");

  let ticks = 0;
  const interval = setInterval(() => {
    const randomMovie = MOVIES[Math.floor(Math.random() * MOVIES.length)];
    titleEl.textContent = `${randomMovie.emoji} ${randomMovie.title}`;
    metaEl.textContent = `(${randomMovie.year}, ${randomMovie.mood})`;
    ticks++;

    if (ticks >= 14) {
      clearInterval(interval);
      isSpinning = false;
      renderMovies(randomMovie.id);
      const card = document.querySelector(`[data-movie-id="${randomMovie.id}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 90);
}

/* =========================================================
   СТРАНИЦА РЕЦЕПТОВ
   ========================================================= */

function renderRecipes() {
  const grid = document.getElementById("recipesGrid");
  if (!grid) return;

  const list =
    state.recipeFilter === "all"
      ? RECIPES
      : RECIPES.filter((r) => r.category === state.recipeFilter);

  grid.innerHTML = list
    .map((r) => {
      const saved = isFavorite(r.id);
      return `
        <article class="card">
          <div class="card-cover" style="background: ${r.gradient}">
            <span class="card-badge">${r.category}</span>
            <button
              class="fav-toggle ${saved ? "saved" : ""}"
              data-fav-id="${r.id}"
              data-fav-type="Рецепт"
              data-fav-title="${escapeHtml(r.title)}"
              title="В избранное"
            >${saved ? "★" : "☆"}</button>
            ${renderCoverMedia(r)}
          </div>
          <div class="card-body">
            <h3>${r.title}</h3>
            <div class="card-meta">
              <span>${r.time}</span>
              <span>${r.difficulty}</span>
            </div>
            <p class="card-desc">${r.description}</p>
            <button class="card-action-btn" data-open-recipe="${r.id}">
              Открыть рецепт
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function openRecipeModal(recipeId) {
  const modal = document.getElementById("recipeModal");
  const body = document.getElementById("recipeModalBody");
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!modal || !body || !recipe) return;

  body.innerHTML = `
    <span class="section-kicker">${recipe.emoji} ${recipe.category} · ⏱️ ${recipe.time}</span>
    <h2>${recipe.title}</h2>
    <p style="color: var(--text-muted); margin-top: 8px;">${recipe.description}</p>

    <div class="modal-section">
      <h4>Ингредиенты (отмечайте купленное)</h4>
      <ul class="ingredient-list">
        ${recipe.ingredients
          .map(
            (ing) => `
          <li class="ingredient-item">
            <label>
              <input type="checkbox" />
              <span>${ing}</span>
            </label>
          </li>
        `
          )
          .join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h4>Пошаговое приготовление</h4>
      <ol class="steps-list">
        ${recipe.steps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </div>

    <div class="tip-box">
      <strong>✨ Праздничный совет:</strong> ${recipe.tip}
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  const modal = document.getElementById("recipeModal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

/* =========================================================
   СТРАНИЦА МЕСТ ОТДЫХА
   ========================================================= */

function renderPlaces() {
  const grid = document.getElementById("placesGrid");
  if (!grid) return;

  const list =
    state.placeFilter === "all"
      ? PLACES
      : PLACES.filter((p) => p.format === state.placeFilter);

  grid.innerHTML = list
    .map((p) => {
      const saved = isFavorite(p.id);
      return `
        <article class="card">
          <div class="card-cover" style="background: ${p.gradient}">
            <span class="card-badge">${p.format}</span>
            <button
              class="fav-toggle ${saved ? "saved" : ""}"
              data-fav-id="${p.id}"
              data-fav-type="Место отдыха"
              data-fav-title="${escapeHtml(p.title)}"
              title="В избранное"
            >${saved ? "★" : "☆"}</button>
            ${renderCoverMedia(p)}
          </div>
          <div class="card-body">
            <h3>${p.title}</h3>
            <div class="card-meta">
              <span>${p.country}</span>
              <span>Бюджет: ${p.budget}</span>
            </div>
            <p class="card-desc">${p.description}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

/* =========================================================
   СТРАНИЦА ИСТОРИЙ
   ========================================================= */

function formatDate(timestamp) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long"
  }).format(new Date(timestamp));
}

function renderStories() {
  const container = document.getElementById("storiesList");
  if (!container) return;

  let filtered =
    state.storyFilter === "all"
      ? [...state.stories]
      : state.stories.filter((s) => s.category === state.storyFilter);

  if (state.storySort === "popular") {
    filtered.sort((a, b) => b.likes - a.likes);
  } else {
    filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  if (!filtered.length) {
    container.innerHTML = `<p class="empty-state">В этой рубрике пока нет записей. Станьте первым!</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((s) => {
      const liked = state.likedStories.includes(s.id);
      return `
        <article class="story-card">
          <div class="story-top">
            <span class="story-author">${escapeHtml(s.author)}</span>
            <span class="story-tag">${escapeHtml(s.category)}</span>
          </div>
          <h4>${escapeHtml(s.title)}</h4>
          <p>${escapeHtml(s.text)}</p>
          <div class="story-footer">
            <span>${formatDate(s.createdAt)}</span>
            <button class="like-btn ${liked ? "liked" : ""}" data-like-story="${s.id}">
              ${liked ? "❤️" : "🤍"} <span>${s.likes}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function handleStorySubmit(event) {
  event.preventDefault();

  const newStory = {
    id: `s_${Date.now()}`,
    author: document.getElementById("storyAuthor").value.trim(),
    category: document.getElementById("storyCategory").value,
    title: document.getElementById("storyTitle").value.trim(),
    text: document.getElementById("storyText").value.trim(),
    likes: 1,
    createdAt: Date.now()
  };

  if (!newStory.author || !newStory.title || !newStory.text) return;

  state.stories.unshift(newStory);
  state.likedStories.push(newStory.id);
  saveStorage(STORAGE_KEYS.stories, state.stories);
  saveStorage(STORAGE_KEYS.likedStories, state.likedStories);

  event.target.reset();
  renderStories();
  showToast("Ваша история опубликована! ✨");
}

function toggleStoryLike(storyId) {
  const story = state.stories.find((s) => s.id === storyId);
  if (!story) return;

  const alreadyLiked = state.likedStories.includes(storyId);
  if (alreadyLiked) {
    story.likes = Math.max(0, story.likes - 1);
    state.likedStories = state.likedStories.filter((id) => id !== storyId);
  } else {
    story.likes += 1;
    state.likedStories.push(storyId);
  }

  saveStorage(STORAGE_KEYS.stories, state.stories);
  saveStorage(STORAGE_KEYS.likedStories, state.likedStories);
  renderStories();
}

/* =========================================================
   ОБЩАЯ ИНИЦИАЛИЗАЦИЯ И СИНХРОНИЗАЦИЯ МЕЖДУ ВКЛАДКАМИ
   ========================================================= */

function setupFilters(containerId, stateKey, renderFn) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    state[stateKey] = btn.dataset.filter;
    container.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderFn();
  });
}

function refreshCurrentPageUI() {
  updateFavoritesUI();
  updateSnowButtonUI();
  renderMovies();
  renderRecipes();
  renderPlaces();
  renderStories();
}

document.addEventListener("DOMContentLoaded", () => {
  // Таймер (запустится только на index.html)
  if (document.getElementById("countdownTitle")) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // Снег и общий рендер текущей страницы
  initSnow();
  refreshCurrentPageUI();

  // Фильтры (подключатся только для тех разделов, которые есть на текущей странице)
  setupFilters("movieFilters", "movieFilter", renderMovies);
  setupFilters("recipeFilters", "recipeFilter", renderRecipes);
  setupFilters("placeFilters", "placeFilter", renderPlaces);
  setupFilters("storyFilters", "storyFilter", renderStories);

  // Рулетка фильмов (movies.html)
  const rouletteBtn = document.getElementById("rouletteBtn");
  if (rouletteBtn) {
    rouletteBtn.addEventListener("click", spinMovieRoulette);
  }
  const closeRouletteBtn = document.getElementById("closeRouletteBtn");
  if (closeRouletteBtn) {
    closeRouletteBtn.addEventListener("click", () => {
      document.getElementById("rouletteResult").classList.add("hidden");
      renderMovies();
    });
  }

  // Сортировка и форма историй (stories.html)
  const storySort = document.getElementById("storySort");
  if (storySort) {
    storySort.addEventListener("change", (e) => {
      state.storySort = e.target.value;
      renderStories();
    });
  }
  const storyForm = document.getElementById("storyForm");
  if (storyForm) {
    storyForm.addEventListener("submit", handleStorySubmit);
  }

  // Переключатель снега
  const snowBtn = document.getElementById("toggleSnowBtn");
  if (snowBtn) {
    snowBtn.addEventListener("click", () => {
      state.snowEnabled = !state.snowEnabled;
      saveStorage(STORAGE_KEYS.snow, state.snowEnabled);
      updateSnowButtonUI();
      showToast(state.snowEnabled ? "Снегопад включён ❄️" : "Снегопад остановлен");
    });
  }

  // Мобильное меню
  const nav = document.getElementById("mainNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  if (nav && mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  // Панель избранного
  const drawer = document.getElementById("favoritesDrawer");
  const openFavBtn = document.getElementById("openFavoritesBtn");
  const closeFavBtn = document.getElementById("closeFavoritesBtn");
  if (drawer && openFavBtn && closeFavBtn) {
    openFavBtn.addEventListener("click", () => drawer.classList.remove("hidden"));
    closeFavBtn.addEventListener("click", () => drawer.classList.add("hidden"));
  }

  // Модалка рецепта (recipes.html)
  const closeRecipeBtn = document.getElementById("closeRecipeModal");
  if (closeRecipeBtn) {
    closeRecipeBtn.addEventListener("click", closeRecipeModal);
  }

  // Делегирование кликов
  document.addEventListener("click", (e) => {
    if (e.target.dataset.close === "modal") closeRecipeModal();
    if (e.target.dataset.close === "drawer" && drawer) drawer.classList.add("hidden");

    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      toggleFavorite({
        id: favBtn.dataset.favId,
        type: favBtn.dataset.favType,
        title: favBtn.dataset.favTitle
      });
      return;
    }

    const removeFavBtn = e.target.closest("[data-remove-fav]");
    if (removeFavBtn) {
      const target = state.favorites.find((f) => f.id === removeFavBtn.dataset.removeFav);
      if (target) toggleFavorite(target);
      return;
    }

    const recipeBtn = e.target.closest("[data-open-recipe]");
    if (recipeBtn) {
      openRecipeModal(recipeBtn.dataset.openRecipe);
      return;
    }

    const likeBtn = e.target.closest("[data-like-story]");
    if (likeBtn) {
      toggleStoryLike(likeBtn.dataset.likeStory);
    }
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeRecipeModal();
      if (drawer) drawer.classList.add("hidden");
    }
  });

  // Живая синхронизация между вкладками (например, добавили фильм в избранное — обновилось и на главной)
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.favorites) {
      state.favorites = loadStorage(STORAGE_KEYS.favorites, []);
    } else if (e.key === STORAGE_KEYS.stories) {
      state.stories = loadStorage(STORAGE_KEYS.stories, DEFAULT_STORIES);
    } else if (e.key === STORAGE_KEYS.likedStories) {
      state.likedStories = loadStorage(STORAGE_KEYS.likedStories, []);
    } else if (e.key === STORAGE_KEYS.snow) {
      state.snowEnabled = loadStorage(STORAGE_KEYS.snow, true);
    }
    refreshCurrentPageUI();
  });
});
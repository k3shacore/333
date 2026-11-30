/* Редлайн: скрипт сайта.
   Источник всех фотографий: https://image.msar.me/unsplash/random?query=car */
(() => {
  'use strict';

  /* ---------- Данные ---------- */
  const BASE = 'https://image.msar.me/unsplash/random?query=car';

  // Кадры мозаики
  const MOSAIC = [
    { t: 'Асфальт и свет', c: 'Спорткары' },
    { t: 'Тихий хром', c: 'Классика' },
    { t: 'Перед рассветом', c: 'Электро' },
    { t: 'Сквозь пыль', c: 'Внедорожники' },
    { t: 'Гараж на двоих', c: 'Классика' },
    { t: 'Красный сектор', c: 'Спорткары' }
  ];

  // Кадры архива: k это слова для поиска
  const ARCHIVE = [
    { t: 'Разгон без свидетелей', c: 'Спорткары', k: 'трасса скорость' },
    { t: 'Низкая посадка', c: 'Спорткары', k: 'купе асфальт' },
    { t: 'Круг за кругом', c: 'Спорткары', k: 'гонка трек' },
    { t: 'Там, где нет дороги', c: 'Внедорожники', k: 'грязь горы' },
    { t: 'Высокий клиренс', c: 'Внедорожники', k: 'путешествие' },
    { t: 'Лагерь у костра', c: 'Внедорожники', k: 'природа вечер' },
    { t: 'Хром и лак', c: 'Классика', k: 'ретро блеск' },
    { t: 'Гаражная находка', c: 'Классика', k: 'винтаж' },
    { t: 'Эпоха длинных капотов', c: 'Классика', k: 'старый' },
    { t: 'Тишина на старте', c: 'Электро', k: 'зарядка' },
    { t: 'Свет вместо выхлопа', c: 'Электро', k: 'город ночь' },
    { t: 'Заряжен на сто процентов', c: 'Электро', k: 'будущее' }
  ];

  // Карточки коллекции: значения типичны для класса, а не для модели
  const COLLECTION = [
    { t: 'Гиперкар', c: 'Предел возможного', d: 'Лёгкий карбон, активная аэродинамика и мощность, которой хватило бы небольшой электростанции.', s: ['от 1000 л. с.', 'около 2,5 с', 'полный'] },
    { t: 'Купе', c: 'Форма важнее вместимости', d: 'Две двери, низкая крыша и посадка, при которой дорога чувствуется спиной.', s: ['300–600 л. с.', '3,5–4,5 с', 'задний'] },
    { t: 'Внедорожник', c: 'Дорога кончилась, поездка нет', d: 'Высокий клиренс, блокировки и запас хода, чтобы вернуться оттуда, куда не ведёт навигатор.', s: ['200–500 л. с.', '5–7 с', 'полный'] },
    { t: 'Ретро', c: 'Характер без электроники', d: 'Длинный капот, тонкие стойки и ручная коробка. Всё, что происходит в машине, вы слышите и чувствуете.', s: ['100–300 л. с.', '7–10 с', 'задний'] },
    { t: 'Электрокар', c: 'Мгновенный момент', d: 'Тяга с нулевых оборотов, тишина в салоне и разгон, от которого пассажиры замолкают.', s: ['300–1000 л. с.', '2,5–5 с', 'задний или полный'] }
  ];
  COLLECTION.forEach(it => { it.cat = it.t; });

  const TOTAL = MOSAIC.length + ARCHIVE.length + COLLECTION.length;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  };

  /* ---------- Загрузка изображений ---------- */
  // Каждый запрос получает уникальный параметр, чтобы сервис отдал новую фотографию
  let seed = Date.now() % 100000;
  const nextSrc = () => `${BASE}&sig=${seed++}`;

  /* Загружает фото в <img>. Родитель img показывает загрузку (.is-loading)
     или ошибку (.failed). При сбое делаем до двух повторов с другой фотографией. */
  function loadInto(img, tries = 0) {
    const wrap = img.parentElement;
    const src = nextSrc();
    wrap.classList.add('is-loading');
    wrap.classList.remove('failed');
    img.onload = () => wrap.classList.remove('is-loading');
    img.onerror = () => {
      if (tries < 2) { loadInto(img, tries + 1); return; }
      wrap.classList.remove('is-loading');
      wrap.classList.add('failed');
    };
    img.dataset.src = src;
    img.src = src;
  }

  /* ---------- Тема ---------- */
  const root = document.documentElement;
  const themeBtn = $('#themeBtn');

  /* Применяет тему и запоминает выбор */
  function setTheme(t) {
    root.dataset.theme = t;
    themeBtn.querySelector('span').textContent = t === 'dark' ? 'Светлая' : 'Тёмная';
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
    try { localStorage.setItem('redline-theme', t); } catch (e) { /* хранилище недоступно */ }
  }
  let saved = null;
  try { saved = localStorage.getItem('redline-theme'); } catch (e) { /* ничего */ }
  setTheme(saved === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ---------- Шапка и мобильное меню ---------- */
  const bar = $('#bar'), nav = $('#nav'), burger = $('#burger');
  const onScroll = () => bar.classList.toggle('solid', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Открывает или закрывает мобильное меню */
  function toggleMenu(open) {
    nav.classList.toggle('open', open);
    bar.classList.toggle('menu-open', open);
    document.body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }
  burger.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 820) toggleMenu(false); });

  /* ---------- Главный экран ---------- */
  const hero = $('.hero'), heroImg = $('.hero-img'), heroSide = $('.hero-side');
  loadInto(heroImg);
  loadInto($('img', heroSide));
  if (window.matchMedia('(pointer: fine)').matches) {
    // Лёгкий параллакс: фон и малая фотография смещаются навстречу курсору
    hero.addEventListener('pointermove', e => {
      const x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
      heroImg.style.transform = `scale(1.06) translate(${x * 14}px, ${y * 14}px)`;
      heroSide.style.transform = `translate(${x * -26}px, ${y * -26}px)`;
    });
  }

  /* ---------- Счётчик просмотренных кадров ---------- */
  const viewed = new Set();
  $('#viewedT').textContent = TOTAL;

  /* Запоминает просмотренный кадр и двигает «стрелку тахометра» */
  function markViewed(id) {
    viewed.add(id);
    $('#viewedN').textContent = viewed.size;
    $('#tachFg').style.strokeDashoffset = String(100 - Math.round(viewed.size / TOTAL * 100));
  }

  /* ---------- Просмотр на весь экран ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg');
  let list = [], cur = 0, lastFocus = null;

  /* Открывает просмотр: items это массив кадров, i это номер текущего */
  function openLB(items, i) {
    list = items;
    lastFocus = document.activeElement;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    show(i);
    $('#lbClose').focus();
  }

  function closeLB() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    if (!nav.classList.contains('open')) document.body.classList.remove('lock');
    if (lastFocus) lastFocus.focus();
  }

  /* Показывает кадр с индексом i (по кругу) */
  function show(i) {
    cur = (i + list.length) % list.length;
    const it = list[cur];
    const src = it.img.dataset.src;
    lb.classList.remove('broken');
    lbImg.classList.remove('in');
    lbImg.onload = () => lbImg.classList.add('in');
    lbImg.onerror = () => { lb.classList.add('broken'); lbImg.classList.add('in'); };
    lbImg.alt = it.t;
    lbImg.src = src;
    // Фото уже в кеше: событие load может не сработать повторно
    if (lbImg.complete && lbImg.naturalWidth) lbImg.classList.add('in');
    $('#lbCap').textContent = `${it.t}, ${it.cat || it.c}`;
    $('#lbPos').textContent = `${cur + 1} из ${list.length}`;
    markViewed(it.id);
  }

  $('#lbClose').addEventListener('click', closeLB);
  $('#lbPrev').addEventListener('click', () => show(cur - 1));
  $('#lbNext').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLB(); });

  const fsBtn = $('#lbFs');
  if (!document.fullscreenEnabled) fsBtn.hidden = true;
  fsBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else lb.requestFullscreen().catch(() => { /* браузер отказал */ });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) toggleMenu(false);
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  // Свайп на телефоне
  let touchX = null;
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(dx < 0 ? cur + 1 : cur - 1);
    touchX = null;
  });

  /* ---------- Плитки (мозаика и архив) ---------- */
  /* Создаёт плитку-кнопку; клик открывает просмотр или повторяет загрузку */
  function makeTile(item, getList) {
    const b = el('button', 'tile', `<img alt="${item.t}" loading="lazy"><span class="cap"><b>${item.t}</b><i>${item.c}</i></span>`);
    b.type = 'button';
    item.img = $('img', b);
    loadInto(item.img);
    b.addEventListener('click', () => {
      if (b.classList.contains('failed')) { loadInto(item.img); return; }
      const l = getList();
      openLB(l, l.indexOf(item));
    });
    return b;
  }

  // Мозаика
  const mosaic = $('#mosaic');
  MOSAIC.forEach((it, i) => {
    it.id = 'm' + i;
    const tile = makeTile(it, () => MOSAIC);
    tile.classList.add('reveal');
    tile.style.setProperty('--d', (i * 0.08) + 's');
    mosaic.appendChild(tile);
  });

  /* ---------- Коллекция ---------- */
  const track = $('#track');
  COLLECTION.forEach((it, i) => {
    it.id = 'c' + i;
    const card = el('article', 'card reveal');
    card.style.setProperty('--d', (i * 0.08) + 's');
    card.innerHTML =
      `<div class="inner">
         <button type="button" class="face front" aria-label="Перевернуть карточку: ${it.t}">
           <img alt="${it.t}" loading="lazy">
           <span class="cap"><b>${it.t}</b><i>${it.c}</i></span>
         </button>
         <div class="face back">
           <h3>${it.t}</h3>
           <p>${it.d}</p>
           <dl>
             <div><dt>Мощность</dt><dd>${it.s[0]}</dd></div>
             <div><dt>До 100 км/ч</dt><dd>${it.s[1]}</dd></div>
             <div><dt>Привод</dt><dd>${it.s[2]}</dd></div>
           </dl>
           <div class="back-btns">
             <button type="button" class="btn open-photo">Открыть фото</button>
             <button type="button" class="btn flip-back">Назад</button>
           </div>
         </div>
       </div>`;
    it.img = $('img', card);
    loadInto(it.img);
    const front = $('.front', card);
    front.addEventListener('click', () => {
      if (front.classList.contains('failed')) { loadInto(it.img); return; }
      card.classList.add('flipped');
    });
    $('.flip-back', card).addEventListener('click', () => card.classList.remove('flipped'));
    $('.open-photo', card).addEventListener('click', () => openLB(COLLECTION, i));
    track.appendChild(card);
  });

  const step = () => Math.max(260, track.clientWidth * 0.6);
  $('#trackPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#trackNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  /* ---------- Архив: поиск и фильтры ---------- */
  const grid = $('#grid'), q = $('#q'), chipsBox = $('#chips'), found = $('#found'), empty = $('#empty');
  const cats = ['Все', ...new Set(ARCHIVE.map(a => a.c))];
  let activeCat = 'Все', visible = [];

  ARCHIVE.forEach((it, i) => {
    it.id = 'a' + i;
    it.tile = makeTile(it, () => visible);
  });

  cats.forEach(c => {
    const b = el('button', 'chip', c);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(c === activeCat));
    b.addEventListener('click', () => {
      activeCat = c;
      chipsBox.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderArchive();
    });
    chipsBox.appendChild(b);
  });

  /* Применяет поиск и категорию к архиву */
  function renderArchive() {
    const text = q.value.trim().toLowerCase();
    visible = ARCHIVE.filter(it =>
      (activeCat === 'Все' || it.c === activeCat) &&
      (!text || `${it.t} ${it.c} ${it.k}`.toLowerCase().includes(text)));
    grid.replaceChildren(...visible.map(it => it.tile));
    empty.hidden = visible.length > 0;
    found.textContent = `Найдено кадров: ${visible.length}`;
  }
  q.addEventListener('input', renderArchive);
  $('#reset').addEventListener('click', () => {
    q.value = '';
    activeCat = 'Все';
    chipsBox.querySelectorAll('.chip').forEach((x, i) => x.setAttribute('aria-pressed', String(i === 0)));
    renderArchive();
  });
  renderArchive();

  /* ---------- Появление при прокрутке ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(n => io.observe(n));
})();

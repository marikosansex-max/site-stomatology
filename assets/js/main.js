/* ============================================================
   «ПРАКТИЧЕСКАЯ СТОМАТОЛОГИЯ» — единый файл скриптов
   assets/js/main.js
   Собран из инлайн-<script> всех 8 страниц после Патчей 1–7.
   Каждый модуль включается только если на странице есть его
   разметка — один файл безопасно подключается ко всем страницам.
   ============================================================ */
(function () {
  'use strict';

  /* ===== 01 ШАПКА: бургер, выпадающие списки, активный пункт ===== */
  (function header() {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    if (!burger || !menu) return;

    const subs = [].slice.call(document.querySelectorAll('.has-sub'));
    const desktop = window.matchMedia('(min-width:901px)');

    function closeSubs(except) {
      subs.forEach(function (w) {
        if (w === except) return;
        w.classList.remove('open');
        const t = w.querySelector('.sub-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
    function closeMenu() {
      menu.classList.remove('open');
      document.body.classList.remove('menu-open'); // <-- фикс
      burger.setAttribute('aria-expanded', 'false');
      closeSubs();
    }

    burger.addEventListener('click', function () {
      const open = menu.classList.toggle('open');
      document.body.classList.toggle('menu-open', open); // <-- фикс
      burger.setAttribute('aria-expanded', String(open));
      if (!open) closeSubs();
    });

    subs.forEach(function (w) {
      const t = w.querySelector('.sub-toggle');
      if (!t) return;
      t.addEventListener('click', function (e) {
        e.stopPropagation();
        const open = !w.classList.contains('open');
        closeSubs(w);
        w.classList.toggle('open', open);
        t.setAttribute('aria-expanded', String(open));
      });
      w.addEventListener('mouseleave', function () {
        if (!desktop.matches) return;
        w.classList.remove('open');
        t.setAttribute('aria-expanded', 'false');
      });
    });

    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.has-sub')) closeSubs();
      if (!e.target.closest('.nav') && menu.classList.contains('open')) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    if (desktop.addEventListener) desktop.addEventListener('change', closeMenu);
    else if (desktop.addListener) desktop.addListener(closeMenu);

    const page = location.pathname.split('/').pop() || 'index.html';
    menu.querySelectorAll('a').forEach(function (a) {
      const href = a.getAttribute('href'); // <-- фикс
      if (href === page || (page === 'index.html' && href.startsWith('index.html#'))) {
        a.classList.add('active');
      }
    });
    const aboutPages = ['about.html', 'licenses.html', 'documents.html', 'team.html', 'akcii.html'];
    if (aboutPages.indexOf(page) !== -1 && subs[0]) subs[0].classList.add('current');
    if (page === 'services.html' && subs[1]) subs[1].classList.add('current');
  })();

  /* ===== 02 АНКЕТА (index.html) ===== */
  (function quiz() {
    const bar = document.getElementById('quizBar');
    const form = document.getElementById('quizForm');
    const steps = document.querySelectorAll('.quiz-step');
    if (!bar || !form || !steps.length) return;

    const widths = { 1: 16, 2: 32, 3: 48, 4: 64, 5: 88, done: 100 };
    let current = 1;
    const quizData = {};

    function showStep(n) {
      steps.forEach(function (s) { s.classList.remove('active'); });
      const target = document.querySelector('[data-step="' + n + '"]');
      if (!target) return;
      target.classList.add('active');
      bar.style.width = (widths[n] || 16) + '%';
      current = n;
    }

    document.querySelectorAll('.quiz-option[data-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizData['vopros' + current] = btn.textContent.trim();
        if (current < 5) showStep(current + 1);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      quizData.imya = document.getElementById('qName').value;
      quizData.telefon = document.getElementById('qPhone').value;
      quizData.podarok = 'konsultaciya_5000_0rub';
      console.log('[Прототип] Данные лида → CRM:', quizData);
      showStep('done');
    });
  })();

  /* ===== 03 ЭТАПЫ ЛЕЧЕНИЯ — аккордеон (index.html) ===== */
  (function timeline() {
    const items = document.querySelectorAll('.tl-item');
    if (!items.length) return;
    items.forEach(function (item) {
      const head = item.querySelector('.tl-head');
      const dot = item.querySelector('.tl-dot');
      function toggle() {
        const wasOpen = item.classList.contains('open');
        items.forEach(function (i) { i.classList.remove('open'); });
        if (!wasOpen) item.classList.add('open');
      }
      if (head) head.addEventListener('click', toggle);
      if (dot) dot.addEventListener('click', toggle);
    });
  })();

  /* ===== 04 FAQ — аккордеон (index.html, akcii.html) ===== */
  (function faq() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;
    items.forEach(function (item) {
      const q = item.querySelector('.faq-q');
      if (!q) return;
      q.addEventListener('click', function () { item.classList.toggle('open'); });
    });
  })();

  /* ===== 05 ПРАЙС — аккордеон категорий (services.html) ===== */
  (function priceAccordion() {
    const buttons = document.querySelectorAll('.acc-btn');
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.price-acc');
        if (!item) return;
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  })();

  /* ===== 06 ГРАФИК РАБОТЫ — статус «открыто/закрыто» (contacts.html) ===== */
  (function workingHours() {
    const badge = document.getElementById('openBadge');
    const badgeText = document.getElementById('openText');
    const table = document.getElementById('hoursTable');
    if (!badge || !badgeText || !table) return;

    const rows = table.querySelectorAll('tr');
    const schedule = [[9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [9, 19], [9, 19]];
    const dayIndex = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

    function moscowNow() {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Moscow', weekday: 'short',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      const get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      return { day: dayIndex[get('weekday')], minutes: (+get('hour')) * 60 + (+get('minute')) };
    }
    function pad(n) { return String(n).padStart(2, '0'); }

    function update() {
      const now = moscowNow();
      const range = schedule[now.day];
      const open = range[0], close = range[1];
      const isOpen = now.minutes >= open * 60 && now.minutes < close * 60;
      badge.classList.toggle('open', isOpen);
      badge.classList.toggle('closed', !isOpen);
      badgeText.textContent = isOpen
        ? 'Сейчас открыто · до ' + pad(close) + ':00'
        : 'Сейчас закрыто · откроется в ' + pad(open) + ':00';
      rows.forEach(function (tr, i) { tr.classList.toggle('today', i === now.day); });
    }

    update();
    setInterval(update, 60000);
  })();

  /* ===== 07 СКАНЫ ЛИЦЕНЗИИ — лайтбокс (licenses.html) ===== */
  (function licenseLightbox() {
    const lb = document.getElementById('lb');
    const lbImg = document.getElementById('lbImg');
    const lbCap = document.getElementById('lbCap');
    const lbCount = document.getElementById('lbCount');
    const lbFallback = document.getElementById('lbFallback');
    const scanNodes = document.querySelectorAll('.scan');
    if (!lb || !lbImg || !scanNodes.length) return;

    const scans = [].slice.call(scanNodes).map(function (f) {
      const img = f.querySelector('img');
      const cap = f.querySelector('.scan-cap h3');
      const fb = f.querySelector('.scan-fallback');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        cap: cap ? cap.textContent : '',
        fallback: fb ? fb.innerHTML : '',
        missing: f.classList.contains('missing')
      };
    });

    let idx = 0;

    function render() {
      const s = scans[idx];
      lb.classList.toggle('missing', s.missing);
      lbImg.src = s.src;
      lbImg.alt = s.alt;
      if (lbFallback) lbFallback.innerHTML = s.fallback;
      if (lbCap) lbCap.textContent = s.cap;
      if (lbCount) lbCount.textContent = (idx + 1) + ' / ' + scans.length;
    }
    function open(i) {
      idx = i; render();
      lb.classList.add('open');
      document.body.classList.add('lb-lock');
    }
    function close() {
      lb.classList.remove('open');
      document.body.classList.remove('lb-lock');
    }
    function step(d) {
      idx = (idx + d + scans.length) % scans.length;
      render();
    }

    document.querySelectorAll('.scan-view').forEach(function (btn, i) {
      btn.addEventListener('click', function () { if (!scans[i].missing) open(i); });
    });

    lbImg.addEventListener('error', function () {
      scans[idx].missing = true;
      lb.classList.add('missing');
      if (lbFallback) lbFallback.innerHTML = scans[idx].fallback;
    });

    const btnClose = document.getElementById('lbClose');
    const btnPrev = document.getElementById('lbPrev');
    const btnNext = document.getElementById('lbNext');
    if (btnClose) btnClose.addEventListener('click', close);
    if (btnPrev) btnPrev.addEventListener('click', function () { step(-1); });
    if (btnNext) btnNext.addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  })();

})();
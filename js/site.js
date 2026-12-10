/* Общий скрипт сайта. Подключается в конце <body> каждой страницы.
   Делает три вещи:
   1) переключатель светлой/тёмной темы;
   2) кнопка «Оглавление» на телефоне;
   2а) кнопка «Обзор сайта» — окно с видео из папки Obzor;
   3) запоминает прокрутку оглавления и раскрытые главы между страницами. */
(function () {
  'use strict';

  /* ---------- 1. Тема ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', t === 'dark');
      themeBtn.querySelector('.theme-label').textContent = t === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    }
  }
  if (themeBtn) {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    themeBtn.addEventListener('click', function () {
      var now = document.documentElement.getAttribute('data-theme');
      applyTheme(now === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- 2. Меню на телефоне ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'Закрыть' : 'Оглавление';
    if (open) window.scrollTo(0, 0);
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
    });
  }

  /* ---------- 2а. Видеообзор сайта ----------
     Кнопка «Обзор сайта» открывает окно с видео. Файл ищется по адресу из
     атрибута data-video (Obzor/Video.mp4); если mp4 нет, пробуем Video.webm.
     Если видео пока не положено в папку — показываем понятное сообщение. */
  var guideBtn = document.getElementById('guide-toggle');
  if (guideBtn) {
    var guideDlg = null, guideVideo = null, guideBody = null;
    var buildGuide = function () {
      guideDlg = document.createElement('dialog');
      guideDlg.className = 'guide-dlg';
      guideDlg.setAttribute('aria-labelledby', 'guide-title');
      guideDlg.innerHTML =
        '<div class="guide-head"><h2 id="guide-title">Обзор сайта (около 30 секунд)</h2>' +
        '<button type="button" class="guide-close">Закрыть</button></div>' +
        '<div class="guide-body"></div>';
      document.body.appendChild(guideDlg);
      guideBody = guideDlg.querySelector('.guide-body');
      guideDlg.querySelector('.guide-close').addEventListener('click', function () { guideDlg.close(); });
      guideDlg.addEventListener('click', function (e) { if (e.target === guideDlg) guideDlg.close(); });
      guideDlg.addEventListener('close', function () { if (guideVideo) guideVideo.pause(); guideBtn.focus(); });
    };
    var showMissing = function () {
      guideBody.innerHTML = '<p class="guide-missing">Видеообзор пока не добавлен. ' +
        'Положите файл <b>Video.mp4</b> в папку <b>Obzor</b> рядом с index.html.</p>';
    };
    guideBtn.addEventListener('click', function () {
      if (!guideDlg) buildGuide();
      var mp4 = guideBtn.getAttribute('data-video');
      var webm = mp4.replace(/\.mp4$/, '.webm');
      guideBody.innerHTML = '';
      guideVideo = document.createElement('video');
      guideVideo.controls = true;
      guideVideo.setAttribute('playsinline', '');
      guideVideo.preload = 'metadata';
      var triedWebm = false;
      guideVideo.addEventListener('error', function () {
        if (!triedWebm) { triedWebm = true; guideVideo.src = webm; }
        else showMissing();
      });
      guideVideo.src = mp4;
      guideBody.appendChild(guideVideo);
      guideDlg.showModal();
    });
  }

  /* ---------- 3. Запоминаем состояние оглавления ---------- */
  var nav = document.getElementById('toc');
  if (!nav) return;
  var KEY_SCROLL = 'toc-scroll', KEY_OPEN = 'toc-open';
  function read(key, fallback) {
    try { var v = sessionStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  // 3а. Раскрытые главы: открываем те, что пользователь раскрывал раньше
  var chapters = nav.querySelectorAll('details[data-ch]');
  var opened = read(KEY_OPEN, []);
  chapters.forEach(function (d) {
    if (opened.indexOf(d.dataset.ch) !== -1) d.open = true;
    if (d.open && opened.indexOf(d.dataset.ch) === -1) opened.push(d.dataset.ch); // текущая глава
    d.addEventListener('toggle', function () {
      var i = opened.indexOf(d.dataset.ch);
      if (d.open && i === -1) opened.push(d.dataset.ch);
      if (!d.open && i !== -1) opened.splice(i, 1);
      write(KEY_OPEN, opened);
    });
  });
  write(KEY_OPEN, opened);

  // 3б. Положение прокрутки: возвращаем то, что было на прошлой странице
  var saved = read(KEY_SCROLL, null);
  if (saved !== null) nav.scrollTop = saved;

  // Если нужный пункт оказался за пределами видимой части — подводим его в поле зрения
  var active = nav.querySelector('a.active');
  if (active) {
    var a = active.getBoundingClientRect(), n = nav.getBoundingClientRect();
    if (a.top < n.top + 40 || a.bottom > n.bottom - 40) {
      nav.scrollTop += (a.top - n.top) - nav.clientHeight / 3;
    }
  }

  // Сохраняем прокрутку при каждом движении и при уходе со страницы
  function saveScroll() { write(KEY_SCROLL, nav.scrollTop); }
  nav.addEventListener('scroll', saveScroll, { passive: true });
  window.addEventListener('pagehide', saveScroll);
})();

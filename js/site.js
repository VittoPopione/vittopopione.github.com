/* Общий скрипт сайта. Подключается в конце <body> каждой страницы.
   Делает три вещи:
   1) переключатель светлой/тёмной темы;
   2) кнопка «Оглавление» на телефоне;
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

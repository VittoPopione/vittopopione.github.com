/* Подключается в <head>, чтобы тема выставилась ДО отрисовки страницы
   (иначе при открытии в тёмной теме на миг мелькнул бы белый фон). */
(function () {
  var theme = 'light';
  try {
    theme = localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', theme);
})();

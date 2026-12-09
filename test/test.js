// ============================================================
// Тест по учебнику «Современные информационные технологии»
// 15 вопросов, один общий сабмит, только "Верно/Неверно" фидбэк
// ============================================================

const QUESTIONS = [
  {
    q: "Что из перечисленного является минимальной единицей измерения количества информации в двоичной системе счисления?",
    options: ["Байт", "Бит", "Килобайт", "Дит"],
    correct: 1,
    topic: "1.5. Меры информации",
    link: "../glava1/1.5.html"
  },
  {
    q: "Сколько байт содержится в одном килобайте?",
    options: ["100 байт", "1000 байт", "1024 байта", "512 байт"],
    correct: 2,
    topic: "1.5. Меры информации",
    link: "../glava1/1.5.html"
  },
  {
    q: "Как называется совокупность взаимосвязанных элементов, образующих единое целое и предназначенных для обработки информации?",
    options: ["Информационная система", "Информационная модель", "Информационная культура", "Информационный ресурс"],
    correct: 0,
    topic: "1.7. Системы и информационные системы",
    link: "../glava1/1.7.html"
  },
  {
    q: "Какой набор микросхем служит интерфейсом между процессором, памятью и портами ввода-вывода компьютера?",
    options: ["Видеоадаптер", "Чипсет", "BIOS", "Контроллер"],
    correct: 1,
    topic: "2.2. Аппаратное обеспечение современного компьютера",
    link: "../glava2/2.2.html"
  },
  {
    q: "К какому виду памяти компьютера относится оперативная память (ОЗУ)?",
    options: ["Внешняя память", "Постоянная память", "Внутренняя память", "Кэш-память второго уровня"],
    correct: 2,
    topic: "2.2. Аппаратное обеспечение современного компьютера",
    link: "../glava2/2.2.html"
  },
  {
    q: "Что из перечисленного относится к системному программному обеспечению?",
    options: ["Текстовый редактор Word", "Операционная система", "Компьютерная игра", "Программа для верстки презентаций"],
    correct: 1,
    topic: "3.1. Программное обеспечение компьютера и его классификация",
    link: "../glava3/3.1.html"
  },
  {
    q: "Как называется программа для просмотра и управления файлами и папками в Windows?",
    options: ["Панель управления", "Проводник", "Диспетчер задач", "Буфер обмена"],
    correct: 1,
    topic: "3.4. Файловая система",
    link: "../glava3/3.4.html"
  },
  {
    q: "Какой протокол используется для однозначной адресации узлов в компьютерной сети?",
    options: ["HTTP", "IP", "FTP", "SMTP"],
    correct: 1,
    topic: "4.2. Глобальная компьютерная сеть Интернет",
    link: "../glava4/4.2.html"
  },
  {
    q: "Как называется программа для просмотра веб-страниц во Всемирной паутине?",
    options: ["Браузер", "Почтовый клиент", "Архиватор", "Антивирус"],
    correct: 0,
    topic: "4.4. Работа с браузерами",
    link: "../glava4/4.4.html"
  },
  {
    q: "Какая функция текстового редактора отвечает за проверку правописания в документе?",
    options: ["Форматирование абзацев", "Орфографический контроль", "Вставка колонтитулов", "Слияние документов"],
    correct: 1,
    topic: "5.3. Редактирование текстового документа",
    link: "../glava5/5.3.html"
  },
  {
    q: "Отступ в начале первой строки абзаца, характерный для печатного текста, часто называют:",
    options: ["Колонтитул", "Красная строка", "Сноска", "Маркер списка"],
    correct: 1,
    topic: "5.4. Форматирование текстового документа",
    link: "../glava5/5.4.html"
  },
  {
    q: "Как называется наименьший структурный элемент электронной таблицы, образованный пересечением строки и столбца?",
    options: ["Диапазон", "Ячейка", "Лист", "Функция"],
    correct: 1,
    topic: "6.1. Электронные таблицы",
    link: "../glava6/6.1.html"
  },
  {
    q: "Какой инструмент электронных таблиц используется для выполнения стандартных вычислений над данными (например, суммирования)?",
    options: ["Список", "Встроенная функция", "Колонтитул", "Стиль"],
    correct: 1,
    topic: "6.7. Использование встроенных функций",
    link: "../glava6/6.7.html"
  },
  {
    q: "Какая программа из офисного пакета предназначена для создания мультимедийных презентаций?",
    options: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Adobe Photoshop"],
    correct: 2,
    topic: "7.3. Создание мультимедийной презентации",
    link: "../glava7/7.3.html"
  },
  {
    q: "Изображение, состоящее из математически описанных линий и фигур (а не из отдельных пикселей), называется:",
    options: ["Растровое изображение", "Векторное изображение", "Матричное изображение", "Кодированное изображение"],
    correct: 1,
    topic: "8.1. Кодирование графической информации",
    link: "../glava8/8.1.html"
  }
];

// ============================================================
// НАСТРОЙКИ ЭФФЕКТОВ ПОСЛЕ ТЕСТА (меняйте здесь)
// ------------------------------------------------------------
// Для каждого диапазона баллов задаются: картинка, заголовок,
// текст и эффект. Чтобы поменять картинку, положите свой файл
// в папку images/test/ и впишите его имя в поле image.
// effect: 'confetti' (много конфетти), 'confetti-small' (мало)
//         или 'none' (без эффекта).
// Строки идут от большего порога к меньшему: берётся первая,
// у которой score >= min.
// ============================================================
const RESULT_SCREENS = [
  {
    min: 13,
    image: '../images/test/result-excellent.svg',
    alt: 'Золотой кубок',
    title: 'Отлично!',
    text: 'Материал усвоен очень хорошо. Так держать!',
    effect: 'confetti'
  },
  {
    min: 8,
    image: '../images/test/result-good.svg',
    alt: 'Поднятый вверх большой палец',
    title: 'Хороший результат',
    text: 'Большая часть материала усвоена. Повторите темы с ошибками.',
    effect: 'confetti-small'
  },
  {
    min: 0,
    image: '../images/test/result-retry.svg',
    alt: 'Открытая книга',
    title: 'Есть что повторить',
    text: 'Ничего страшного: загляните в темы из списка ниже и попробуйте ещё раз.',
    effect: 'none'
  }
];

// Цвета конфетти (в тон сайту) и количество частиц
const CONFETTI_COLORS = ['#f2b705', '#1652b0', '#3f9142', '#c0392b', '#ffffff', '#1a1a1a'];
const CONFETTI_COUNT = { 'confetti': 160, 'confetti-small': 60 };


// ------------------------------------------------------------
// Построение формы
// ------------------------------------------------------------
function buildForm() {
  const form = document.getElementById('test-form');
  QUESTIONS.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `q-card-${idx}`;

    const topic = document.createElement('div');
    topic.className = 'question-topic';
    topic.textContent = item.topic;
    card.appendChild(topic);

    const title = document.createElement('p');
    title.className = 'question-title';
    title.id = `q-title-${idx}`;
    title.textContent = `${idx + 1}. ${item.q}`;
    card.appendChild(title);

    const opts = document.createElement('div');
    opts.className = 'options';
    opts.setAttribute('role', 'radiogroup');
    opts.setAttribute('aria-labelledby', `q-title-${idx}`);
    item.options.forEach((opt, oi) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `q${idx}`;
      input.value = oi;
      // как только ответили — убираем жёлтую подсветку «ответьте на этот вопрос»
      input.addEventListener('change', () => card.classList.remove('needs-answer'));
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));
      opts.appendChild(label);
    });
    card.appendChild(opts);

    const feedback = document.createElement('div');
    feedback.className = 'q-feedback';
    feedback.id = `q-feedback-${idx}`;
    feedback.setAttribute('aria-live', 'polite');
    card.appendChild(feedback);

    form.appendChild(card);
  });
}

// ------------------------------------------------------------
// Шаг 1. Нажали «Завершить тест»: проверяем, все ли вопросы отвечены
// ------------------------------------------------------------
function getUnanswered() {
  const list = [];
  QUESTIONS.forEach((item, idx) => {
    if (!document.querySelector(`input[name="q${idx}"]:checked`)) list.push(idx);
  });
  return list;
}

function requestFinish() {
  const missing = getUnanswered();
  if (missing.length === 0) { gradeTest(); return; }

  // есть пропуски — показываем окно-предупреждение
  const numbers = missing.map(i => i + 1).join(', ');
  document.getElementById('warn-text').textContent =
    `Без ответа: ${missing.length === 1 ? 'вопрос' : 'вопросы'} ${numbers}. ` +
    'Если завершить тест сейчас, они будут засчитаны как неверные.';
  document.getElementById('warn-dialog').showModal();
}

function backToQuestions() {
  document.getElementById('warn-dialog').close();
  const missing = getUnanswered();
  missing.forEach(i => document.getElementById(`q-card-${i}`).classList.add('needs-answer'));
  if (missing.length) {
    const first = document.getElementById(`q-card-${missing[0]}`);
    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const input = first.querySelector('input');
    if (input) input.focus({ preventScroll: true });
  }
}

// ------------------------------------------------------------
// Шаг 2. Проверка ответов
// ------------------------------------------------------------
function gradeTest() {
  document.getElementById('warn-dialog').close();
  let score = 0;
  const wrongTopics = new Map();

  QUESTIONS.forEach((item, idx) => {
    const selected = document.querySelector(`input[name="q${idx}"]:checked`);
    const card = document.getElementById(`q-card-${idx}`);
    const feedback = document.getElementById(`q-feedback-${idx}`);
    card.classList.remove('needs-answer');
    feedback.classList.add('show');

    if (!selected) {
      card.classList.add('incorrect');
      feedback.classList.add('bad');
      feedback.textContent = 'Вы не ответили на этот вопрос';
      if (!wrongTopics.has(item.topic)) wrongTopics.set(item.topic, item.link);
      return;
    }

    if (parseInt(selected.value, 10) === item.correct) {
      score++;
      card.classList.add('correct');
      feedback.classList.add('ok');
      feedback.textContent = 'Верно';
    } else {
      card.classList.add('incorrect');
      feedback.classList.add('bad');
      feedback.textContent = 'Неверно';
      if (!wrongTopics.has(item.topic)) wrongTopics.set(item.topic, item.link);
    }
  });

  // после проверки менять ответы нельзя
  document.querySelectorAll('#test-form input').forEach(i => { i.disabled = true; });

  showScoreBlock(score, wrongTopics);
  document.getElementById('submit-btn').hidden = true;
  document.getElementById('retry-btn').hidden = false;
  showResultDialog(score);
}

function showScoreBlock(score, wrongTopics) {
  animateNumber(document.getElementById('score-value'), score);

  const reviewBlock = document.getElementById('review-block');
  reviewBlock.innerHTML = '';
  if (wrongTopics.size > 0) {
    const p = document.createElement('p');
    p.textContent = 'Рекомендуем повторить следующие темы:';
    reviewBlock.appendChild(p);
    const ul = document.createElement('ul');
    ul.className = 'review-list';
    wrongTopics.forEach((link, topic) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = link;
      a.textContent = topic;
      li.appendChild(a);
      ul.appendChild(li);
    });
    reviewBlock.appendChild(ul);
  } else {
    const p = document.createElement('p');
    p.textContent = 'Отлично! Ошибок нет — все темы усвоены.';
    reviewBlock.appendChild(p);
  }
  document.getElementById('test-result').classList.add('show');
}

// ------------------------------------------------------------
// Эффекты: число «набегает» от 0 до результата
// ------------------------------------------------------------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateNumber(el, target) {
  if (reduceMotion || target === 0) { el.textContent = target; return; }
  const start = performance.now(), duration = 800;
  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * t);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------
// Всплывающее окно с картинкой + конфетти (настройки — вверху файла)
// ------------------------------------------------------------
function showResultDialog(score) {
  const screen = RESULT_SCREENS.find(s => score >= s.min) || RESULT_SCREENS[RESULT_SCREENS.length - 1];
  const dlg = document.getElementById('result-dialog');
  const img = document.getElementById('result-img');
  img.src = screen.image;
  img.alt = screen.alt || '';
  document.getElementById('result-title').textContent = screen.title;
  document.getElementById('result-text').textContent = `${screen.text} Ваш результат: ${score} из ${QUESTIONS.length}.`;
  dlg.showModal();
  if (!reduceMotion && screen.effect !== 'none') launchConfetti(dlg, screen.effect);
}

function closeResultDialog() {
  document.getElementById('result-dialog').close();
  document.getElementById('test-result').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}

// Конфетти: рисуем на <canvas> внутри окна, без внешних библиотек
function launchConfetti(host, effect) {
  const canvas = document.createElement('canvas');
  canvas.className = 'confetti';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = canvas.width = window.innerWidth;
  const H = canvas.height = window.innerHeight;
  const count = CONFETTI_COUNT[effect] || 80;
  const pieces = [];
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: W / 2 + (Math.random() - 0.5) * 120,
      y: H * 0.45,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 14 - 4,
      size: 6 + Math.random() * 7,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4
    });
  }
  const start = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, W, H);
    pieces.forEach(p => {
      p.vy += 0.35;            // гравитация
      p.vx *= 0.99;            // сопротивление воздуха
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });
    if (now - start < 3200) requestAnimationFrame(frame);
    else canvas.remove();
  })(start);
}

// ------------------------------------------------------------
// Запуск
// ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  buildForm();
  document.getElementById('submit-btn').addEventListener('click', requestFinish);
  document.getElementById('retry-btn').addEventListener('click', () => window.location.reload());
  document.getElementById('warn-back').addEventListener('click', backToQuestions);
  document.getElementById('warn-finish').addEventListener('click', gradeTest);
  document.getElementById('result-review').addEventListener('click', closeResultDialog);
  document.getElementById('result-retry').addEventListener('click', () => window.location.reload());
});

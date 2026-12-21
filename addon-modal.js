(() => {
  const modal = document.createElement('div');
  modal.className = 'addon-modal';
  modal.id = 'addon-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = '<div class="addon-modal-backdrop" data-close></div><section class="addon-modal-panel" role="dialog" aria-modal="true" aria-labelledby="addon-modal-title"><button class="addon-modal-close" type="button" aria-label="Закрыть" data-close>×</button><div class="addon-modal-kicker">AZEROTH PORTAL / БИБЛИОТЕКА АДДОНОВ</div><div class="addon-modal-heading"><div><div class="addon-modal-version" id="addon-modal-version">WORLD OF WARCRAFT · 3.3.5a</div><h2 id="addon-modal-title">Prat 3.0</h2><p id="addon-modal-subtitle">Расширение игрового чата</p></div><span class="addon-modal-mark">✦</span></div><nav class="addon-modal-tabs" aria-label="Разделы аддона"><button class="active" data-tab="overview">Обзор</button><button data-tab="screenshots">Скриншоты</button><button data-tab="settings">Настройка</button><button data-tab="download">Скачать</button></nav><div class="addon-modal-content"><div class="addon-tab-panel active" data-panel="overview"><p class="addon-modal-lead">Prat 3.0 — набор модулей, который расширяет стандартный чат World of Warcraft и позволяет настроить его внешний вид и поведение.</p><div class="addon-feature-grid"><article><b>Оформление чата</b><span>Цвета каналов и классов, шрифты, временные метки.</span></article><article><b>Удобство общения</b><span>История сообщений, поиск, копирование текста и ссылки.</span></article><article><b>Гибкие модули</b><span>Функции включаются и отключаются по отдельности.</span></article></div><div class="addon-info-line"><span>Игра</span><b>WoW 3.3.5a</b><span>Категория</span><b>Интерфейс / Общение</b><span>Команда</span><b>/prat</b></div></div><div class="addon-tab-panel" data-panel="screenshots"><p class="addon-modal-lead">Восемь скриншотов показывают разные возможности Prat: от управления модулями до оформления и работы с сообщениями.</p><div class="addon-shot-grid"><a href="https://media.forgecdn.net/attachments/110/568/WoWScrnShot_082508_192029.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/568/WoWScrnShot_082508_192029.jpg" alt="Окно управления модулями Prat"><span>Управление модулями</span></a><a href="https://media.forgecdn.net/attachments/712/28/prat-config-1.png" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/712/28/prat-config-1.png" alt="Настройки отображения Prat"><span>Настройки отображения</span></a><a href="https://media.forgecdn.net/attachments/110/570/WoWScrnShot_043009_125144.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/570/WoWScrnShot_043009_125144.jpg" alt="Цветовое оформление сообщений и каналов"><span>Цвета сообщений и каналов</span></a><a href="https://media.forgecdn.net/attachments/110/575/WoWScrnShot_091410_181322.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/575/WoWScrnShot_091410_181322.jpg" alt="Кликабельные ссылки в чате Prat"><span>Работа со ссылками</span></a><a href="https://media.forgecdn.net/attachments/110/576/WoWScrnShot_091610_190228.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/576/WoWScrnShot_091610_190228.jpg" alt="Сжатые сообщения с раскрытием при наведении"><span>Раскрытие длинных сообщений</span></a><a href="https://media.forgecdn.net/attachments/110/573/WoWScrnShot_091410_180258.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/573/WoWScrnShot_091410_180258.jpg" alt="Отображение рейдовых значков в сообщениях"><span>Рейдовые значки</span></a><a href="https://media.forgecdn.net/attachments/110/571/WoWScrnShot_091410_175242.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/571/WoWScrnShot_091410_175242.jpg" alt="Цветные сообщения разных каналов"><span>Цвета каналов</span></a><a href="https://media.forgecdn.net/attachments/110/574/WoWScrnShot_091410_180921.jpg" target="_blank" rel="noopener"><img src="https://media.forgecdn.net/attachments/110/574/WoWScrnShot_091410_180921.jpg" alt="Окно копирования текста из чата"><span>Копирование текста</span></a></div><p class="addon-modal-note">Скриншоты взяты из галереи проекта Prat на CurseForge. Это архивные изображения интерфейса WoW; отдельные элементы могут отличаться в зависимости от версии клиента и сборки аддона.</p></div><div class="addon-tab-panel" data-panel="settings"><p class="addon-modal-lead">Быстрая настройка Prat после установки.</p><ol class="addon-steps"><li><b>Открой меню</b><span>В игре введи в чат команду <code>/prat</code>.</span></li><li><b>Выбери модули</b><span>В разделе Module Control включай только нужные функции. Для начала попробуй Timestamps, PlayerNames, CopyChat и History.</span></li><li><b>Настрой внешний вид</b><span>В Display Settings настрой шрифт, цвета, вкладки чата и прозрачность.</span></li><li><b>Проверь результат</b><span>Закрой окно настроек и отправь тестовое сообщение. Если изменения не применились, перезайди в игру.</span></li></ol><div class="addon-tip"><b>Мой совет</b><span>Не включай все модули сразу. Начни с временных меток, цветов классов и истории чата.</span></div></div><div class="addon-tab-panel" data-panel="download"><p class="addon-modal-lead">Историческая сборка Prat 3.0 для клиента 3.3.5.</p><div class="addon-download-card"><div><b>Prat-3.0-3.3.26-nolib.zip</b><span>Версия 3.3.26 · около 770 КБ · WoW 3.3.5</span></div><a class="addon-download-button" href="https://www.curseforge.com/wow/addons/prat-3-0/files/443929" target="_blank" rel="noopener">Страница загрузки ↗</a></div><p class="addon-modal-note">Откроется страница архива на CurseForge. Перед публикацией собственного зеркала проверим содержимое архива.</p></div></div><div class="addon-modal-footer"><span>AZEROTH PORTAL</span><span>KNOW YOUR ADDONS · MASTER YOUR WORLD</span></div></section>';
  document.body.appendChild(modal);
  const originalOverview = modal.querySelector('[data-panel="overview"]').innerHTML;
  const close = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); };
  const open = card => {
    const title = card.querySelector('h3')?.textContent?.trim() || 'Аддон';
    const isPrat = title.toLowerCase() === 'prat 3.0';
    modal.querySelector('#addon-modal-title').textContent = title;
    modal.querySelector('#addon-modal-subtitle').textContent = isPrat ? 'Расширение игрового чата' : 'Карточка аддона';
    modal.querySelector('#addon-modal-version').textContent = 'WORLD OF WARCRAFT · ' + (card.querySelector('.card-tags span:nth-child(2)')?.textContent || '3.3.5a');
    modal.querySelector('[data-panel="overview"]').innerHTML = isPrat ? originalOverview : '<p class="addon-modal-lead">Мы готовим подробную карточку этого дополнения.</p><div class="addon-tip"><b>Информация появится позже</b><span>Добавим проверенное описание, реальные скриншоты, инструкцию по настройке и ссылку на совместимую сборку. Пока не публикуем неподтверждённые файлы.</span></div>';
    modal.querySelectorAll('.addon-modal-tabs button').forEach((b, i) => { b.classList.toggle('active', i === 0); b.hidden = !isPrat && i > 0; });
    modal.querySelectorAll('.addon-tab-panel').forEach((p, i) => p.classList.toggle('active', i === 0));
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open');
    modal.querySelector('.addon-modal-close').focus();
  };
  document.querySelectorAll('.addon-card').forEach(card => {
    card.tabIndex = 0; card.setAttribute('role', 'button'); card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', e => { if (e.target.closest('a,button')) return; open(card); });
    card.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button')) { e.preventDefault(); open(card); } });
  });
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  modal.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    modal.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === button));
    modal.querySelectorAll('[data-panel]').forEach(p => p.classList.toggle('active', p.dataset.panel === button.dataset.tab));
  }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();
/* Screenshot lightbox: keep images inside the addon modal and allow browsing */
(() => {
  const lightbox = document.createElement('div');
  lightbox.className = 'addon-lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <button class="addon-lightbox-close" type="button" aria-label="Закрыть">×</button>
    <button class="addon-lightbox-prev" type="button" aria-label="Предыдущий скриншот">‹</button>
    <figure class="addon-lightbox-figure">
      <img class="addon-lightbox-image" alt="">
      <figcaption class="addon-lightbox-caption"></figcaption>
    </figure>
    <button class="addon-lightbox-next" type="button" aria-label="Следующий скриншот">›</button>
    <div class="addon-lightbox-count"></div>`;
  document.body.appendChild(lightbox);

  let shots = [];
  let current = 0;
  const image = lightbox.querySelector('.addon-lightbox-image');
  const caption = lightbox.querySelector('.addon-lightbox-caption');
  const count = lightbox.querySelector('.addon-lightbox-count');

  function render() {
    if (!shots.length) return;
    const shot = shots[current];
    image.src = shot.href;
    image.alt = shot.alt;
    caption.textContent = shot.caption;
    count.textContent = (current + 1) + ' / ' + shots.length;
    lightbox.querySelector('.addon-lightbox-prev').disabled = shots.length < 2;
    lightbox.querySelector('.addon-lightbox-next').disabled = shots.length < 2;
  }
  function openLightbox(link) {
    const grid = link.closest('.addon-shot-grid');
    shots = [...grid.querySelectorAll('a')].map(a => ({
      href: a.href,
      alt: a.querySelector('img')?.alt || '',
      caption: a.querySelector('span')?.textContent?.trim() || ''
    }));
    current = Math.max(0, [...grid.querySelectorAll('a')].indexOf(link));
    render();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightbox.querySelector('.addon-lightbox-close').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    image.removeAttribute('src');
  }
  function move(delta) {
    if (!shots.length) return;
    current = (current + delta + shots.length) % shots.length;
    render();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('.addon-shot-grid a');
    if (link) {
      event.preventDefault();
      event.stopPropagation();
      openLightbox(link);
    }
  });
  lightbox.querySelector('.addon-lightbox-close').addEventListener('click', closeLightbox);
  lightbox.querySelector('.addon-lightbox-prev').addEventListener('click', () => move(-1));
  lightbox.querySelector('.addon-lightbox-next').addEventListener('click', () => move(1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
  }, true);
})();

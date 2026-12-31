'use strict';

(() => {
  const CONFIG = {
    facebookUrl: 'https://www.facebook.com/Raiden234/',
    messengerUrl: 'https://m.me/Raiden234',
    memoriesDirectory: '../assets/photos/',
    year: 2027
  };

  // These are the 11 original memory captions from the existing birthday garden.
  const MEMORIES = [
    { file: 'photo-01.webp', category: 'A thoughtful little surprise', title: 'The flowers for my hard hatting.', caption: 'The flowers you bought me for my hard hatting as a PhilSA intern. I still remember how much that gesture meant to me, Love. ♡', alt: 'A selfie together with the blue flowers you bought for my PhilSA internship hard hatting.' },
    { file: 'photo-02.webp', category: 'Where our story began', title: 'The first time I saw you.', caption: 'The first time I saw you at Redemptorist Church. You looked like an angel the moment I laid my eyes on you.', alt: 'A photograph connected to our first meeting at Redemptorist Church.' },
    { file: 'photo-03.webp', category: 'A night around Davao', title: 'I wished the night would last.', caption: 'Our first night out, going home late after roaming around Davao together. I loved having that time with you.', alt: 'Our first night out together, with Davao lights behind us.' },
    { file: 'photo-04.webp', category: 'Our Summer Paradise', title: 'Samal, the sea, and you.', caption: 'Our day in Samal felt like our own little Summer Paradise. The blue sea, the ride, and having you beside me made it a day I still wish I could relive.', alt: 'Our island trip to Samal, together on a blue jet ski.' },
    { file: 'photo-05.webp', category: 'A day in Tandag', title: 'I wanted to celebrate beside you.', caption: 'Tandag, one year ago. I went there because I wanted to celebrate that day right beside you.', alt: 'A photograph from the day we celebrated together in Tandag.' },
    { file: 'photo-06.webp', category: 'Showing up for you', title: 'The trip to Cotabato.', caption: 'I came to Cotabato to cheer you up when you were homesick during your internship. I wanted you to feel close to someone who cared.', alt: 'A photograph from my visit to Cotabato during your internship.' },
    { file: 'photo-07.webp', category: 'A brave little moment', title: 'The snake at Crocodile Park.', caption: 'You were afraid of the snake, but you still held it with me so we could have our picture together. I love that memory.', alt: 'Together holding a snake at Davao Crocodile Park.' },
    { file: 'photo-09.webp', category: 'The photo-booth chapter', title: 'One pose at a time.', caption: 'We started the photo-booth session while we were still arguing. The pictures still had to be taken.', alt: 'Our first playful pose in the red photo booth.' },
    { file: 'photo-10.webp', category: 'The photo-booth chapter', title: 'The next little pose.', caption: 'The staff asked us to leave the argument until after the pictures. We kept going, one pose at a time.', alt: 'Our second playful pose in the red photo booth.' },
    { file: 'photo-11.webp', category: 'The photo-booth chapter', title: 'And then we laughed.', caption: 'Somewhere between the poses, we stopped arguing and started laughing.', alt: 'Our third playful pose in the red photo booth.' },
    { file: 'photo-08.webp', category: 'A favorite final frame', title: 'A little cheek kiss.', caption: 'And our very last picture was me kissing your cheek. That is still one of my favorite little memories. ♡', alt: "The final photo booth picture, with Kelvy kissing Evanie's cheek." }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const gallery = $('#memoryGrid');
  const photoDialog = $('#photoDialog');
  const dialogPhoto = $('#dialogPhoto');
  const dialogCaption = $('#dialogCaption');
  const dialogCount = $('#dialogCount');
  const toast = $('#toast');
  const heroSpeech = $('#heroSpeech');
  const particleLayer = $('#particleLayer');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeMemory = 0;
  let toastTimer = 0;
  let messageIndex = 0;

  const KELVIN_MESSAGES = [
    'Surprise, Lovey. I made it. ❤️',
    'A little heart from my corner of the universe. 💗',
    'Merry Christmas, Lovey. I hope you smiled today. 🎄',
    'Happy New Year 2027. May it be kind to you. ✨',
    'I still treasure the moments we shared. ♡',
    'Whenever you are ready, I would love to talk. ❤️'
  ];

  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function burstParticles(x, y, count = 7) {
    if (!particleLayer || reducedMotion) return;
    const symbols = ['♥', '♡', '✦', '✧', '✷'];
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = symbols[i % symbols.length];
      particle.style.left = `${x + (Math.random() * 46 - 23)}px`;
      particle.style.top = `${y + (Math.random() * 28 - 14)}px`;
      particle.style.setProperty('--dx', `${Math.random() * 100 - 50}px`);
      particle.style.setProperty('--duration', `${1.6 + Math.random() * 1.2}s`);
      particleLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  }

  function avatarMessage() {
    messageIndex = (messageIndex + 1) % KELVIN_MESSAGES.length;
    if (heroSpeech) heroSpeech.textContent = KELVIN_MESSAGES[messageIndex];
    const bounds = $('#arrivalKelvin').getBoundingClientRect();
    burstParticles(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, 9);
    notify('A little message from Kelvin. ❤️');
  }

  function replayArrival() {
    const stage = $('#launchStage');
    if (!stage) return;
    const animated = [$('.rocket-wrap', stage), $('.arrival-kelvin', stage), ...$$('.launch-cloud', stage), $('.hero-speech', stage)].filter(Boolean);
    animated.forEach((element) => { element.style.animation = 'none'; });
    void stage.offsetWidth;
    animated.forEach((element) => { element.style.animation = ''; });
    if (heroSpeech) heroSpeech.textContent = 'Incoming again: one more hug for you. ❤️';
    burstParticles(stage.getBoundingClientRect().left + stage.clientWidth / 2, stage.getBoundingClientRect().top + stage.clientHeight / 2, 12);
  }

  function createMemoryCard(memory, index) {
    const card = document.createElement('article');
    card.className = 'memory-card';
    card.dataset.index = String(index);

    const visual = document.createElement('div');
    visual.className = 'memory-visual';
    const photo = document.createElement('img');
    photo.className = 'memory-photo';
    photo.src = CONFIG.memoriesDirectory + memory.file;
    photo.alt = memory.alt;
    photo.loading = 'lazy';
    photo.decoding = 'async';

    const canvas = document.createElement('canvas');
    canvas.className = 'pixel-canvas';
    canvas.setAttribute('aria-label', `Pixel-art treatment of memory ${index + 1}`);

    const number = document.createElement('span');
    number.className = 'memory-number';
    number.textContent = `${String(index + 1).padStart(2, '0')} / 11`;

    const pixelLabel = document.createElement('span');
    pixelLabel.className = 'memory-pixel-label';
    pixelLabel.textContent = 'PIXEL MEMORY';

    visual.append(photo, canvas, number, pixelLabel);

    const info = document.createElement('div');
    info.className = 'memory-info';
    const category = document.createElement('span');
    category.className = 'memory-category';
    category.textContent = memory.category;
    const title = document.createElement('h3');
    title.textContent = memory.title;
    const caption = document.createElement('p');
    caption.textContent = memory.caption;

    const tools = document.createElement('div');
    tools.className = 'memory-tools';
    const originalButton = document.createElement('button');
    originalButton.type = 'button';
    originalButton.textContent = 'Original';
    originalButton.setAttribute('aria-pressed', 'true');
    const pixelButton = document.createElement('button');
    pixelButton.type = 'button';
    pixelButton.textContent = 'Pixel version';
    pixelButton.setAttribute('aria-pressed', 'false');
    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'open-memory';
    openButton.textContent = 'Open ↗';
    openButton.setAttribute('aria-label', `Open full photograph: ${memory.title}`);

    function setPixelMode(enabled) {
      card.classList.toggle('pixel-mode', enabled);
      originalButton.setAttribute('aria-pressed', String(!enabled));
      pixelButton.setAttribute('aria-pressed', String(enabled));
      if (enabled) {
        renderPixelVersion(photo, canvas);
        notify('A little memory, in pixel form. ✦');
      }
    }
    originalButton.addEventListener('click', () => setPixelMode(false));
    pixelButton.addEventListener('click', () => setPixelMode(true));
    openButton.addEventListener('click', () => openMemory(index));
    photo.addEventListener('click', () => openMemory(index));
    photo.addEventListener('load', () => {
      if (card.classList.contains('pixel-mode')) renderPixelVersion(photo, canvas);
    });
    photo.addEventListener('error', () => {
      visual.classList.add('photo-missing');
      photo.alt = `This original photograph could not load: ${memory.alt}`;
      pixelLabel.textContent = 'PHOTO NOT AVAILABLE';
    }, { once: true });
    photo.tabIndex = 0;
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', `Open original photograph: ${memory.title}`);
    photo.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openMemory(index);
      }
    });

    tools.append(originalButton, pixelButton, openButton);
    info.append(category, title, caption, tools);
    card.append(visual, info);
    return card;
  }

  function renderPixelVersion(image, canvas) {
    if (!image.complete || !image.naturalWidth) return;
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const factor = Math.max(7, Math.round(Math.max(width, height) / 38));
    const smallWidth = Math.max(28, Math.round(width / factor));
    const smallHeight = Math.max(28, Math.round(height / factor));
    canvas.width = smallWidth;
    canvas.height = smallHeight;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;
    context.imageSmoothingEnabled = false;
    context.drawImage(image, 0, 0, smallWidth, smallHeight);
    canvas.style.aspectRatio = `${width} / ${height}`;
  }

  function renderGallery() {
    if (!gallery) return;
    const fragment = document.createDocumentFragment();
    MEMORIES.forEach((memory, index) => fragment.appendChild(createMemoryCard(memory, index)));
    gallery.appendChild(fragment);
  }

  function openMemory(index) {
    activeMemory = (index + MEMORIES.length) % MEMORIES.length;
    const memory = MEMORIES[activeMemory];
    dialogPhoto.src = CONFIG.memoriesDirectory + memory.file;
    dialogPhoto.alt = memory.alt;
    dialogCaption.textContent = `${memory.title} — ${memory.caption}`;
    dialogCount.textContent = `${String(activeMemory + 1).padStart(2, '0')} / ${MEMORIES.length}`;
    if (typeof photoDialog.showModal === 'function') photoDialog.showModal();
    else photoDialog.setAttribute('open', '');
  }

  function moveMemory(direction) {
    openMemory(activeMemory + direction);
  }

  function updateNewYearStatus() {
    const target = $('#newYearStatus');
    if (!target) return;
    const manila = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    const is2027 = manila >= '2027-01-01';
    target.innerHTML = is2027
      ? '<span class="countdown-kicker">A NEW CHAPTER IS HERE</span><strong>2027</strong><small>May this year be kind to you. ✦</small>'
      : '<span class="countdown-kicker">THE NEW YEAR IS NEAR</span><strong>2027</strong><small>A new chapter is almost here. ✦</small>';
  }

  function setupNavigation() {
    const menuToggle = $('#menuToggle');
    const nav = $('#mainNav');
    if (!menuToggle || !nav) return;
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function setupTimeResponse() {
    const button = $('#timeButton');
    const response = $('#timeResponse');
    if (!button || !response) return;
    button.addEventListener('click', () => {
      const willOpen = response.hidden;
      response.hidden = !willOpen;
      button.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) response.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  function setupLightbox() {
    $('#photoClose')?.addEventListener('click', () => photoDialog.close());
    $('#photoPrev')?.addEventListener('click', () => moveMemory(-1));
    $('#photoNext')?.addEventListener('click', () => moveMemory(1));
    photoDialog?.addEventListener('click', (event) => {
      if (event.target === photoDialog) photoDialog.close();
    });
    document.addEventListener('keydown', (event) => {
      if (!photoDialog?.open) return;
      if (event.key === 'ArrowLeft') moveMemory(-1);
      if (event.key === 'ArrowRight') moveMemory(1);
    });
  }

  function setupInteractions() {
    $('#arrivalKelvin')?.addEventListener('click', avatarMessage);
    $('#replayArrival')?.addEventListener('click', replayArrival);
    $('#letter')?.addEventListener('dblclick', (event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      burstParticles(bounds.left + bounds.width / 2, bounds.top + 100, 8);
    });
    $('#question')?.addEventListener('click', (event) => {
      if (event.target.closest('.reconnect-actions')) {
        const rect = event.target.closest('.button')?.getBoundingClientRect();
        if (rect) burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
      }
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then(() => notify('Your little corner of the stars is ready. ✦'))
        .catch(() => { /* The companion remains usable online without offline caching. */ });
    }, { once: true });
  }

  renderGallery();
  updateNewYearStatus();
  setupNavigation();
  setupTimeResponse();
  setupLightbox();
  setupInteractions();
  registerServiceWorker();

  if (!reducedMotion) {
    window.setTimeout(() => {
      const bounds = $('#arrivalKelvin')?.getBoundingClientRect();
      if (bounds) burstParticles(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, 6);
    }, 3400);
  }
})();

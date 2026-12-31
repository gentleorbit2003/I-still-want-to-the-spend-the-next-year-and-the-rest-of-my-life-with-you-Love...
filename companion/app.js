'use strict';

(() => {
  const CONFIG = {
    facebookUrl: 'https://www.facebook.com/Raiden234/',
    messengerUrl: 'https://m.me/Raiden234',
    memoriesDirectory: './assets/photos/',
    year: 2027
  };

  const MEMORIES = [
    { file: 'photo-01.webp', category: 'A THOUGHTFUL LITTLE SURPRISE', title: 'The flowers for my hard hatting.', caption: 'The flowers you bought me for my hard hatting as a PhilSA intern. I still remember how much that gesture meant to me, Love. ♡', alt: 'A selfie together with the blue flowers you bought for my PhilSA internship hard hatting.' },
    { file: 'photo-02.webp', category: 'WHERE OUR STORY BEGAN', title: 'The first time I saw you.', caption: 'The first time I saw you at Redemptorist Church. You looked like an angel the moment I laid my eyes on you.', alt: 'A photograph connected to our first meeting at Redemptorist Church.' },
    { file: 'photo-03.webp', category: 'A NIGHT AROUND DAVAO', title: 'I wished the night would last.', caption: 'Our first night out, going home late after roaming around Davao together. I loved having that time with you.', alt: 'Our first night out together, with Davao lights behind us.' },
    { file: 'photo-04.webp', category: 'OUR SUMMER PARADISE', title: 'Samal, the sea, and you.', caption: 'Our day in Samal felt like our own little Summer Paradise. The blue sea, the ride, and having you beside me made it a day I still wish I could relive.', alt: 'Our island trip to Samal, together on a blue jet ski.' },
    { file: 'photo-05.webp', category: 'A DAY IN TANDAG', title: 'I wanted to celebrate beside you.', caption: 'Tandag, one year ago. I went there because I wanted to celebrate that day right beside you.', alt: 'A photograph from the day we celebrated together in Tandag.' },
    { file: 'photo-06.webp', category: 'SHOWING UP FOR YOU', title: 'The trip to Cotabato.', caption: 'I came to Cotabato to cheer you up when you were homesick during your internship. I wanted you to feel close to someone who cared.', alt: 'A photograph from my visit to Cotabato during your internship.' },
    { file: 'photo-07.webp', category: 'A BRAVE LITTLE MOMENT', title: 'The snake at Crocodile Park.', caption: 'You were afraid of the snake, but you still held it with me so we could have our picture together. I love that memory.', alt: 'Together holding a snake at Davao Crocodile Park.' },
    { file: 'photo-09.webp', category: 'THE PHOTO-BOOTH CHAPTER', title: 'One pose at a time.', caption: 'We started the photo-booth session while we were still arguing. The pictures still had to be taken.', alt: 'Our first playful pose in the red photo booth.' },
    { file: 'photo-10.webp', category: 'THE PHOTO-BOOTH CHAPTER', title: 'The next little pose.', caption: 'The staff asked us to leave the argument until after the pictures. We kept going, one pose at a time.', alt: 'Our second playful pose in the red photo booth.' },
    { file: 'photo-11.webp', category: 'THE PHOTO-BOOTH CHAPTER', title: 'And then we laughed.', caption: 'Somewhere between the poses, we stopped arguing and started laughing.', alt: 'Our third playful pose in the red photo booth.' },
    { file: 'photo-08.webp', category: 'A FAVORITE FINAL FRAME', title: 'A little cheek kiss.', caption: 'And our very last picture was me kissing your cheek. That is still one of my favorite little memories. ♡', alt: "The final photo booth picture, with Kelvy kissing Evanie's cheek." }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const scenes = $$('.scene-panel');
  const dockSteps = $$('.dock-step');
  const readout = $('#sceneReadout');
  const signalLabel = $('#signalLabel');
  const particleLayer = $('#particleLayer');
  const toast = $('#toast');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentScene = 0;
  let currentMemory = 0;
  let pixelMode = false;
  let toastTimer = 0;
  let hugTimer = 0;
  let messageIndex = 0;

  const arrivalMessages = [
    'SURPRISE, LOVEY. I MADE IT. ❤️',
    'ONE LITTLE ROCKET, CARRYING A VERY BIG HEART.',
    'MERRY CHRISTMAS, MY LOVEY. 🎄',
    'HAPPY NEW YEAR 2027. HERE IS TO A BETTER CHAPTER. ✨',
    'I STILL TREASURE EVERY MOMENT WE SHARED. ♡',
    'I WANT TO MAKE NEW MEMORIES WITH YOU.'
  ];

  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function burstParticles(x, y, count = 9) {
    if (!particleLayer || reducedMotion) return;
    const symbols = ['♥', '♡', '✦', '✧', '✷', '✴'];
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'particle';
      particle.textContent = symbols[i % symbols.length];
      particle.style.left = (x + Math.random() * 58 - 29) + 'px';
      particle.style.top = (y + Math.random() * 34 - 17) + 'px';
      particle.style.setProperty('--dx', (Math.random() * 130 - 65) + 'px');
      particle.style.setProperty('--duration', (1.5 + Math.random() * 1.3) + 's');
      particleLayer.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  }

  function navigate(index) {
    const next = Math.max(0, Math.min(scenes.length - 1, index));
    currentScene = next;
    scenes.forEach((scene, i) => {
      const active = i === next;
      scene.classList.toggle('active', active);
      scene.hidden = !active;
      if (active) scene.scrollTop = 0;
    });
    dockSteps.forEach((step, i) => {
      const active = i === next;
      step.classList.toggle('active', active);
      step.setAttribute('aria-current', active ? 'step' : 'false');
    });
    if (readout) readout.textContent = String(next + 1).padStart(2, '0') + ' / 05';
    if (signalLabel) signalLabel.textContent = next === 4 ? 'HEART SIGNAL OPEN' : next === 0 ? 'SIGNAL ACQUIRED' : 'TRANSMISSION ACTIVE';
    if (next === 4) burstParticles(window.innerWidth / 2, window.innerHeight / 2, 16);
  }

  function replayArrival() {
    const stage = $('#launchStage');
    const rocket = $('#rocketWrap');
    const avatar = $('#arrivalKelvin');
    if (!stage || !rocket || !avatar) return;
    [rocket, avatar, $('#heroSpeech'), $('.launch-trail', stage)].filter(Boolean).forEach((node) => {
      node.style.animation = 'none';
    });
    void stage.offsetWidth;
    [rocket, avatar, $('#heroSpeech'), $('.launch-trail', stage)].filter(Boolean).forEach((node) => {
      node.style.animation = '';
    });
    notify('Replaying your personal delivery. 🚀');
  }

  function tapKelvin() {
    messageIndex = (messageIndex + 1) % arrivalMessages.length;
    const bubble = $('#heroSpeech');
    if (bubble) bubble.textContent = arrivalMessages[messageIndex];
    const rect = $('#arrivalKelvin').getBoundingClientRect();
    burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 11);
    const hug = $('#arrivalHug');
    if (hug) {
      window.clearTimeout(hugTimer);
      hug.hidden = false;
      hug.classList.remove('show');
      void hug.offsetWidth;
      hug.classList.add('show');
      hugTimer = window.setTimeout(() => {
        hug.classList.remove('show');
        hug.hidden = true;
      }, 1550);
    }
  }

  function pixelate(image, canvas) {
    if (!image || !canvas || !image.complete || !image.naturalWidth) return;
    const maxEdge = 58;
    const scale = Math.min(1, maxEdge / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(24, Math.round(image.naturalWidth * scale));
    const height = Math.max(24, Math.round(image.naturalHeight * scale));
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;
    context.imageSmoothingEnabled = false;
    context.drawImage(image, 0, 0, width, height);
  }

  function renderMemory() {
    const memory = MEMORIES[currentMemory];
    const image = $('#memoryPhoto');
    const canvas = $('#memoryCanvas');
    image.src = CONFIG.memoriesDirectory + memory.file;
    image.alt = memory.alt;
    image.hidden = pixelMode;
    canvas.hidden = !pixelMode;
    $('#memoryCategory').textContent = memory.category;
    $('#memoryTitle').textContent = memory.title;
    $('#memoryCaption').textContent = memory.caption;
    $('#memoryCount').textContent = String(currentMemory + 1).padStart(2, '0') + ' / ' + String(MEMORIES.length).padStart(2, '0');
    $('#frameStamp').textContent = pixelMode ? 'PIXEL MEMORY · RECONSTRUCTED' : 'ORIGINAL CAPTURE';
    $('#originalMode').classList.toggle('selected', !pixelMode);
    $('#pixelMode').classList.toggle('selected', pixelMode);
    $('#originalMode').setAttribute('aria-pressed', String(!pixelMode));
    $('#pixelMode').setAttribute('aria-pressed', String(pixelMode));
    $$('.film-thumb').forEach((thumb, i) => thumb.classList.toggle('active', i === currentMemory));
    if (pixelMode) {
      if (image.complete && image.naturalWidth) pixelate(image, canvas);
      else image.addEventListener('load', () => pixelate(image, canvas), { once: true });
    }
  }

  function buildFilmstrip() {
    const strip = $('#memoryFilmstrip');
    MEMORIES.forEach((memory, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'film-thumb' + (index === 0 ? ' active' : '');
      button.setAttribute('aria-label', 'Open memory ' + (index + 1) + ': ' + memory.title);
      const image = document.createElement('img');
      image.src = CONFIG.memoriesDirectory + memory.file;
      image.alt = '';
      image.loading = 'lazy';
      button.appendChild(image);
      button.addEventListener('click', () => {
        currentMemory = index;
        pixelMode = false;
        renderMemory();
      });
      strip.appendChild(button);
    });
  }

  function openPhotoDialog() {
    const memory = MEMORIES[currentMemory];
    $('#dialogPhoto').src = CONFIG.memoriesDirectory + memory.file;
    $('#dialogPhoto').alt = memory.alt;
    $('#dialogCaption').textContent = memory.title + ' — ' + memory.caption;
    const dialog = $('#photoDialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function updateNewYearStatus() {
    const localDate = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    const label = $('#newYearStatus');
    if (!label) return;
    label.innerHTML = localDate >= '2027-01-01'
      ? '<small>THE NEW YEAR IS HERE</small><strong>2027</strong><span>A new chapter begins today. ✦</span>'
      : '<small>COUNTING DOWN TO A NEW CHAPTER</small><strong>2027</strong><span>May the year ahead be kind to you. ✦</span>';
  }

  function installEvents() {
    $$('[data-next]').forEach((button) => button.addEventListener('click', () => navigate(currentScene + 1)));
    $$('[data-prev]').forEach((button) => button.addEventListener('click', () => navigate(currentScene - 1)));
    dockSteps.forEach((button) => button.addEventListener('click', () => navigate(Number(button.dataset.go))));
    $('#openTransmission').addEventListener('click', () => navigate(1));
    $('#arrivalKelvin').addEventListener('click', tapKelvin);
    $('#replayArrival').addEventListener('click', replayArrival);
    $('#restartMission').addEventListener('click', () => { navigate(0); replayArrival(); });
    $('#memoryPrev').addEventListener('click', () => { currentMemory = (currentMemory + MEMORIES.length - 1) % MEMORIES.length; pixelMode = false; renderMemory(); });
    $('#memoryNext').addEventListener('click', () => { currentMemory = (currentMemory + 1) % MEMORIES.length; pixelMode = false; renderMemory(); });
    $('#originalMode').addEventListener('click', () => { pixelMode = false; renderMemory(); });
    $('#pixelMode').addEventListener('click', () => { pixelMode = true; renderMemory(); });
    $('#memoryPhoto').addEventListener('load', () => { if (pixelMode) pixelate($('#memoryPhoto'), $('#memoryCanvas')); });
    $('#openMemory').addEventListener('click', openPhotoDialog);
    $('#photoClose').addEventListener('click', () => $('#photoDialog').close());
    $('#photoDialog').addEventListener('click', (event) => { if (event.target === $('#photoDialog')) $('#photoDialog').close(); });
    $('#timeButton').addEventListener('click', () => {
      const response = $('#timeResponse');
      const open = response.hidden;
      response.hidden = !open;
      $('#timeButton').setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && $('#photoDialog').open) $('#photoDialog').close();
      if (event.key === 'ArrowRight' && currentScene < 4) navigate(currentScene + 1);
      if (event.key === 'ArrowLeft' && currentScene > 0) navigate(currentScene - 1);
    });
    let startX = 0;
    $('#memoryFrame').addEventListener('touchstart', (event) => { startX = event.changedTouches[0].clientX; }, { passive: true });
    $('#memoryFrame').addEventListener('touchend', (event) => {
      const delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 55) {
        currentMemory = (currentMemory + (delta < 0 ? 1 : MEMORIES.length - 1)) % MEMORIES.length;
        pixelMode = false;
        renderMemory();
      }
    }, { passive: true });
  }

  buildFilmstrip();
  renderMemory();
  updateNewYearStatus();
  installEvents();
  navigate(0);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .catch(() => notify('The companion is ready online. Offline caching is unavailable in this browser.'));
    }, { once: true });
  }

  window.setTimeout(() => {
    if (!reducedMotion) burstParticles(window.innerWidth * 0.66, window.innerHeight * 0.58, 10);
  }, 2500);
})();

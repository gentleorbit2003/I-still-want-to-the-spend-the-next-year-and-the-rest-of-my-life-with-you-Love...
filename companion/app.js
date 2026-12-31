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


  const LETTERS = {
    christmas: {
      date: 'DECEMBER 25, 2026 · CHRISTMAS',
      title: 'Merry Christmas, My Lovey! ❤️',
      signoff: 'Merry Christmas, My Love. I miss you so much, and I love you with all my heart. ❤️',
      paragraphs: [
        'I hope you are having a wonderful Christmas, Love. May this season bring you an abundance of happiness, peace, warmth, and countless beautiful moments. I hope you are surrounded by the people who make you smile, enjoying the little things that make this time of the year so special. I wish nothing but wonderful things for you, today and throughout the coming year.',
        'I wish I could be there with you this Christmas, Love. I wish I could spend the day by your side, share a lovely meal with you, exchange presents, and enjoy the simple pleasure of having you around. I imagine how wonderful it would be to see your face light up, hear your laughter, and spend the evening talking about all sorts of things. I would have loved to make this Christmas another beautiful occasion for us to remember.',
        'I must admit, though, that the holidays have made me miss you even more. There is something about this particular season that makes me reflect on the people who have made my life meaningful, and naturally, my thoughts have found their way to you. I have found myself wishing that I could share this occasion with you, tell you about the things that have happened, hear your stories, and simply enjoy another day together. I miss the comfort of our conversations, the familiarity of your presence, and the happiness that came from knowing that I had someone as special as you to share my experiences with.',
        'I have often wondered how you have been spending your days, what you have been enjoying lately, and what new experiences have come your way. There is so much I would love to catch up on. I want to hear about your recent adventures, the things that have occupied your time, your aspirations, and even the most ordinary happenings that you might otherwise consider insignificant. I would gladly listen to every little detail, Love, because getting to know what is happening in your life is something I have genuinely missed.',
        'As another year draws to a close, I am also reminded of how much life has allowed us to experience and how much growing we have both had to do. I am grateful that you are finding happiness in your own journey and that you are gradually discovering more things that make life meaningful to you. I hope the coming year rewards your hard work, brings your aspirations closer to reality, and opens doors to opportunities you have long wished for. I want you to flourish, Love. I want to see you accomplish the things you have set your heart upon and experience the fulfillment that comes with pursuing the life you have always envisioned.',
        'But amidst all these Christmas wishes, there is one particular wish that I have been carrying in my heart, and it concerns us.',
        'Love, I sincerely wish to find my way back into your life.',
        'I don\'t want our story to remain confined to the memories we have already made. As much as I treasure everything we have shared, I would love nothing more than to create new chapters with you. There are still so many things I would like to experience together, so many places I would like to visit with you, and so many memories I would love for us to make. I want to know you in the present, appreciate the person you have become, and discover all the wonderful things that the future has in store for us.',
        'I want to ask you, Lovey, to let me pursue you again. Let me take you out, surprise you with little gestures, plan lovely dates, and make an effort to bring more happiness into your days. I want to have the privilege of spending time with you again, learning what makes you smile nowadays, discovering your new interests, and finding new reasons to fall in love with you all over again.',
        'I want to make you feel special, not only on occasions such as Christmas or Valentine\'s Day, but even on the most ordinary days of the year. I want to be thoughtful of your needs, attentive to the things you tell me, supportive of your aspirations, and present when you need someone beside you. I want to make you feel that your happiness matters to me and that having you in my life is something I will always be grateful for.',
        'More than anything, I long to be your partner again. I want us to share the affection, companionship, and intimacy that come with loving one another. I want to hold you close, spend quiet evenings with you, share spontaneous adventures, and have someone with whom I can celebrate life\'s little victories. I want to be able to call you my Love again and to demonstrate every day how much I cherish that privilege.',
        'I have also spent considerable time reflecting on the person I have been and the person I aspire to become. I know there is still much for me to learn, and I am determined to continue improving myself. I want to bring greater maturity, emotional understanding, patience, and consistency into the relationship I hope to have with you. I want to become a man who understands the responsibilities of loving someone, who knows how to communicate, who makes an effort even when things become difficult, and who never allows the person he loves to feel taken for granted.',
        'I don\'t simply wish to recover what we once shared. I want to build a relationship that is stronger, healthier, and more fulfilling than anything we have experienced before. I want us to become better at understanding one another, to share our thoughts without hesitation, and to approach life\'s challenges as partners. I want us to encourage each other\'s ambitions, celebrate each other\'s progress, and create an environment where we can both become the best versions of ourselves.',
        'And when I think about the years ahead, Love, I still see you in them.',
        'I envision us exploring different countries, experiencing unfamiliar places, taking photographs of wonderful scenery, and collecting stories that we will fondly recount years later. I imagine celebrating our accomplishments together, pursuing our respective careers, and finding happiness in the life we gradually establish for ourselves. I imagine all the little traditions we could create, including decorating our home for Christmas, choosing presents for each other, preparing meals, and spending the holidays surrounded by the warmth of the home we have built together.',
        'I want those Christmases, Love.',
        'I want to wake up on Christmas morning knowing that I get to spend another holiday with you. I want to exchange gifts, embrace you, share a meal, and end the evening grateful for another year spent together. I want to make this season something we can look forward to every year, creating traditions that become part of our lives and memories that we will treasure as we grow older.',
        'And someday, I want to marry you, My Love. I want to establish a home with you, share the responsibilities of building a family and a future, and experience the different seasons of life with you as my wife. I want to be there when you reach your greatest milestones, when you need encouragement, and when you simply want someone to share an ordinary day with. I want to grow old with you, continue discovering the little things about you, and never stop finding reasons to appreciate the woman I married.',
        'That is the kind of future I continue to envision, Love. Not merely a reunion or another opportunity to relive our younger days, but a genuine, lasting partnership built through mutual love, trust, understanding, and commitment.',
        'So, Lovey, I am sincerely asking you to give me the opportunity to make that future a reality. Please talk to me again. Let me hear your voice, share conversations with you, and catch up on all the things that time has taken us away from. Please allow me to see you again. I would be absolutely delighted to spend an afternoon with you, perhaps over a meal or a cup of coffee, and finally have the opportunity to enjoy your company once more.',
        'And please, let me win your affection again. I want to court you with genuine intentions, earn your confidence through my actions, and demonstrate that I am serious about becoming the man who deserves to stand beside you. I want to make the effort, put in the time, and show you that my desire to have you in my life extends far beyond the beautiful things I can write in a letter.',
        'I want to give us another beginning, Love. I want to get to know you again, fall in love with you again, and build a relationship that we can both look forward to nurturing for many years. I am ready to make the effort to pursue that future, and I hope you will let me share that journey with you.',
        'I don\'t want to reserve these feelings for special occasions or simply leave them unspoken. I want you to know how sincerely I wish to have you back in my life and how much I look forward to the possibility of sharing life\'s experiences with you once more. You are someone I still wish to pursue, someone I still dream of holding close, and someone I genuinely hope to call my partner again.',
        'If there is one present I would ask of you this Christmas, it would be the opportunity to have a conversation with you again and to see you in person. I would treasure the chance to spend time with you, catch up on our lives, and begin finding our way toward one another again.',
        'And should you give me that opportunity, I intend to make the most of it. I want to show you through my patience, affection, consideration, and consistent effort that I am serious about winning your heart. I want to make you feel appreciated in ways that go beyond words, and I want to build something with you that we can both cherish.',
        'Merry Christmas once again, My Lovey!',
        'May your home be filled with laughter, your heart be at peace, and your days be bright with wonderful experiences. May the coming year bring you closer to your dreams and reward you with the happiness you have always deserved. I hope that you continue to discover beautiful things in life, and I hope you never run out of reasons to smile.',
        'I wish I could be there to celebrate this Christmas with you. I wish I could personally give you a present, embrace you, and tell you how much you mean to me. I wish I could spend the evening with you, sharing stories and enjoying the warmth of the season.',
        'But I want more than just another Christmas spent wishing I were beside you. I want to make those moments happen. I want to be there for you, to celebrate with you, and to share all the wonderful occasions that the coming years will bring.',
        'I miss you dearly, Love. I miss having you around, I miss sharing my days with you, and I miss the happiness of simply being able to call you mine.',
        'Please let me see you again, Lovey. Let me pursue you again, let me win your heart, and let us build the beautiful future I have continued to dream of sharing with you.',
        'I want to spend Christmases with you, welcome new years with you, celebrate life\'s milestones with you, and experience all the ordinary days in between. I want to be your lover again, and your lifelong partner someday.',
        'You are still the woman I wish to share my life with, Love. And I sincerely hope that I will have the opportunity to show you just how much I mean that.'
      ]
    },
    newyear: {
      date: 'JANUARY 01, 2027 · NEW YEAR',
      title: 'Happy New Year, my Love Evanie! ❤️',
      signoff: 'I love you, Evanie. Always and in all ways. ❤️',
      paragraphs: [
        'As we step into 2027, there is one thing I find myself wishing and praying for more than anything else: to spend this year with you, to have you by my side again, and to make this year one that we will both look back on with smiles. I don\'t just want to greet you on special occasions or reminisce about the days we\'ve shared. I want to be part of your everyday life again. I want the conversations, the dates, the spontaneous adventures, the laughter, the little disagreements we learn to overcome, and all those simple moments that mean so much when they are shared with the person you love.',
        'I want to win your heart again. I want to court you, pursue you, make you feel special, and remind you through my actions that you deserve a love that is patient, consistent, reassuring, and genuine. I know that words alone are never enough, and I intend to let my efforts speak louder than anything I could write. I want to love you better, understand you more deeply, support your dreams, and be someone you can confidently count on.',
        'I pray that 2027 brings you closer to everything you\'ve ever wished for, and I sincerely hope that I get to be beside you as you accomplish those dreams. Because when I picture the kind of year I want to have, you\'re someone I wholeheartedly want in it.',
        'My intention has not changed, my Love. I still want us. I still want to make a future with you, create new memories, and eventually turn all those little plans we\'ve dreamed about into our reality. I am serious about winning you back, and I am ready to put in the love, patience, and effort that it takes.',
        'Here\'s to 2027, my Love. I hope this will be the year we find our way back into each other\'s arms and begin writing an even more beautiful chapter of our story.'
      ]
    }
  };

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
    const courier = $('#roamingKelvin');
    if (courier) {
      courier.hidden = false;
      courier.classList.remove('whispering');
      if (next === 1) $('#courierWhisper').textContent = 'I brought you a letter. ♡';
      else if (next === 2) $('#courierWhisper').textContent = 'Shall I bring you a memory?';
      else $('#courierWhisper').textContent = 'Still here, carrying love. ♡';
    }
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
    const courier = $('#roamingKelvin');
    const rect = courier && !courier.hidden ? courier.getBoundingClientRect() : $('#arrivalKelvin').getBoundingClientRect();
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

  function courierCenter() {
    const courier = $('#roamingKelvin');
    const source = courier && !courier.hidden ? courier : $('#arrivalKelvin');
    const rect = source.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function animateKeepableFromCourier(dialog, surface) {
    const origin = courierCenter();
    const courier = $('#roamingKelvin');
    if (courier) courier.classList.add('courier-paused');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    requestAnimationFrame(() => {
      const rect = surface.getBoundingClientRect();
      const dx = origin.x - (rect.left + rect.width / 2);
      const dy = origin.y - (rect.top + rect.height / 2);
      if (!reducedMotion && typeof surface.animate === 'function') {
        surface.animate([
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(-17deg)', opacity: .32 },
          { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }
        ], { duration: 780, easing: 'cubic-bezier(.16,.82,.2,1)', fill: 'both' });
      }
      burstParticles(origin.x, origin.y, 8);
    });
  }

  function animateKeepableAway(dialog, surface) {
    if (!dialog.open) return;
    const origin = courierCenter();
    const rect = surface.getBoundingClientRect();
    const dx = origin.x - (rect.left + rect.width / 2);
    const dy = origin.y - (rect.top + rect.height / 2);
    const finish = () => {
      dialog.close();
      const courier = $('#roamingKelvin');
      if (courier) {
        courier.classList.remove('courier-paused');
        courier.classList.add('courier-leaving');
        window.setTimeout(() => courier.classList.remove('courier-leaving'), 900);
      }
      burstParticles(origin.x, origin.y, 5);
    };
    if (!reducedMotion && typeof surface.animate === 'function') {
      const animation = surface.animate([
        { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(14deg)', opacity: .15 }
      ], { duration: 520, easing: 'cubic-bezier(.65,0,.85,.25)', fill: 'forwards' });
      animation.onfinish = finish;
    } else finish();
  }

  function deliverLetter(kind) {
    const letter = LETTERS[kind];
    if (!letter) return;
    $('#letterPostmark').textContent = kind === 'christmas' ? 'A CHRISTMAS LETTER · HAND-DELIVERED' : 'A NEW YEAR LETTER · HAND-DELIVERED';
    $('#letterDate').textContent = letter.date;
    $('#deliveryLetterTitle').textContent = letter.title;
    const body = $('#deliveryLetterBody');
    body.replaceChildren();
    letter.paragraphs.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      body.appendChild(p);
    });
    const signoff = $('#deliveryLetterSignoff');
    signoff.replaceChildren();
    const closing = document.createElement('p');
    closing.textContent = letter.signoff;
    signoff.appendChild(closing);
    const sheet = $('#letterSheet');
    sheet.scrollTop = 0;
    animateKeepableFromCourier($('#letterDialog'), sheet);
    notify(kind === 'christmas' ? 'Kelvin delivered your Christmas letter. 🎄' : 'Kelvin delivered your New Year letter. ✨');
  }

  function closeLetterDialog() {
    animateKeepableAway($('#letterDialog'), $('#letterSheet'));
  }

  function openPhotoDialog() {
    const memory = MEMORIES[currentMemory];
    $('#dialogPhoto').src = CONFIG.memoriesDirectory + memory.file;
    $('#dialogPhoto').alt = memory.alt;
    $('#dialogCaption').textContent = memory.title + ' — ' + memory.caption;
    animateKeepableFromCourier($('#photoDialog'), $('#photoDialog'));
    notify('Kelvin tossed a memory your way. ♡');
  }

  function closePhotoDialog() {
    animateKeepableAway($('#photoDialog'), $('#photoDialog'));
  }

  function tapCourier() {
    const courier = $('#roamingKelvin');
    if (courier) courier.classList.add('whispering');
    if (currentScene === 0) {
      tapKelvin();
    } else if (currentScene === 1) {
      const nextLetter = courier.dataset.nextLetter || 'christmas';
      deliverLetter(nextLetter);
      courier.dataset.nextLetter = nextLetter === 'christmas' ? 'newyear' : 'christmas';
    } else if (currentScene === 2) {
      openPhotoDialog();
    } else {
      notify(currentScene === 3 ? 'My longest letter is waiting just ahead. ❤️' : 'I am carrying every memory with me. Tap a letter or photograph and I will bring it to you. ♡');
    }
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
    $('#photoClose').addEventListener('click', closePhotoDialog);
    $('#photoDialog').addEventListener('click', (event) => { if (event.target === $('#photoDialog')) closePhotoDialog(); });
    $('#letterClose').addEventListener('click', closeLetterDialog);
    $('#letterDialog').addEventListener('click', (event) => { if (event.target === $('#letterDialog')) closeLetterDialog(); });
    $('[data-deliver-letter]').forEach((button) => button.addEventListener('click', () => deliverLetter(button.dataset.deliverLetter)));
    $('#roamingKelvin').addEventListener('click', tapCourier);
    $('#letterDialog').addEventListener('close', () => $('#roamingKelvin').classList.remove('courier-paused'));

    $('#letterDialog').addEventListener('cancel', (event) => { event.preventDefault(); closeLetterDialog(); });
    $('#photoDialog').addEventListener('cancel', (event) => { event.preventDefault(); closePhotoDialog(); });
    $('#photoDialog').addEventListener('close', () => $('#roamingKelvin').classList.remove('courier-paused'));
    $('#timeButton').addEventListener('click', () => {
      const response = $('#timeResponse');
      const open = response.hidden;
      response.hidden = !open;
      $('#timeButton').setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && $('#photoDialog').open) closePhotoDialog();
      if (event.key === 'Escape' && $('#letterDialog').open) closeLetterDialog();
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

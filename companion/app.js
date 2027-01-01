'use strict';

(() => {
  const YEAR = 2027;
  const TIME_ZONE = 'Asia/Manila';
  const DB_NAME = 'project-heartbound-365';
  const DB_VERSION = 1;
  const ENTRY_STORE = 'daily-entries';
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const MONTH_THEMES = ['little beginnings','warm discoveries','tiny blooms','fresh adventures','soft sunshine','slow and lovely moments','bright little joys','new perspectives','golden afternoons','cozy chapters','small wonders','a year of becoming'];
  const DAILY_WHISPERS = [
    'You do not have to make today extraordinary. Just notice one beautiful thing.',
    'A little progress, a good meal, and a moment of peace are more than enough.',
    'There is something lovely about collecting ordinary days.',
    'Take the day at your own pace. You are doing better than you think.',
    'Let today surprise you with something small and wonderful.',
    'You deserve the same gentleness you so easily give to other people.',
    'A little sunshine, a little water, and a little kindness for yourself.',
    'No need to rush through today. You are allowed to enjoy it.',
    'The smallest moments often become the ones we keep closest.',
    'Make room for one thing that makes you smile today.',
    'You do not need a perfect day to have a meaningful one.',
    'A soft reminder: you are allowed to rest, too.'
  ];
  const PHOTO_IDEAS = [
    'a tiny detail that made you smile','a color you kept noticing','something unexpectedly pretty','a little corner you would like to remember',
    'a sign, shape, or pattern that caught your eye','something that made an ordinary moment special','a lovely view from where you are',
    'a small thing that reminded you of home','something you have never noticed before','a texture or detail you found interesting',
    'a moment of sunshine','something cozy and comforting','a beautiful bit of nature','a tiny coincidence from today',
    'something that made you laugh','a detail you would usually walk past','a view worth pausing for','something you are proud of',
    'a little treat you enjoyed','a favorite object you used today','a place that felt peaceful','something that made you curious',
    'a new thing you tried','a lovely moment with someone','a detail that felt like a small reward','something soft, warm, or comforting',
    'a beautiful sky','a little piece of your routine','something that made you feel lucky','a happy surprise','one ordinary thing you are glad exists'
  ];
  const CAPTURE_SLOTS = [
    { id: 'adorable', title: 'Something adorable', icon: '🐻', prompt: 'A tiny thing that made you say “aww”.' },
    { id: 'interesting', title: 'Something interesting', icon: '🔎', prompt: 'A curious detail, new discovery, or unusual sight.' },
    { id: 'meal', title: 'Your favorite meal', icon: '🍓', prompt: 'A meal, snack, or little treat you enjoyed.' },
    { id: 'highlight', title: "Today's highlight", icon: '✨', prompt: 'The moment you would like to remember most.' },
    { id: 'place', title: 'A place you went', icon: '📍', prompt: 'Somewhere you visited, even if it was just around the corner.' }
  ];
  const CARE_TASKS = [
    { id: 'eat', icon: '🍽️', text: 'Have something nourishing to eat. Please do not skip your meals.' },
    { id: 'water', icon: '💧', text: 'Take a water break and refill when you need one.' },
    { id: 'stretch', icon: '🌷', text: 'Stretch, move, or take a little walk if you feel up to it.' },
    { id: 'eyes', icon: '🌙', text: 'Give your eyes and mind a little break from screens.' },
    { id: 'kindness', icon: '☀️', text: 'Do one kind little thing for yourself today.' },
    { id: 'tomorrow', icon: '🕯️', text: 'Make one tiny thing easier for tomorrow-you.' },
    { id: 'winddown', icon: '🧸', text: 'When evening comes, give yourself time to wind down and sleep.' },
    { id: 'kelvy', icon: '💗', text: 'Keep a tiny thought for your Kelvy in your heart today. ♡' }
  ];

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

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let dbPromise = null;
  let selectedDate = '';
  let todayKey = '';
  let selectedMonth = 0;
  let currentPage = 'today';
  let activeEntry = null;
  let saveTimer = 0;
  let midnightTimer = 0;
  let reminderTimer = 0;
  let toastTimer = 0;
  let courierMessageIndex = 0;
  let activeObjectUrls = [];
  let remindersEnabled = localStorage.getItem('hb-2027-reminders') === 'true';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function manilaParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(date);
    const values = {};
    parts.forEach((part) => { if (part.type !== 'literal') values[part.type] = part.value; });
    return { year: Number(values.year), month: Number(values.month), day: Number(values.day) };
  }

  function makeKey(year, month, day) {
    return String(year).padStart(4, '0') + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
  }

  function getTodayKey() {
    const p = manilaParts();
    if (p.year < YEAR) return makeKey(YEAR, 1, 1);
    if (p.year > YEAR) return makeKey(YEAR, 12, 31);
    return makeKey(p.year, p.month, p.day);
  }

  function parseKey(key) {
    const parts = key.split('-').map(Number);
    return { year: parts[0], month: parts[1], day: parts[2] };
  }

  function utcDate(key) {
    const p = parseKey(key);
    return new Date(Date.UTC(p.year, p.month - 1, p.day));
  }

  function dayOfYear(key) {
    return Math.floor((utcDate(key).getTime() - Date.UTC(YEAR, 0, 1)) / 86400000) + 1;
  }

  function formatDate(key, options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) {
    return new Intl.DateTimeFormat('en-PH', { ...options, timeZone: 'UTC' }).format(utcDate(key));
  }

  function isFutureDate(key) {
    return key > todayKey;
  }

  function dayPrompt(key, slotIndex) {
    const day = dayOfYear(key);
    const p = parseKey(key);
    const idea = PHOTO_IDEAS[(day - 1 + slotIndex * 7) % PHOTO_IDEAS.length];
    return MONTH_THEMES[p.month - 1] + ': look for ' + idea + '. (Day ' + String(day).padStart(3, '0') + ')';
  }

  function defaultEntry(key) {
    return {
      date: key, checks: {}, mood: '', journal: '', gratitude: '', kelvinNote: '',
      photos: {}, updatedAt: null
    };
  }

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('This browser does not support local diary storage.'));
        return;
      }
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(ENTRY_STORE)) db.createObjectStore(ENTRY_STORE, { keyPath: 'date' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not open the private diary.'));
    });
    return dbPromise;
  }

  async function dbGet(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ENTRY_STORE, 'readonly');
      const request = tx.objectStore(ENTRY_STORE).get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async function dbPut(entry) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ENTRY_STORE, 'readwrite');
      tx.objectStore(ENTRY_STORE).put(entry);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error('Could not save this day.'));
      tx.onabort = () => reject(tx.error || new Error('Saving was cancelled.'));
    });
  }

  async function dbGetAll() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(ENTRY_STORE, 'readonly');
      const request = tx.objectStore(ENTRY_STORE).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  function notify(message, duration = 2600) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), duration);
  }

  function burstHearts(x, y, amount = 8) {
    const layer = $('#heartsLayer');
    if (!layer || reducedMotion) return;
    const symbols = ['♡', '♥', '✧', '✦'];
    for (let i = 0; i < amount; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'float-heart';
      heart.textContent = symbols[i % symbols.length];
      heart.style.left = (x + Math.random() * 54 - 27) + 'px';
      heart.style.top = (y + Math.random() * 32 - 16) + 'px';
      heart.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      heart.style.setProperty('--time', (1.7 + Math.random() * 1.1) + 's');
      layer.appendChild(heart);
      heart.addEventListener('animationend', () => heart.remove(), { once: true });
    }
  }

  function markSaving(text) {
    const label = $('#saveState');
    if (label) label.textContent = text;
  }

  function hasContent(entry) {
    if (!entry) return false;
    const checks = Object.values(entry.checks || {}).some(Boolean);
    const photos = Object.keys(entry.photos || {}).length > 0;
    return checks || photos || Boolean(entry.journal || entry.gratitude || entry.kelvinNote || entry.mood);
  }

  async function loadDate(key) {
    selectedDate = key;
    activeEntry = defaultEntry(key);
    try {
      const saved = await dbGet(key);
      if (saved) activeEntry = { ...defaultEntry(key), ...saved };
      markSaving(isFutureDate(key) ? 'A LITTLE DAY AHEAD' : 'SAVED ON THIS DEVICE');
    } catch (error) {
      markSaving('STORAGE UNAVAILABLE');
      notify('I could not open the private diary. Try Safari or another supported browser.');
    }
    renderToday();
    renderCalendar();
    renderYearbook();
  }

  function clearObjectUrls() {
    activeObjectUrls.forEach((url) => URL.revokeObjectURL(url));
    activeObjectUrls = [];
  }

  function renderMissions() {
    const list = $('#missionList');
    list.replaceChildren();
    CARE_TASKS.forEach((task) => {
      const row = document.createElement('div');
      row.className = 'mission-item' + (activeEntry.checks[task.id] ? ' done' : '');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mission-check';
      button.textContent = activeEntry.checks[task.id] ? '✓' : '';
      button.setAttribute('aria-label', (activeEntry.checks[task.id] ? 'Uncheck ' : 'Complete ') + task.text);
      button.disabled = isFutureDate(selectedDate);
      const text = document.createElement('span');
      text.className = 'mission-text';
      text.textContent = task.text;
      const heart = document.createElement('span');
      heart.className = 'mission-heart';
      heart.textContent = task.icon;
      button.addEventListener('click', async () => {
        activeEntry.checks[task.id] = !activeEntry.checks[task.id];
        await saveActiveEntry();
        renderMissions();
      });
      row.append(button, text, heart);
      list.appendChild(row);
    });
    const completed = CARE_TASKS.filter((task) => activeEntry.checks[task.id]).length;
    $('#missionCounter').textContent = completed + ' / ' + CARE_TASKS.length;
  }

  function renderCaptures() {
    clearObjectUrls();
    const grid = $('#captureGrid');
    grid.replaceChildren();
    const future = isFutureDate(selectedDate);
    CAPTURE_SLOTS.forEach((slot, index) => {
      const saved = activeEntry.photos[slot.id];
      const card = document.createElement('article');
      card.className = 'capture-card';
      const imageArea = document.createElement('div');
      imageArea.className = 'capture-image';
      if (saved && saved.blob instanceof Blob) {
        const url = URL.createObjectURL(saved.blob);
        activeObjectUrls.push(url);
        const img = document.createElement('img');
        img.src = url;
        img.alt = slot.title + ' — your original photo';
        imageArea.appendChild(img);
      } else {
        const placeholder = document.createElement('div');
        placeholder.className = 'capture-placeholder';
        const icon = document.createElement('span');
        icon.textContent = slot.icon;
        const title = document.createElement('b');
        title.textContent = slot.title;
        const hint = document.createElement('small');
        hint.textContent = 'A real little moment, just as it was';
        placeholder.append(icon, title, hint);
        imageArea.appendChild(placeholder);
      }
      const info = document.createElement('div');
      info.className = 'capture-info';
      const title = document.createElement('b');
      title.textContent = slot.title;
      const prompt = document.createElement('p');
      prompt.textContent = dayPrompt(selectedDate, index);
      const actions = document.createElement('div');
      actions.className = 'capture-actions';
      const label = document.createElement('label');
      label.className = 'capture-pick';
      label.textContent = saved ? 'CHANGE PHOTO' : 'ADD A PHOTO +';
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.setAttribute('capture', 'environment');
      input.disabled = future;
      input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
          notify('Please choose an image file.');
          input.value = '';
          return;
        }
        if (file.size > 12 * 1024 * 1024) {
          notify('That photo is quite large. Please choose one under 12 MB.');
          input.value = '';
          return;
        }
        activeEntry.photos[slot.id] = {
          blob: file, name: file.name || slot.id, caption: saved ? (saved.caption || '') : '',
          type: file.type, updatedAt: new Date().toISOString()
        };
        await saveActiveEntry();
        renderCaptures();
        renderYearbook();
        notify('Your original photo is tucked into today. ♡');
      });
      label.appendChild(input);
      actions.appendChild(label);
      if (saved) {
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'capture-remove';
        remove.textContent = 'REMOVE';
        remove.disabled = future;
        remove.addEventListener('click', async () => {
          delete activeEntry.photos[slot.id];
          await saveActiveEntry();
          renderCaptures();
          renderYearbook();
          notify('Photo removed from this day.');
        });
        actions.appendChild(remove);
      }
      info.append(title, prompt, actions);
      card.append(imageArea, info);
      grid.appendChild(card);
    });
  }

  function renderMood() {
    $$('[data-mood]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.mood === activeEntry.mood));
      button.disabled = isFutureDate(selectedDate);
    });
  }

  function renderToday() {
    const p = parseKey(selectedDate);
    const day = dayOfYear(selectedDate);
    const isToday = selectedDate === todayKey;
    const future = isFutureDate(selectedDate);
    const hourParts = new Intl.DateTimeFormat('en-PH', { timeZone: TIME_ZONE, hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const hour = Number(hourParts.find((part) => part.type === 'hour')?.value || 12);
    const greeting = hour < 11 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    $('#todayHeading').textContent = (future ? 'A little day ahead, Lovey.' : isToday ? greeting + ', Lovey.' : 'A little look back, Lovey.');
    $('#todayDate').textContent = formatDate(selectedDate);
    $('#dayCounter').textContent = 'DAY ' + String(day).padStart(3, '0') + ' OF 365';
    $('#returnToday').hidden = isToday;
    $('#heroOverline').textContent = future ? 'A LITTLE PREVIEW OF WHAT IS WAITING' : MONTHS[p.month - 1].toUpperCase() + ' · ' + MONTH_THEMES[p.month - 1].toUpperCase();
    $('#dailyGreeting').innerHTML = future ? 'A lovely day<br><em>is waiting for you.</em>' : 'One little day.<br><em>A hundred lovely possibilities.</em>';
    $('#dailyWhisper').textContent = future
      ? 'This day has not arrived yet. Kelvin will bring its little missions when the day comes.'
      : DAILY_WHISPERS[(day - 1) % DAILY_WHISPERS.length];
    $('#monthMood').textContent = MONTHS[p.month - 1].toUpperCase() + ' · ' + MONTH_THEMES[p.month - 1].toUpperCase();
    $('#dayTag').textContent = 'DAY ' + String(day).padStart(3, '0');
    $('#yearProgress').textContent = day;
    $('#yearProgressBar').style.width = (day / 365 * 100).toFixed(3) + '%';
    $('#yearProgressNote').textContent = day === 1 ? 'The first page of a very lovely story.' : day === 365 ? 'You made it to the final page of 2027. ♡' : (365 - day) + ' little days still waiting to be discovered.';
    $('#journalText').value = activeEntry.journal || '';
    $('#gratitudeText').value = activeEntry.gratitude || '';
    $('#kelvinNote').value = activeEntry.kelvinNote || '';
    $('#journalText').disabled = future;
    $('#gratitudeText').disabled = future;
    $('#kelvinNote').disabled = future;
    $('#saveNoteButton').disabled = future;
    renderMood();
    renderMissions();
    renderCaptures();
    renderMonthStrip();
    const note = $('#futureNote');
    if (future && !note) {
      const banner = document.createElement('div');
      banner.id = 'futureNote';
      banner.className = 'year-note';
      banner.innerHTML = '<span>✧</span><p>This is a future date. You can look around, but its checklist and journal will open when the day arrives.</p>';
      $('#missionsSection').prepend(banner);
    } else if (!future && note) note.remove();
  }

  async function saveActiveEntry() {
    if (!activeEntry || isFutureDate(selectedDate)) return;
    activeEntry.updatedAt = new Date().toISOString();
    markSaving('SAVING…');
    try {
      await dbPut(activeEntry);
      calendarEntryCache.set(activeEntry.date, activeEntry);
      markSaving('SAVED ON THIS DEVICE');
      renderCalendar();
      const entries = await dbGetAll();
      const days = entries.filter(hasContent).length;
      $('#savedDays').textContent = String(days);
      renderYearbookFrom(entries);
    } catch (error) {
      markSaving('SAVE FAILED');
      notify('This entry could not be saved. Please export a backup when storage is working.');
    }
  }

  function queueSave() {
    markSaving('SAVING…');
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => saveActiveEntry(), 450);
  }

  function renderMonthStrip() {
    const strip = $('#monthStrip');
    strip.replaceChildren();
    MONTHS.forEach((month, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'month-mini' + (index + 1 === parseKey(selectedDate).month ? ' active' : '');
      const first = document.createElement('b');
      first.textContent = month.slice(0, 3);
      const small = document.createElement('small');
      small.textContent = 'MONTH ' + String(index + 1).padStart(2, '0');
      button.append(first, small);
      button.addEventListener('click', () => {
        selectedMonth = index;
        navigate('calendar');
        renderCalendar();
      });
      strip.appendChild(button);
    });
  }

  function renderCalendar() {
    const title = $('#calendarMonth');
    if (!title) return;
    const month = selectedMonth + 1;
    title.textContent = MONTHS[selectedMonth] + ' ' + YEAR;
    $('#calendarMonthNote').textContent = MONTH_THEMES[selectedMonth];
    const grid = $('#calendarGrid');
    grid.replaceChildren();
    const firstWeekday = new Date(Date.UTC(YEAR, selectedMonth, 1)).getUTCDay();
    const numberOfDays = new Date(Date.UTC(YEAR, selectedMonth + 1, 0)).getUTCDate();
    for (let blank = 0; blank < firstWeekday; blank += 1) {
      const empty = document.createElement('span');
      empty.className = 'calendar-empty';
      grid.appendChild(empty);
    }
    for (let day = 1; day <= numberOfDays; day += 1) {
      const key = makeKey(YEAR, month, day);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'calendar-day';
      button.textContent = String(day);
      if (key === todayKey) button.classList.add('today');
      if (key === selectedDate) button.classList.add('selected');
      const entry = calendarEntryCache.get(key);
      if (entry && hasContent(entry)) button.classList.add('has-entry');
      button.disabled = false;
      button.setAttribute('aria-label', formatDate(key) + (isFutureDate(key) ? ', coming soon' : ''));
      button.addEventListener('click', async () => {
        await loadDate(key);
        navigate('today');
      });
      grid.appendChild(button);
    }
    $('#previousMonth').disabled = selectedMonth <= 0;
    $('#nextMonth').disabled = selectedMonth >= 11;
    $('#selectedDayTitle').textContent = formatDate(selectedDate, { month: 'long', day: 'numeric', year: 'numeric' });
    $('#selectedDayDescription').textContent = isFutureDate(selectedDate) ? 'This day is still ahead. Its little missions will appear when it arrives.' : hasContent(activeEntry) ? 'A day with a few things saved. Come back whenever you like.' : 'Start wherever you are. Every day is worth keeping.';
  }

  const calendarEntryCache = new Map();

  async function refreshEntryCache() {
    try {
      const entries = await dbGetAll();
      calendarEntryCache.clear();
      entries.forEach((entry) => calendarEntryCache.set(entry.date, entry));
      $('#savedDays').textContent = String(entries.filter(hasContent).length);
      renderCalendar();
      renderYearbookFrom(entries);
    } catch (error) {
      // The daily editor shows the storage error separately.
    }
  }

  function renderYearbookFrom(entries) {
    const saved = entries.filter(hasContent);
    let photoCount = 0;
    let noteCount = 0;
    saved.forEach((entry) => {
      photoCount += Object.keys(entry.photos || {}).length;
      if (entry.journal || entry.gratitude || entry.kelvinNote) noteCount += 1;
    });
    $('#yearbookDays').textContent = String(saved.length);
    $('#yearbookPhotos').textContent = String(photoCount);
    $('#yearbookNotes').textContent = String(noteCount);
  }

  async function renderYearbook() {
    try { renderYearbookFrom(await dbGetAll()); } catch (error) { /* show storage state on the daily screen */ }
  }

  function renderMemoryGallery() {
    const gallery = $('#memoryGallery');
    gallery.replaceChildren();
    MEMORIES.forEach((memory, index) => {
      const card = document.createElement('article');
      card.className = 'memory-card';
      const image = document.createElement('img');
      image.src = './assets/photos/' + memory.file;
      image.alt = memory.alt;
      image.loading = 'lazy';
      image.decoding = 'async';
      const copy = document.createElement('div');
      copy.className = 'memory-card-copy';
      const category = document.createElement('span');
      category.textContent = memory.category;
      const title = document.createElement('h3');
      title.textContent = memory.title;
      const caption = document.createElement('p');
      caption.textContent = memory.caption;
      const deliver = document.createElement('button');
      deliver.type = 'button';
      deliver.className = 'memory-deliver';
      deliver.textContent = 'KELVY, BRING THIS MEMORY ↗';
      deliver.addEventListener('click', () => deliverMemory(memory));
      copy.append(category, title, caption, deliver);
      card.append(image, copy);
      gallery.appendChild(card);
    });
  }

  function navigate(page) {
    if (typeof page !== 'string') return;
    if (!$('#page-' + page)) return;
    currentPage = page;
    $$('.page').forEach((section) => {
      const active = section.dataset.page === page;
      section.classList.toggle('active', active);
      section.hidden = !active;
    });
    $$('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.tab === page));
    if (page === 'calendar') renderCalendar();
    if (page === 'yearbook') renderYearbook();
    if (page === 'memories') renderMemoryGallery();
    if (page === 'today') renderToday();
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function courierOrigin() {
    const courier = $('#roamingKelvin');
    const rect = courier.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function animateFromCourier(dialog, surface) {
    const origin = courierOrigin();
    const courier = $('#roamingKelvin');
    courier.classList.add('paused');
    dialog.showModal();
    requestAnimationFrame(() => {
      const rect = surface.getBoundingClientRect();
      const dx = origin.x - (rect.left + rect.width / 2);
      const dy = origin.y - (rect.top + rect.height / 2);
      if (!reducedMotion && surface.animate) {
        surface.animate([
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(-14deg)', opacity: .4 },
          { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }
        ], { duration: 680, easing: 'cubic-bezier(.16,.82,.2,1)', fill: 'both' });
      }
      burstHearts(origin.x, origin.y, 7);
    });
  }

  function animateBack(dialog, surface) {
    if (!dialog.open) return;
    const origin = courierOrigin();
    const rect = surface.getBoundingClientRect();
    const dx = origin.x - (rect.left + rect.width / 2);
    const dy = origin.y - (rect.top + rect.height / 2);
    const finish = () => {
      dialog.close();
      $('#roamingKelvin').classList.remove('paused');
      burstHearts(origin.x, origin.y, 4);
    };
    if (!reducedMotion && surface.animate) {
      const animation = surface.animate([
        { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.12) rotate(13deg)', opacity: .15 }
      ], { duration: 510, easing: 'cubic-bezier(.65,0,.85,.25)', fill: 'forwards' });
      animation.onfinish = finish;
    } else finish();
  }

  function deliverLetter(kind) {
    const letter = LETTERS[kind];
    if (!letter) return;
    $('#letterPostmark').textContent = kind === 'christmas' ? 'A CHRISTMAS LETTER · HAND-DELIVERED' : 'A NEW YEAR LETTER · HAND-DELIVERED';
    $('#letterDate').textContent = letter.date;
    $('#letterTitle').textContent = letter.title;
    const body = $('#letterBody');
    body.replaceChildren();
    letter.paragraphs.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      body.appendChild(p);
    });
    const signoff = $('#letterSignoff');
    signoff.textContent = letter.signoff;
    $('#letterSheet').scrollTop = 0;
    animateFromCourier($('#letterDialog'), $('#letterSheet'));
  }

  function closeLetter() { animateBack($('#letterDialog'), $('#letterSheet')); }

  function deliverMemory(memory) {
    $('#deliveredPhoto').src = './assets/photos/' + memory.file;
    $('#deliveredPhoto').alt = memory.alt;
    $('#deliveredCaption').textContent = memory.title + ' — ' + memory.caption;
    animateFromCourier($('#photoDialog'), $('#deliveredPhoto'));
  }

  function closePhoto() { animateBack($('#photoDialog'), $('#deliveredPhoto')); }

  function courierVisit() {
    const messages = [
      ['Psst, Lovey!', 'Have you had something to eat and a little water today? I am looking out for you. ♡'],
      ['Tiny reminder!', 'You do not have to do everything today. One little thing at a time, okay?'],
      ['I brought a camera!', 'Want to save one lovely little moment from today?'],
      ['A message from Kelvy', 'Keep a tiny corner of your heart warm for me. I am cheering for you. ♥'],
      ['Time to rest?', 'If it is getting late, let your shoulders relax and get some good rest.'],
      ['Just checking in', 'I hope something made you smile today. If not, tomorrow gets another try. ♡']
    ];
    const message = messages[courierMessageIndex % messages.length];
    courierMessageIndex += 1;
    $('#courierTitle').textContent = message[0];
    $('#courierMessage').textContent = message[1];
    animateFromCourier($('#courierDialog'), $('#courierDialog').querySelector('.courier-dialog-kelvin'));
  }

  function closeCourier() {
    $('#courierDialog').close();
    $('#roamingKelvin').classList.remove('paused');
  }

  function bindCaptureAction(action) {
    if (action === 'water') {
      closeCourier();
      notify('Water break, Lovey. A little sip counts. 💧');
    } else if (action === 'photos') {
      closeCourier();
      navigate('today');
      $('#missionsSection').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    } else if (action === 'letters') {
      closeCourier();
      navigate('keepsakes');
    } else closeCourier();
  }

  function renderMonthStrip() {
    const strip = $('#monthStrip');
    strip.replaceChildren();
    MONTHS.forEach((month, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'month-mini' + (index + 1 === parseKey(selectedDate).month ? ' active' : '');
      const label = document.createElement('b');
      label.textContent = month.slice(0, 3);
      const note = document.createElement('small');
      note.textContent = 'MONTH ' + String(index + 1).padStart(2, '0');
      button.append(label, note);
      button.addEventListener('click', () => { selectedMonth = index; navigate('calendar'); });
      strip.appendChild(button);
    });
  }

  async function saveJournalFields() {
    if (isFutureDate(selectedDate)) return;
    activeEntry.journal = $('#journalText').value;
    activeEntry.gratitude = $('#gratitudeText').value;
    activeEntry.kelvinNote = $('#kelvinNote').value;
    queueSave();
  }

  function bindEvents() {
    $$('.nav-item').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.tab)));
    $$('[data-open-page]').forEach((button) => button.addEventListener('click', () => navigate(button.dataset.openPage)));

    $$('[data-mood]').forEach((button) => button.addEventListener('click', async () => {
      if (isFutureDate(selectedDate)) return;
      activeEntry.mood = button.dataset.mood;
      renderMood();
      await saveActiveEntry();
    }));

    ['journalText','gratitudeText','kelvinNote'].forEach((id) => $('#' + id).addEventListener('input', saveJournalFields));
    $('#saveNoteButton').addEventListener('click', async () => {
      await saveJournalFields();
      await saveActiveEntry();
      notify('A little note, safely tucked away. ♡');
    });

    $('#previousMonth').addEventListener('click', () => {
      if (selectedMonth > 0) { selectedMonth -= 1; renderCalendar(); }
    });
    $('#nextMonth').addEventListener('click', () => {
      if (selectedMonth < 11) { selectedMonth += 1; renderCalendar(); }
    });
    $('#openSelectedDay').addEventListener('click', () => navigate('today'));
    $('#returnToday').addEventListener('click', async () => {
      selectedMonth = parseKey(todayKey).month - 1;
      await loadDate(todayKey);
      navigate('today');
    });

    $('#replayIntro').addEventListener('click', showIntro);
    $('#beginButton').addEventListener('click', enterApp);
    $('#skipIntro').addEventListener('click', enterApp);

    $('#roamingKelvin').addEventListener('click', () => {
      if ($('#letterDialog').open || $('#photoDialog').open || $('#courierDialog').open) return;
      courierVisit();
    });
    $('#courierClose').addEventListener('click', closeCourier);
    $('#courierDialog').addEventListener('click', (event) => { if (event.target === $('#courierDialog')) closeCourier(); });
    $('#courierDialog').addEventListener('cancel', (event) => { event.preventDefault(); closeCourier(); });
    $$('[data-courier-action]').forEach((button) => button.addEventListener('click', () => bindCaptureAction(button.dataset.courierAction)));

    $$('[data-letter]').forEach((button) => button.addEventListener('click', () => deliverLetter(button.dataset.letter)));
    $('#letterClose').addEventListener('click', closeLetter);
    $('#letterDialog').addEventListener('click', (event) => { if (event.target === $('#letterDialog')) closeLetter(); });
    $('#letterDialog').addEventListener('cancel', (event) => { event.preventDefault(); closeLetter(); });
    $('#letterDialog').addEventListener('close', () => $('#roamingKelvin').classList.remove('paused'));

    $('#photoClose').addEventListener('click', closePhoto);
    $('#photoDialog').addEventListener('click', (event) => { if (event.target === $('#photoDialog')) closePhoto(); });
    $('#photoDialog').addEventListener('cancel', (event) => { event.preventDefault(); closePhoto(); });
    $('#photoDialog').addEventListener('close', () => $('#roamingKelvin').classList.remove('paused'));

    $('#reminderToggle').setAttribute('aria-pressed', String(remindersEnabled));
    $('#reminderToggle').querySelector('b').textContent = remindersEnabled ? 'ON' : 'OFF';
    $('#reminderToggle').addEventListener('click', () => {
      remindersEnabled = !remindersEnabled;
      localStorage.setItem('hb-2027-reminders', String(remindersEnabled));
      updateReminderToggle();
      if (remindersEnabled) {
        notify('Kelvin will send gentle pop-ins while the companion is open. ♡');
        scheduleReminder();
      } else {
        window.clearTimeout(reminderTimer);
        notify('Gentle pop-ins are paused.');
      }
    });

    $('#exportBackup').addEventListener('click', exportBackup);
    $('#importBackup').addEventListener('change', importBackup);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') refreshTodayDate();
      if (document.visibilityState === 'hidden') window.clearTimeout(reminderTimer);
      else scheduleReminder();
    });
    window.addEventListener('focus', refreshTodayDate);
    window.addEventListener('resize', () => {
      // The roaming character uses CSS viewport coordinates and adapts automatically.
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if ($('#letterDialog').open) closeLetter();
        if ($('#photoDialog').open) closePhoto();
        if ($('#courierDialog').open) closeCourier();
      }
    });
  }

  function updateReminderToggle() {
    const toggle = $('#reminderToggle');
    toggle.setAttribute('aria-pressed', String(remindersEnabled));
    toggle.querySelector('b').textContent = remindersEnabled ? 'ON' : 'OFF';
  }

  function scheduleReminder() {
    window.clearTimeout(reminderTimer);
    if (!remindersEnabled || document.visibilityState !== 'visible') return;
    reminderTimer = window.setTimeout(() => {
      if (!remindersEnabled || document.visibilityState !== 'visible') return;
      const prompts = [
        'A tiny water break, Lovey. 💧',
        'Have you had something nourishing to eat? 🍓',
        'Unclench your shoulders and stretch a little. 🌷',
        'A little screen break might feel nice. ♡',
        'When you are ready, start winding down for a restful night. 🌙'
      ];
      const hour = Number(new Intl.DateTimeFormat('en-PH', { timeZone: TIME_ZONE, hour: '2-digit', hourCycle: 'h23' }).format(new Date()));
      const index = hour < 11 ? 0 : hour < 14 ? 1 : hour < 18 ? 2 : hour < 21 ? 3 : 4;
      notify(prompts[index], 5000);
      scheduleReminder();
    }, 45 * 60 * 1000);
  }

  function showIntro() {
    $('#appShell').hidden = true;
    $('#roamingKelvin').hidden = true;
    $('#rocketIntro').hidden = false;
    const rocket = $('#introRocket');
    rocket.style.animation = 'none';
    void rocket.offsetWidth;
    rocket.style.animation = '';
  }

  function enterApp() {
    $('#rocketIntro').hidden = true;
    $('#appShell').hidden = false;
    $('#roamingKelvin').hidden = false;
    localStorage.setItem('hb-2027-intro-seen', 'true');
    burstHearts(window.innerWidth * .5, window.innerHeight * .5, 13);
    refreshTodayDate();
    scheduleReminder();
  }

  async function refreshTodayDate() {
    const fresh = getTodayKey();
    if (fresh !== todayKey) {
      const previous = todayKey;
      todayKey = fresh;
      if (!selectedDate || selectedDate === previous) {
        selectedDate = fresh;
        selectedMonth = parseKey(fresh).month - 1;
        await loadDate(fresh);
        notify('A brand-new day in your orbit. Good morning, Lovey. ♡', 3600);
      }
      scheduleMidnight();
    } else if (!todayKey) {
      todayKey = fresh;
      selectedDate = fresh;
      selectedMonth = parseKey(fresh).month - 1;
      await loadDate(fresh);
      scheduleMidnight();
    } else {
      renderToday();
      scheduleMidnight();
    }
  }

  function scheduleMidnight() {
    window.clearTimeout(midnightTimer);
    const p = manilaParts();
    const nextManilaMidnightUtc = Date.UTC(p.year, p.month - 1, p.day + 1) - (8 * 60 * 60 * 1000);
    const delay = Math.max(1000, nextManilaMidnightUtc - Date.now() + 700);
    midnightTimer = window.setTimeout(async () => {
      const previous = todayKey;
      todayKey = getTodayKey();
      if (selectedDate === previous || !selectedDate) {
        selectedDate = todayKey;
        selectedMonth = parseKey(todayKey).month - 1;
        await loadDate(todayKey);
        notify('A brand-new day in your orbit. Good morning, Lovey. ♡', 3600);
      } else {
        renderCalendar();
      }
      scheduleMidnight();
    }, delay);
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    const match = parts[0].match(/:(.*?);/);
    const mime = match ? match[1] : 'application/octet-stream';
    const binary = atob(parts[1]);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  async function exportBackup() {
    const button = $('#exportBackup');
    button.disabled = true;
    $('#backupStatus').textContent = 'Gathering your saved days and original photographs…';
    try {
      const entries = await dbGetAll();
      const serializable = [];
      for (const entry of entries) {
        const photos = {};
        for (const [slot, photo] of Object.entries(entry.photos || {})) {
          photos[slot] = {
            dataUrl: await blobToDataUrl(photo.blob),
            name: photo.name || slot,
            caption: photo.caption || '',
            type: photo.type || (photo.blob && photo.blob.type) || 'image/jpeg'
          };
        }
        serializable.push({ ...entry, photos });
      }
      const backup = {
        format: 'project-heartbound-365-backup',
        version: 1, year: YEAR, timeZone: TIME_ZONE,
        exportedAt: new Date().toISOString(), entries: serializable
      };
      const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Heartbound-2027-My-Memories-Backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      $('#backupStatus').textContent = entries.length + ' saved day(s) exported. Keep this file somewhere safe.';
    } catch (error) {
      $('#backupStatus').textContent = 'Backup could not be created. Try fewer or smaller photos.';
    } finally {
      button.disabled = false;
    }
  }

  async function importBackup(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    $('#backupStatus').textContent = 'Reading your backup…';
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.format !== 'project-heartbound-365-backup' || parsed.year !== YEAR || !Array.isArray(parsed.entries)) {
        throw new Error('This is not a Heartbound 2027 backup.');
      }
      const existing = await dbGetAll();
      const merged = new Map(existing.map((entry) => [entry.date, entry]));
      parsed.entries.forEach((entry) => {
        if (!/^2027-\d{2}-\d{2}$/.test(entry.date)) return;
        const photos = {};
        Object.entries(entry.photos || {}).forEach(([slot, photo]) => {
          if (photo && photo.dataUrl) photos[slot] = {
            blob: dataUrlToBlob(photo.dataUrl), name: photo.name || slot,
            caption: photo.caption || '', type: photo.type || 'image/jpeg'
          };
          else if (photo && photo.blob instanceof Blob) photos[slot] = photo;
        });
        merged.set(entry.date, { ...defaultEntry(entry.date), ...entry, photos });
      });
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(ENTRY_STORE, 'readwrite');
        const store = tx.objectStore(ENTRY_STORE);
        merged.forEach((entry) => store.put(entry));
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
      await refreshEntryCache();
      await loadDate(selectedDate || todayKey);
      $('#backupStatus').textContent = 'Your backup has been restored. Your saved days and original photos are back. ♡';
    } catch (error) {
      $('#backupStatus').textContent = 'That backup could not be restored. Please choose a valid Heartbound backup.';
    } finally {
      event.target.value = '';
    }
  }

  async function initialize() {
    todayKey = getTodayKey();
    selectedDate = todayKey;
    selectedMonth = parseKey(todayKey).month - 1;
    activeEntry = defaultEntry(todayKey);
    try {
      await openDB();
      await refreshEntryCache();
      await loadDate(todayKey);
    } catch (error) {
      markSaving('PRIVATE STORAGE UNAVAILABLE');
      notify('Please open Heartbound in a recent version of Safari or Chrome to keep your diary.');
    }
    renderMemoryGallery();
    renderMonthStrip();
    bindEvents();
    updateReminderToggle();
    const seen = localStorage.getItem('hb-2027-intro-seen') === 'true';
    if (seen) {
      $('#rocketIntro').hidden = true;
      $('#appShell').hidden = false;
      $('#roamingKelvin').hidden = false;
    } else {
      $('#rocketIntro').hidden = false;
      $('#appShell').hidden = true;
      $('#roamingKelvin').hidden = true;
    }
    scheduleMidnight();
    scheduleReminder();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' })
          .catch(() => notify('The companion is ready online. Offline caching is unavailable in this browser.'));
      }, { once: true });
    }
  }

  initialize();
})();

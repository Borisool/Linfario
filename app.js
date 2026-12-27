(() => {
  'use strict';

  const PLANTS = window.LINFARIO_PLANTS;
  const STORAGE_KEY = 'linfario.v2';
  // Data saved under the app's previous name
  const OLD_KEY = 'bloomerang.v2';
  const LEGACY_KEY = 'bloomerang.plant.v1'; // single-plant version
  const MS_PER_DAY = 86400000;
  const SCAN_INTERVAL_MS = 120;
  const GUIDES = window.LINFARIO_GUIDES;
  const STATE_LABELS = { ok: 'Ok', presto: 'Presto', sete: 'Sete' };

  const $ = (id) => document.getElementById(id);
  const el = {
    body: document.body,
    coldBanner: $('cold-banner'),
    coldText: $('cold-text'),
    tabs: [$('tab-btn-plant'), $('tab-btn-guide')],
    panels: [$('panel-plant'), $('panel-guide')],
    locIndoor: $('loc-btn-indoor'),
    locOutdoor: $('loc-btn-outdoor'),
    statusLabel: $('status-label'),
    plantName: $('plant-name'),
    character: $('plant-character'),
    species: $('plant-species'),
    light: $('plant-light'),
    interval: $('plant-interval'),
    waterPercent: $('water-percent'),
    waterCountdown: $('water-countdown'),
    waterTrack: $('water-track'),
    waterFill: $('water-fill'),
    lastWatered: $('last-watered'),
    phrase: $('phrase'),
    waterBtn: $('water-btn'),
    editBtn: $('edit-btn'),
    guideEyebrow: $('guide-eyebrow'),
    guideWater: $('guide-water'),
    guideLight: $('guide-light'),
    guideTemp: $('guide-temp'),
    guideCare: $('guide-care'),
    guideMore: $('guide-more'),
    accordion: $('accordion-template'),
    toast: $('toast'),
    menuBtn: $('menu-btn'),
    menu: $('menu'),
    plantList: $('plant-list'),
    previewBtns: $('preview-btns'),
    installBtn: $('install-btn'),
    edit: $('edit-modal'),
    editForm: $('edit-form'),
    editName: $('edit-name'),
    editPhrases: { ok: $('edit-phrase-ok'), presto: $('edit-phrase-presto'), sete: $('edit-phrase-sete') },
    fixedSpecies: $('fixed-species'),
    fixedCharacter: $('fixed-character'),
    fixedWater: $('fixed-water'),
    scanBtn: $('scan-btn'),
    scanner: $('scanner'),
    scanVideo: $('scan-video'),
    scanMsg: $('scan-msg'),
  };

  /* ---------- Dates ---------- */

  // Local calendar day as "YYYY-MM-DD", so time zones and DST never shift the count
  function dayKey(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function parseDay(key) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
    return match ? Date.UTC(+match[1], +match[2] - 1, +match[3]) : NaN;
  }

  function daysSince(key) {
    const diff = Math.round((parseDay(dayKey()) - parseDay(key)) / MS_PER_DAY);
    return Number.isFinite(diff) ? Math.max(0, diff) : 0;
  }

  /* ---------- Storage ---------- */

  function readJson(key) {
    try {
      const value = JSON.parse(window.localStorage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch {
      return null;
    }
  }

  // Same data, with the plant ids moved to the new name
  function readOldStore() {
    const old = readJson(OLD_KEY);
    if (!old) return null;
    const rename = (id) => String(id).replace(/^bloomerang:/, 'linfario:');
    const renameKeys = (map) => Object.fromEntries(Object.entries(map || {}).map(([id, value]) => [rename(id), value]));
    return {
      active: rename(old.active),
      watered: renameKeys(old.watered),
      rotation: renameKeys(old.rotation),
      outdoor: renameKeys(old.outdoor),
      custom: renameKeys(old.custom),
    };
  }

  function loadStore() {
    const saved = readJson(STORAGE_KEY) || readOldStore() || {};
    const data = {
      active: findPlant(saved.active) ? saved.active : PLANTS[0].id,
      watered: { ...saved.watered },
      rotation: { ...saved.rotation },
      outdoor: { ...saved.outdoor }, // id -> true
      custom: { ...saved.custom }, // id -> { name, phrases: { ok, presto, sete } }
    };
    if (!saved.watered) {
      const legacy = readJson(LEGACY_KEY);
      if (legacy && Number.isFinite(parseDay(legacy.lastWateredDate))) {
        data.watered['linfario:ficus:saggio'] = legacy.lastWateredDate;
      }
    }
    return data;
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Private mode or full storage: the app keeps working until it is closed
    }
  }

  /* ---------- Plants ---------- */

  function findPlant(id) {
    return PLANTS.find((p) => p.id === id);
  }

  function guideOf(p) {
    return GUIDES[p.id.split(':')[1]];
  }

  function nameOf(p) {
    return (store.custom[p.id] && store.custom[p.id].name) || p.nomePianta;
  }

  function customPhrase(p, state) {
    const custom = store.custom[p.id];
    return (custom && custom.phrases && custom.phrases[state]) || '';
  }

  // Outdoors the soil dries faster in the warm months and slower in winter
  function intervalOf(p) {
    if (!store.outdoor[p.id]) return { days: p.intervalloGiorni, season: '' };
    const month = new Date().getMonth(); // 0 = January
    let factor = 1.15;
    let season = 'mesi freddi';
    if (month >= 4 && month <= 8) {
      factor = 0.6;
      season = 'mesi caldi';
    } else if (month === 2 || month === 3 || month === 9) {
      factor = 0.85;
      season = 'mezza stagione';
    }
    return { days: Math.round(p.intervalloGiorni * factor), season };
  }

  function computeStatus(p) {
    const interval = intervalOf(p).days;
    const elapsed = daysSince(store.watered[p.id] || dayKey());
    const remaining = interval - elapsed;
    let state = 'ok';
    if (remaining <= 0) state = 'sete';
    else if (remaining <= p.sogliaPresto) state = 'presto';
    return { state, elapsed, remaining, interval };
  }

  // Made-up days matching the state picked in the menu; nothing is saved
  function previewStatus(p, state) {
    const interval = intervalOf(p).days;
    const remaining = { ok: interval, presto: p.sogliaPresto, sete: -1 }[state];
    return { state, remaining, elapsed: interval - remaining, interval };
  }

  function pluralDays(n) {
    return n === 1 ? '1 giorno' : `${n} giorni`;
  }

  function formatCountdown(remaining) {
    if (remaining === 0) return 'da annaffiare oggi';
    return remaining > 0 ? `tra ${pluralDays(remaining)}` : `in ritardo di ${pluralDays(-remaining)}`;
  }

  function formatElapsed(elapsed) {
    if (elapsed === 0) return 'oggi';
    return elapsed === 1 ? 'ieri' : `${elapsed} giorni fa`;
  }

  // Walks through the phrases in order, so none repeats before all have been shown
  function nextPhrase(p, kind) {
    const key = `${p.id}:${kind}`;
    const list = p.frasi[kind];
    const last = store.rotation[key];
    const index = Number.isInteger(last) ? (last + 1) % list.length : 0;
    store.rotation[key] = index;
    saveStore();
    return list[index];
  }

  /* ---------- Rendering ---------- */

  const store = loadStore();
  let plant = findPlant(store.active);
  let preview = null; // state forced from the menu, or null for the real one
  let phraseKey = '';
  let renderedDay = '';

  function phraseKeyFor(state) {
    return `${plant.id}:${state}:${customPhrase(plant, state)}`;
  }

  let toastTimer = 0;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.toast.classList.remove('visible'), 2600);
  }

  function render() {
    const status = preview ? previewStatus(plant, preview) : computeStatus(plant);
    const { state, remaining, elapsed, interval } = status;
    const { season } = intervalOf(plant);
    const outdoor = Boolean(store.outdoor[plant.id]);
    const guide = guideOf(plant);
    const name = nameOf(plant);

    el.body.dataset.state = state;
    const root = document.documentElement.style;
    root.setProperty('--char', plant.colori.ok);
    root.setProperty('--phrase-bg', plant.colori[state]);
    root.setProperty('--phrase-text', plant.colori.testo);
    root.setProperty('--phrase-accent', plant.colori.accento);
    syncBrowserBar();

    el.locIndoor.setAttribute('aria-pressed', String(!outdoor));
    el.locOutdoor.setAttribute('aria-pressed', String(outdoor));
    el.coldBanner.hidden = !outdoor;
    el.coldText.textContent = `Occhio al freddo: sotto i ${guide.freddo}°C portala dentro.`;

    el.statusLabel.textContent = STATE_LABELS[state] + (preview ? ' (prova)' : '');
    el.plantName.textContent = name;
    el.character.textContent = `«${plant.nomeCarattere}»`;
    el.species.textContent = plant.nomePianta;
    el.light.textContent = guide.luceBreve;
    el.interval.textContent = `Ogni ${pluralDays(interval)}`;
    document.title = `${name} · Linfario`;

    const percent = Math.max(0, Math.min(100, Math.round((remaining / interval) * 100)));
    const countdown = formatCountdown(remaining);
    el.waterPercent.textContent = `${percent}%`;
    el.waterCountdown.textContent = countdown;
    el.waterFill.style.width = `${percent}%`;
    el.waterTrack.setAttribute('aria-valuenow', String(percent));
    el.waterTrack.setAttribute('aria-valuetext', `${percent}%, ${countdown}`);
    el.lastWatered.textContent = `Ultima annaffiatura: ${formatElapsed(elapsed)}`;

    const key = phraseKeyFor(state);
    if (key !== phraseKey) {
      phraseKey = key;
      el.phrase.textContent = customPhrase(plant, state) || nextPhrase(plant, state);
    }

    const when = season ? `ogni ${pluralDays(interval)}, ${season}` : `ogni ${pluralDays(interval)}`;
    el.guideEyebrow.textContent = `Scheda · ${plant.nomePianta}`;
    el.guideWater.textContent = `${when} (${guide.acqua})`;
    el.guideLight.textContent = guide.luce;
    el.guideTemp.textContent = guide.temperatura;
    el.guideCare.textContent = guide.difficolta;
    renderAccordions(guide);

    renderMenu();
    renderedDay = dayKey();
  }

  // The browser's own bar follows the page background
  function syncBrowserBar() {
    const probe = document.createElement('i');
    probe.style.backgroundColor = 'var(--bg)';
    el.body.append(probe);
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = color;
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncBrowserBar);

  let shownGuide = null;
  function renderAccordions(guide) {
    if (guide === shownGuide) return; // keep the open ones open
    shownGuide = guide;
    el.guideMore.replaceChildren(
      ...guide.approfondimenti.map(([title, text]) => {
        const item = el.accordion.content.cloneNode(true);
        item.querySelector('summary span').textContent = title;
        item.querySelector('.accordion-body').textContent = text;
        return item;
      })
    );
  }

  function renderMenu() {
    for (const item of el.plantList.children) {
      const p = findPlant(item.dataset.id);
      const { state } = computeStatus(p);
      item.setAttribute('aria-pressed', String(p === plant));
      item.querySelector('.plant-item-state').textContent = state === 'ok' ? '' : STATE_LABELS[state];
      item.querySelector('.swatch').style.backgroundColor = p.colori[state];
      item.querySelector('.plant-item-text').firstChild.textContent = nameOf(p);
    }
    for (const btn of el.previewBtns.children) {
      btn.setAttribute('aria-pressed', String(btn.dataset.preview === (preview || '')));
    }
  }

  function buildMenu() {
    // Grouped by species, so the three Ficus stay together
    const sorted = [...PLANTS].sort((a, b) => a.nomePianta.localeCompare(b.nomePianta, 'it'));
    for (const p of sorted) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'plant-item';
      item.dataset.id = p.id;

      const swatch = document.createElement('span');
      swatch.className = 'swatch';
      swatch.style.borderColor = p.colori.accento;

      const text = document.createElement('span');
      text.className = 'plant-item-text';
      for (const value of [p.nomePianta, p.nomeCarattere]) {
        const line = document.createElement('span');
        line.textContent = value;
        text.append(line);
      }

      // Next to the name, only when the plant needs attention
      const state = document.createElement('span');
      state.className = 'plant-item-state';
      text.firstChild.after(' ', state);

      item.append(swatch, text);
      item.addEventListener('click', () => {
        selectPlant(p.id);
        el.menu.close();
      });
      el.plantList.append(item);
    }
  }

  function selectPlant(id) {
    plant = findPlant(id);
    store.active = id;
    // A plant seen for the first time starts counting from today
    if (!store.watered[id]) store.watered[id] = dayKey();
    saveStore();
    render();
  }

  function water() {
    preview = null;
    store.watered[plant.id] = dayKey();
    saveStore();
    phraseKey = phraseKeyFor('ok'); // keep the thank-you phrase instead of an "ok" one
    render();
    el.phrase.textContent = nextPhrase(plant, 'innaffiata');
    if (navigator.vibrate) navigator.vibrate(20);
    showToast(`${nameOf(plant)}: timer azzerato.`);
  }

  function setOutdoor(outdoor) {
    if (outdoor) store.outdoor[plant.id] = true;
    else delete store.outdoor[plant.id];
    saveStore();
    render();
  }

  function openEdit() {
    const custom = store.custom[plant.id] || {};
    el.fixedSpecies.textContent = plant.nomePianta;
    el.fixedCharacter.textContent = plant.nomeCarattere;
    el.fixedWater.textContent = `ogni ${pluralDays(intervalOf(plant).days)}`;
    el.editName.value = custom.name || '';
    el.editName.placeholder = plant.nomePianta;
    for (const [state, input] of Object.entries(el.editPhrases)) {
      input.value = customPhrase(plant, state);
    }
    el.edit.showModal();
  }

  function saveEdit(event) {
    event.preventDefault();
    const clean = (input) => input.value.trim().replace(/\s+/g, ' ');
    const phrases = {};
    for (const [state, input] of Object.entries(el.editPhrases)) {
      if (clean(input)) phrases[state] = clean(input);
    }
    store.custom[plant.id] = { name: clean(el.editName), phrases };
    saveStore();
    el.edit.close();
    render();
    showToast('Modifiche salvate.');
  }

  function setTab(index) {
    el.tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      el.panels[i].hidden = i !== index;
    });
  }

  /* ---------- QR ---------- */

  // Accepts a web link (https://linfario.it/?p=ficus:saggio) or the id alone, with or without "linfario:"
  function plantIdFromQr(rawText) {
    let id = String(rawText || '').trim();
    if (/^https?:\/\//i.test(id)) {
      try {
        id = new URL(id).searchParams.get('p') || '';
      } catch {
        return null;
      }
    }
    if (!id.startsWith('linfario:')) id = `linfario:${id}`;
    return findPlant(id) ? id : null;
  }

  let scan = null; // { stream, timer } while the scanner is open

  function loadJsQr() {
    if (window.jsQR) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = './vendor/jsQR.js';
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error('jsQR not available'));
      };
      document.head.append(script);
    });
  }

  // Returns a function that reads the texts of the QR codes in the current video frame
  async function createReader() {
    if ('BarcodeDetector' in window) {
      try {
        const formats = await window.BarcodeDetector.getSupportedFormats();
        if (formats.includes('qr_code')) {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          return async (video) => (await detector.detect(video)).map((code) => code.rawValue);
        }
      } catch {
        // fall through to jsQR
      }
    }
    await loadJsQr();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    return async (video) => {
      const ratio = Math.min(1, 640 / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = Math.round(video.videoWidth * ratio);
      canvas.height = Math.round(video.videoHeight * ratio);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = window.jsQR(data, width, height, { inversionAttempts: 'dontInvert' });
      return code ? [code.data] : [];
    };
  }

  function scanError(message) {
    el.scanner.classList.add('has-error');
    el.scanMsg.textContent = message;
  }

  function cameraErrorMessage(err) {
    switch (err && err.name) {
      case 'NotAllowedError':
        return 'Permesso fotocamera negato. Abilitala per questo sito nelle impostazioni del browser e riprova.';
      case 'NotFoundError':
        return 'Nessuna fotocamera trovata su questo dispositivo.';
      case 'NotReadableError':
        return 'La fotocamera è occupata da un’altra app. Chiudila e riprova.';
      default:
        return 'Non riesco ad avviare la scansione. Chiudi e riprova.';
    }
  }

  async function openScanner() {
    el.menu.close();
    el.scanner.classList.remove('has-error');
    el.scanMsg.textContent = 'Inquadra il QR del vaso';
    el.scanner.showModal();

    if (!window.isSecureContext) {
      scanError('La fotocamera funziona solo su HTTPS o su localhost. Apri Linfario da un indirizzo sicuro.');
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      scanError('Questo browser non permette di usare la fotocamera.');
      return;
    }

    const session = { stream: null, timer: 0 };
    scan = session;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } },
        audio: false,
      });
      session.stream = stream;
      if (scan !== session) {
        stopStream(session); // closed while the permission prompt was open
        return;
      }
      el.scanVideo.srcObject = stream;
      const [read] = await Promise.all([createReader(), el.scanVideo.play()]);
      if (scan === session) scanLoop(session, read);
    } catch (err) {
      if (scan !== session) return;
      stopScan();
      scanError(cameraErrorMessage(err));
    }
  }

  async function scanLoop(session, read) {
    let codes = [];
    try {
      if (el.scanVideo.videoWidth) codes = await read(el.scanVideo);
    } catch {
      // unreadable frame: try the next one
    }
    if (scan !== session) return;

    const id = codes.map(plantIdFromQr).find(Boolean);
    if (id) {
      preview = null;
      el.scanner.close();
      selectPlant(id);
      return;
    }
    if (codes.length) el.scanMsg.textContent = 'Questo QR non è di Linfario. Inquadra quello del vaso.';
    session.timer = window.setTimeout(() => scanLoop(session, read), SCAN_INTERVAL_MS);
  }

  function stopStream(session) {
    if (session.stream) session.stream.getTracks().forEach((track) => track.stop());
  }

  function stopScan() {
    if (!scan) return;
    window.clearTimeout(scan.timer);
    stopStream(scan);
    scan = null;
    el.scanVideo.srcObject = null;
  }

  /* ---------- Install and offline ---------- */

  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    el.installBtn.hidden = false;
  });
  el.installBtn.addEventListener('click', () => {
    el.installBtn.hidden = true;
    if (installPrompt) installPrompt.prompt();
    installPrompt = null;
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // The app still works online without it
      });
    });
  }

  /* ---------- Events ---------- */

  el.waterBtn.addEventListener('click', water);
  el.editBtn.addEventListener('click', openEdit);
  el.editForm.addEventListener('submit', saveEdit);
  el.locIndoor.addEventListener('click', () => setOutdoor(false));
  el.locOutdoor.addEventListener('click', () => setOutdoor(true));
  el.tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => setTab(i));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      setTab(1 - i);
      el.tabs[1 - i].focus();
    });
  });

  el.menuBtn.addEventListener('click', () => el.menu.showModal());
  for (const btn of document.querySelectorAll('[data-close]')) {
    btn.addEventListener('click', () => btn.closest('dialog').close());
  }
  // A click on the dimmed area around the plant picker closes it
  el.menu.addEventListener('click', (event) => {
    if (event.target !== el.menu) return;
    const box = el.menu.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) el.menu.close();
  });
  el.previewBtns.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    preview = btn.dataset.preview || null;
    render();
  });

  el.scanBtn.addEventListener('click', openScanner);
  el.scanner.addEventListener('close', stopScan);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (el.scanner.open) el.scanner.close();
    } else if (renderedDay !== dayKey()) {
      render();
    }
  });
  window.setInterval(() => {
    if (renderedDay !== dayKey()) render();
  }, 60000);

  /* ---------- Start ---------- */

  buildMenu();
  const linked = plantIdFromQr(new URLSearchParams(window.location.search).get('p'));
  // Drop ?p= so a reload keeps the plant chosen later from the menu
  if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
  selectPlant(linked || plant.id);
})();

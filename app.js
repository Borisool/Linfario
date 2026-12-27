(() => {
  'use strict';

  const SPECIE = window.LINFARIO_SPECIE;
  const CARATTERI = window.LINFARIO_CARATTERI;
  const GUIDES = window.LINFARIO_GUIDES;
  const R = window.LINFARIO_REGISTRO;
  const SCAN_INTERVAL_MS = 120;
  const OLD_SPECIES = { potos: 'pothos' }; // renamed after the first QR codes
  const STATI = { ok: 'Ok', inCalo: 'In calo', aSecco: 'A secco', troppa: 'Troppa acqua' };
  const RARITA = { comune: 'Comune', rara: 'Rara', esclusiva: 'Esclusiva', segreta: 'Segreta' };
  const SFONDI = { inCalo: '#5c4618', aSecco: '#5c2418', troppa: '#1d3f5c' };
  // The test panel exists only on the developer's computer, never on linfario.it
  const LOCALE = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const CONTINUA_KEY = 'linfario.continua'; // sessionStorage: the user chose to stay in the browser
  const PROVA_KEY = 'linfario.prova'; // sessionStorage: device simulated from the test panel

  const $ = (id) => document.getElementById(id);
  const el = {
    body: document.body,
    shell: $('app-shell'),
    blocco: $('blocco'),
    bloccoTitolo: $('blocco-titolo'),
    bloccoTesto: $('blocco-testo'),
    bloccoLink: $('blocco-link'),
    bloccoCopia: $('blocco-copia'),
    bloccoInstalla: $('blocco-installa'),
    bloccoMenu: $('blocco-menu'),
    bloccoPoi: $('blocco-poi'),
    bloccoGia: $('blocco-gia'),
    bloccoDati: $('blocco-dati'),
    bloccoContinua: $('blocco-continua'),
    views: { home: $('view-home'), specie: $('view-specie'), vaso: $('view-vaso') },
    homeTabs: [$('tab-vasi'), $('tab-erbario')],
    homePanels: [$('panel-vasi'), $('panel-erbario')],
    filtri: $('filtri'),
    vasi: $('vasi'),
    vuoto: $('vuoto'),
    vuotoTesto: $('vuoto-testo'),
    erbarioTotale: $('erbario-totale'),
    erbarioBarra: $('erbario-barra'),
    erbario: $('erbario'),
    specieNome: $('specie-nome'),
    specieProgresso: $('specie-progresso'),
    specieVasi: $('specie-vasi'),
    aggiungiBtn: $('aggiungi-btn'),
    coldBanner: $('cold-banner'),
    coldText: $('cold-text'),
    tabs: [$('tab-btn-plant'), $('tab-btn-guide')],
    panels: [$('panel-plant'), $('panel-guide')],
    locIndoor: $('loc-btn-indoor'),
    locOutdoor: $('loc-btn-outdoor'),
    plantCard: $('plant-card'),
    statusLabel: $('status-label'),
    plantName: $('plant-name'),
    character: $('plant-character'),
    rarita: $('plant-rarita'),
    species: $('plant-species'),
    light: $('plant-light'),
    interval: $('plant-interval'),
    waterPercent: $('water-percent'),
    waterCountdown: $('water-countdown'),
    waterTrack: $('water-track'),
    waterFill: $('water-fill'),
    lastWatered: $('last-watered'),
    undoBtn: $('undo-btn'),
    phrase: $('phrase'),
    waterBtn: $('water-btn'),
    editBtn: $('edit-btn'),
    ambiente: $('ambiente'),
    pecTitolo: $('peculiarita-titolo'),
    pecTesto: $('peculiarita-testo'),
    specieLink: $('specie-link'),
    guideEyebrow: $('guide-eyebrow'),
    guideWater: $('guide-water'),
    guideLight: $('guide-light'),
    guideTemp: $('guide-temp'),
    guideCare: $('guide-care'),
    guideMore: $('guide-more'),
    accordion: $('accordion-template'),
    toast: $('toast'),
    installBtn: $('install-btn'),
    edit: $('edit-modal'),
    editForm: $('edit-form'),
    editName: $('edit-name'),
    editPhrases: { ok: $('edit-phrase-ok'), inCalo: $('edit-phrase-incalo'), aSecco: $('edit-phrase-asecco') },
    removeBtn: $('remove-btn'),
    confirm: $('confirm'),
    confirmText: $('confirm-text'),
    confirmBtn: $('confirm-btn'),
    carta: $('carta'),
    cartaCorpo: $('carta-corpo'),
    reveal: $('reveal'),
    revealEsito: $('reveal-esito'),
    revealCarta: $('reveal-carta'),
    revealSpecie: $('reveal-specie'),
    revealTitolo: $('reveal-titolo'),
    revealRarita: $('reveal-rarita'),
    revealFrase: $('reveal-frase'),
    revealForm: $('reveal-form'),
    revealEtichetta: $('reveal-etichetta'),
    scanBtn: $('scan-btn'),
    vuotoScan: $('vuoto-scan'),
    scanner: $('scanner'),
    scanVideo: $('scan-video'),
    scanMsg: $('scan-msg'),
  };

  /* ---------- Helpers ---------- */

  // Text always goes through textContent: labels are written by the user
  function h(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'class') node.className = value;
      else if (key === 'onclick') node.addEventListener('click', value);
      else node.setAttribute(key, value);
    }
    node.append(...children.filter((c) => c !== null));
    return node;
  }

  function badge(rarita) {
    return h('span', { class: `badge-rarita b-${rarita}` }, RARITA[rarita]);
  }

  function setBadge(node, rarita) {
    node.className = `badge-rarita b-${rarita}`;
    node.textContent = RARITA[rarita];
  }

  function setBordo(node, rarita) {
    for (const r of Object.keys(RARITA)) node.classList.toggle(`r-${r}`, r === rarita);
  }

  function giorni(n) {
    return n === 1 ? '1 giorno' : `${n} giorni`;
  }

  function countdown(mancano) {
    if (mancano === 0) return 'da annaffiare oggi';
    return mancano > 0 ? `tra ${giorni(mancano)}` : `in ritardo di ${giorni(-mancano)}`;
  }

  function trascorso(n) {
    if (n === 0) return 'oggi';
    return n === 1 ? 'ieri' : `${n} giorni fa`;
  }

  function dataLeggibile(key) {
    const [y, m, d] = String(key).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  // The label, or the species name, numbered when there are several pots
  function nomeVaso(v) {
    if (v.etichetta) return v.etichetta;
    const fratelli = R.esemplari(v.specieId);
    const nome = R.trovaSpecie(v.specieId).nome;
    return fratelli.length > 1 ? `${nome} · vaso ${fratelli.findIndex((f) => f.instanceId === v.instanceId) + 1}` : nome;
  }

  function progresso(specieId) {
    const tutti = CARATTERI.filter((c) => !specieId || c.specieId === specieId);
    return { trovati: tutti.filter((c) => R.scoperta(c.id)).length, totale: tutti.length };
  }

  let toastTimer = 0;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.toast.classList.remove('visible'), 2600);
  }

  function checkSaved() {
    if (!R.salvato()) showToast('Il browser non salva i dati: controlla spazio o navigazione privata.');
  }

  function askConfirm(text, action, onYes) {
    el.confirmText.textContent = text;
    el.confirmBtn.textContent = action;
    el.confirm.returnValue = '';
    el.confirm.onclose = () => {
      if (el.confirm.returnValue === 'si') onYes();
    };
    el.confirm.showModal();
  }

  /* ---------- Routes ---------- */

  // #/ · #/erbario · #/specie/<id> · #/vaso/<instanceId>
  let vaso = null; // the pot on screen
  let specie = null; // the species on screen
  let shownHash = null;
  let renderedDay = '';
  let filtro = '';
  let preview = null; // state forced from the test panel
  let phraseKey = '';

  function render() {
    const [, page, id] = window.location.hash.split('/');
    vaso = page === 'vaso' ? R.trova(id) || null : null;
    specie = page === 'specie' ? R.trovaSpecie(id) || null : null;
    const view = vaso ? 'vaso' : specie ? 'specie' : 'home';
    for (const [name, node] of Object.entries(el.views)) node.hidden = name !== view;

    setTheme();
    if (view === 'vaso') renderVaso();
    else if (view === 'specie') renderSpecie();
    else renderHome(page === 'erbario' ? 1 : 0);
    syncBrowserBar();
    renderedDay = R.dayKey();
  }

  function go(hash) {
    window.location.hash = hash;
    openRoute();
  }

  function openRoute() {
    if (shownHash === window.location.hash) return; // already drawn by go()
    shownHash = window.location.hash;
    for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    preview = null;
    phraseKey = '';
    setTab(0);
    render();
    window.scrollTo(0, 0);
  }

  // Without a character the interface keeps its own green
  function setTheme(carattere, stato = 'ok') {
    const root = document.documentElement.style;
    el.body.dataset.state = stato;
    if (!carattere) {
      for (const name of ['--char', '--phrase-bg', '--phrase-text', '--phrase-accent']) root.removeProperty(name);
      return;
    }
    const sfondi = { ok: carattere.base, ...SFONDI, ...carattere.sfondi };
    root.setProperty('--char', carattere.base);
    root.setProperty('--phrase-bg', sfondi[stato]);
    root.setProperty('--phrase-text', '#f7f4ec');
    root.setProperty('--phrase-accent', carattere.coloreBordo);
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

  /* ---------- Lists ---------- */

  function vasoCard(v) {
    const carattere = R.trovaCarattere(v.carattereId);
    const s = R.statoAcqua(v);
    const fill = h('span', { class: 'mini-fill' });
    fill.style.width = `${s.percento}%`;
    return h(
      'a',
      { class: `vaso-card r-${carattere.rarita}`, href: `#/vaso/${v.instanceId}`, 'data-state': s.stato },
      h('span', { class: 'vaso-top' }, h('strong', { class: 'vaso-nome' }, nomeVaso(v)), badge(carattere.rarita)),
      h(
        'span',
        { class: 'vaso-sub' },
        v.etichetta ? `${R.trovaSpecie(v.specieId).nome} · «${carattere.titolo}»` : `«${carattere.titolo}»`
      ),
      h('span', { class: 'mini-track' }, fill),
      h('span', { class: 'vaso-stato' }, h('strong', {}, STATI[s.stato]), ` · ${countdown(s.mancano)}`)
    );
  }

  function renderHome(tab) {
    document.title = tab ? 'Erbario · Linfario' : 'Linfario';
    el.homeTabs.forEach((node, i) => {
      if (i === tab) node.setAttribute('aria-current', 'page');
      else node.removeAttribute('aria-current');
    });
    el.homePanels.forEach((node, i) => (node.hidden = i !== tab));
    if (tab) {
      renderErbario();
      return;
    }
    const tutti = R.esemplari();
    const visibili = tutti.filter((v) => !filtro || v.posto === filtro);
    el.filtri.hidden = !tutti.length;
    for (const btn of el.filtri.children) btn.setAttribute('aria-pressed', String(btn.dataset.filtro === filtro));
    el.vasi.replaceChildren(...visibili.map(vasoCard));
    el.vuoto.hidden = visibili.length > 0;
    el.vuotoScan.hidden = tutti.length > 0;
    el.vuotoTesto.textContent = tutti.length
      ? `Nessuna pianta ${filtro === 'casa' ? 'in casa' : 'fuori'}, per ora.`
      : 'Scansiona il QR sul vaso: scoprirai quale carattere ti è capitato.';
  }

  function renderErbario() {
    const { trovati, totale } = progresso();
    el.erbarioTotale.textContent = `${trovati} / ${totale}`;
    el.erbarioBarra.style.width = `${(trovati / totale) * 100}%`;
    const ordine = Object.keys(RARITA);
    el.erbario.replaceChildren(
      ...SPECIE.map((s) => {
        const p = progresso(s.id);
        const carte = CARATTERI.filter((c) => c.specieId === s.id).sort(
          (a, b) => ordine.indexOf(a.rarita) - ordine.indexOf(b.rarita)
        );
        return h(
          'section',
          { class: 'erbario-specie' },
          h('h2', {}, `${s.nome} · ${p.trovati} / ${p.totale}`),
          h('div', { class: 'carte' }, ...carte.map(erbarioCard))
        );
      })
    );
  }

  function erbarioCard(c) {
    if (!R.scoperta(c.id)) {
      return h('div', { class: 'carta-chiusa', role: 'img', 'aria-label': 'Carattere non ancora trovato' }, '???');
    }
    return h(
      'button',
      { type: 'button', class: `carta-aperta r-${c.rarita}`, onclick: () => openCarta(c) },
      h('strong', {}, c.titolo),
      badge(c.rarita)
    );
  }

  function openCarta(c) {
    const { dataPrimaScoperta, volteTrovato } = R.scoperta(c.id);
    const vivi = R.esemplari(c.specieId).filter((v) => v.carattereId === c.id);
    el.cartaCorpo.className = `carta-corpo r-${c.rarita}`;
    el.cartaCorpo.replaceChildren(
      h('span', { class: 'guide-eyebrow' }, R.trovaSpecie(c.specieId).nome),
      h('h2', { class: 'guide-title', id: 'carta-titolo' }, c.titolo),
      badge(c.rarita),
      h('p', { class: 'carta-frase' }, `“${c.frasi.ok[0]}”`),
      h(
        'p',
        { class: 'note' },
        `Trovato la prima volta il ${dataLeggibile(dataPrimaScoperta)} · ${volteTrovato === 1 ? '1 volta' : `${volteTrovato} volte`}`
      ),
      vivi.length
        ? h('a', { class: 'btn btn-secondary', href: `#/vaso/${vivi[0].instanceId}` }, 'Apri la scheda')
        : h('p', { class: 'note' }, 'Ora non hai vasi con questo carattere.')
    );
    el.carta.showModal();
  }

  function renderSpecie() {
    const p = progresso(specie.id);
    document.title = `${specie.nome} · Linfario`;
    el.specieNome.textContent = specie.nome;
    el.specieProgresso.textContent = `Caratteri scoperti: ${p.trovati} / ${p.totale}`;
    el.specieVasi.replaceChildren(...R.esemplari(specie.id).map(vasoCard));
  }

  /* ---------- Pot page ---------- */

  function pickPhrase(list) {
    const altre = list.filter((text) => text !== el.phrase.textContent);
    const from = altre.length ? altre : list;
    return from[Math.floor(Math.random() * from.length)];
  }

  function renderVaso() {
    const carattere = R.trovaCarattere(vaso.carattereId);
    const sp = R.trovaSpecie(vaso.specieId);
    const guide = GUIDES[sp.id];
    const s = preview ? R.statoFinto(vaso, preview) : R.statoAcqua(vaso);
    const { stagione } = R.intervallo(vaso);
    const fuori = vaso.posto === 'fuori';
    const nome = nomeVaso(vaso);
    const month = new Date().getMonth();

    setTheme(carattere, s.stato);
    document.title = `${nome} · Linfario`;
    setBordo(el.plantCard, carattere.rarita);
    el.locIndoor.setAttribute('aria-pressed', String(!fuori));
    el.locOutdoor.setAttribute('aria-pressed', String(fuori));
    el.coldBanner.hidden = !fuori || (month > 3 && month < 9); // October to April
    el.coldText.textContent = guide.freddo
      ? `Occhio al freddo: sotto i ${guide.freddo}°C portala dentro.`
      : 'Occhio alle gelate forti: sotto 0°C riparala.';

    el.statusLabel.textContent = STATI[s.stato] + (preview ? ' (prova)' : '');
    el.plantName.textContent = nome;
    el.character.textContent = `«${carattere.titolo}»`;
    setBadge(el.rarita, carattere.rarita);
    el.species.textContent = sp.nome;
    el.light.textContent = sp.luce;
    el.interval.textContent = `Ogni ${giorni(s.giorni)}`;

    el.waterPercent.textContent = `${s.percento}%`;
    el.waterCountdown.textContent = countdown(s.mancano);
    el.waterFill.style.width = `${s.percento}%`;
    el.waterTrack.setAttribute('aria-valuenow', String(s.percento));
    el.waterTrack.setAttribute('aria-valuetext', `${s.percento}%, ${countdown(s.mancano)}`);
    el.lastWatered.textContent = `Ultima annaffiatura: ${trascorso(s.trascorsi)}`;
    el.undoBtn.hidden = Boolean(preview) || !R.innaffiataOggi(vaso);

    const propria = (vaso.frasi && vaso.frasi[s.stato]) || '';
    const key = `${vaso.instanceId}:${s.stato}:${propria}`;
    if (key !== phraseKey) {
      phraseKey = key;
      el.phrase.textContent = propria || pickPhrase(carattere.frasi[s.stato]);
    }

    el.ambiente.textContent = sp.ambienteIdeale;
    el.pecTitolo.textContent = sp.peculiarita.titolo;
    el.pecTesto.textContent = sp.peculiarita.testo;
    el.specieLink.href = `#/specie/${sp.id}`;
    el.specieLink.textContent = `Tutti i tuoi vasi: ${sp.nome}`;

    el.guideEyebrow.textContent = `Scheda · ${sp.nome}`;
    el.guideWater.textContent = `ogni ${giorni(s.giorni)}${stagione ? `, ${stagione}` : ''} (${guide.acqua})`;
    el.guideLight.textContent = guide.luce;
    el.guideTemp.textContent = guide.temperatura;
    el.guideCare.textContent = guide.difficolta;
    renderAccordions(guide);
  }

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

  function setTab(index) {
    el.tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      el.panels[i].hidden = i !== index;
    });
  }

  function water() {
    const id = vaso.instanceId;
    preview = null;
    phraseKey = '';
    R.innaffia(id);
    render();
    const grazie = R.trovaCarattere(vaso.carattereId).frasi.innaffiata;
    if (grazie && el.body.dataset.state === 'ok') el.phrase.textContent = pickPhrase(grazie);
    if (navigator.vibrate) navigator.vibrate(20);
    showToast(`${nomeVaso(vaso)}: annaffiatura segnata.`);
    checkSaved();
  }

  function undoWater() {
    R.annullaInnaffiatura(vaso.instanceId);
    render();
    showToast('Annaffiatura di oggi annullata.');
  }

  function setPosto(posto) {
    R.aggiorna(vaso.instanceId, { posto });
    render();
  }

  const clean = (input) => input.value.trim().replace(/\s+/g, ' ');

  function openEdit() {
    el.editName.value = vaso.etichetta || '';
    for (const [stato, input] of Object.entries(el.editPhrases)) {
      input.value = (vaso.frasi && vaso.frasi[stato]) || '';
    }
    el.edit.showModal();
  }

  function saveEdit(event) {
    event.preventDefault();
    const frasi = {};
    for (const [stato, input] of Object.entries(el.editPhrases)) frasi[stato] = clean(input);
    R.aggiorna(vaso.instanceId, { etichetta: clean(el.editName), frasi });
    el.edit.close();
    render();
    showToast('Modifiche salvate.');
    checkSaved();
  }

  function removeVaso() {
    const { instanceId, specieId } = vaso;
    askConfirm(
      `Rimuovere “${nomeVaso(vaso)}”? Perdi il vaso e le sue annaffiature. Il carattere resta nell’Erbario.`,
      'Rimuovi',
      () => {
        R.rimuovi(instanceId);
        go(R.esemplari(specieId).length ? `#/specie/${specieId}` : '#/');
        showToast('Vaso rimosso.');
      }
    );
  }

  /* ---------- Draw and reveal ---------- */

  let revealId = null;

  function estraiERivela(specieId) {
    const { esemplare, carattere, nuova } = R.estrai(specieId); // stored here, before the animation
    go(`#/vaso/${esemplare.instanceId}`);
    revealId = esemplare.instanceId;
    el.revealEsito.textContent = nuova ? 'Nuova scoperta' : 'Collezione completa · nuovo vaso';
    el.revealSpecie.textContent = R.trovaSpecie(specieId).nome;
    el.revealTitolo.textContent = carattere.titolo;
    setBadge(el.revealRarita, carattere.rarita);
    setBordo(el.revealCarta, carattere.rarita);
    el.revealFrase.textContent = `“${carattere.frasi.ok[0]}”`;
    el.revealEtichetta.value = '';
    el.reveal.showModal();
    checkSaved();
  }

  function closeReveal() {
    const etichetta = clean(el.revealEtichetta);
    if (revealId && etichetta) R.aggiorna(revealId, { etichetta });
    revealId = null;
    render();
  }

  // A QR code opens the species: the first time it draws, later it shows the pots
  function apriSpecie(specieId) {
    if (R.esemplari(specieId).length) go(`#/specie/${specieId}`);
    else estraiERivela(specieId);
  }

  /* ---------- QR ---------- */

  // Accepts https://linfario.it/?p=basilico, ?p=basilico, the id alone, and the older
  // "ficus:saggio" and "linfario:ficus:saggio", which now open the species
  function specieFromQr(rawText) {
    let id = String(rawText || '').trim();
    const query = id.indexOf('?');
    if (query >= 0) id = new URLSearchParams(id.slice(query + 1).split('#')[0]).get('p') || '';
    id = id.toLowerCase().replace(/^linfario:/, '').split(':')[0];
    id = Object.hasOwn(OLD_SPECIES, id) ? OLD_SPECIES[id] : id;
    return R.trovaSpecie(id) ? id : null;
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

  async function createDetector() {
    if (!('BarcodeDetector' in window)) return null;
    try {
      const formats = await window.BarcodeDetector.getSupportedFormats();
      return formats.includes('qr_code') ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
    } catch {
      return null;
    }
  }

  // Returns a function that reads the texts of the QR codes in the current video frame.
  // The browser's own reader when it works, otherwise jsQR (always on iPhone)
  async function createReader() {
    let detector = await createDetector();
    if (!detector) await loadJsQr();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    return async (video) => {
      if (detector) {
        try {
          return (await detector.detect(video)).map((code) => code.rawValue);
        } catch {
          await loadJsQr();
          detector = null;
        }
      }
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

    const id = codes.map(specieFromQr).find(Boolean);
    if (id) {
      el.scanner.close();
      apriSpecie(id);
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
    renderInstalla();
  });
  window.addEventListener('appinstalled', () => renderInstalla(true));

  // The browser lets each prompt be used only once
  async function installa() {
    const prompt = installPrompt;
    installPrompt = null;
    el.installBtn.hidden = true;
    if (!prompt) {
      showToast('Simulazione: sul telefono qui si apre l’installazione.');
      return;
    }
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    renderInstalla(outcome === 'accepted');
  }
  el.installBtn.addEventListener('click', installa);
  el.bloccoInstalla.addEventListener('click', installa);

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // The app still works online without it
      });
    });
  }

  /* ---------- Install gate ---------- */

  // In an ordinary browser tab nothing is drawn or stored: the plants must be
  // born inside the installed app, which on iPhone has its own separate storage

  // sessionStorage lasts as long as the tab, and can be forbidden by the browser
  function sessione(key, value) {
    try {
      if (value === undefined) return window.sessionStorage.getItem(key);
      if (value) window.sessionStorage.setItem(key, value);
      else window.sessionStorage.removeItem(key);
    } catch {
      // the choice is simply asked again
    }
    return null;
  }

  // The manifest falls back to minimal-ui where standalone is not supported
  const APP_INSTALLATA = window.matchMedia('(display-mode: standalone), (display-mode: minimal-ui)');

  // 'app' | 'inapp' | 'ios' | 'android' | 'altro'
  function ambiente() {
    const prova = LOCALE && sessione(PROVA_KEY);
    if (prova) return prova === 'android-menu' ? 'android' : prova;
    if (APP_INSTALLATA.matches || window.navigator.standalone === true) return 'app';
    const ua = navigator.userAgent;
    // iPadOS introduces itself as a Mac
    const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const inapp =
      /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|TikTok|musical_ly|Bytedance|Snapchat|Pinterest|LinkedInApp|Twitter|MicroMessenger|Telegram|GSA\//.test(ua) ||
      /; wv\)/.test(ua) || // Android WebView
      (ios && !/Safari\//.test(ua)); // iPhone web view
    if (inapp) return 'inapp';
    if (ios) return 'ios';
    return /Android/.test(ua) ? 'android' : 'altro';
  }

  function mostraBlocco(tipo, specieId) {
    const s = specieId && R.trovaSpecie(specieId);
    if (s) {
      const femminile = /^un[a’]$/.test(s.articolo);
      el.bloccoTitolo.textContent = `Hai trovato ${s.articolo}${s.articolo.endsWith('’') ? '' : ' '}${s.nome}!`;
      el.bloccoTesto.textContent = `Per non perder${femminile ? 'la' : 'lo'} e sbloccare il suo carattere unico, aggiungi Linfario alla schermata Home.`;
    } else {
      el.bloccoTitolo.textContent = 'Aggiungi Linfario alla Home';
      el.bloccoTesto.textContent = 'Così salvi le tue piante e la tua collezione.';
    }
    for (const card of el.blocco.querySelectorAll('[data-per]')) card.hidden = card.dataset.per !== tipo;
    el.bloccoGia.hidden = tipo === 'altro';
    // Rebuilt without the tracking codes that social apps append
    el.bloccoLink.textContent = window.location.origin + window.location.pathname + (s ? `?p=${s.id}` : '');
    const n = R.giaSalvati();
    el.bloccoDati.hidden = !n;
    el.bloccoDati.textContent = `In questo browser hai già ${n === 1 ? '1 pianta salvata: la ritrovi' : `${n} piante salvate: le ritrovi`} con «Continua comunque».`;
    renderInstalla();
    el.blocco.hidden = false;
    syncBrowserBar();
  }

  // Android: the install button when the browser offers it, otherwise the menu steps
  function renderInstalla(fatto = false) {
    const pronto = Boolean(installPrompt) || (LOCALE && sessione(PROVA_KEY) === 'android');
    el.bloccoInstalla.hidden = fatto || !pronto;
    el.bloccoMenu.hidden = fatto || pronto;
    el.bloccoPoi.textContent = fatto
      ? 'Fatto! Tra poco trovi l’icona Linfario sul telefono: aprila e inquadra la targhetta con «Scansiona QR».'
      : 'Poi apri l’icona Linfario e inquadra la targhetta con «Scansiona QR».';
  }

  async function copiaLink() {
    const link = el.bloccoLink.textContent;
    let copiato = true;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Older web views: copy from the selected text
      window.getSelection().selectAllChildren(el.bloccoLink);
      copiato = document.execCommand('copy');
    }
    showToast(copiato ? 'Link copiato.' : 'Tieni premuto sul link per copiarlo.');
  }

  /* ---------- Test panel (localhost only) ---------- */

  function buildTestPanel() {
    const scelta = h('select', { id: 'prova-specie' }, ...SPECIE.map((s) => h('option', { value: s.id }, s.nome)));
    const esito = h('ol', { class: 'prova-esito' });
    const btn = (text, onclick) => h('button', { type: 'button', class: 'btn btn-secondary', onclick }, text);
    const stati = h('div', { class: 'segmented' });
    for (const [stato, nome] of [['', 'Reale'], ...Object.entries(STATI)]) {
      stati.append(
        h('button', { type: 'button', class: 'loc-btn', onclick: () => {
          if (!vaso) {
            showToast('Apri prima la scheda di un vaso.');
            return;
          }
          preview = stato || null;
          render();
        } }, nome)
      );
    }
    const dispositivo = h(
      'select',
      { id: 'prova-dispositivo' },
      ...Object.entries({
        '': 'Questo dispositivo (reale)',
        app: 'Modalità App (standalone)',
        ios: 'iPhone Safari',
        android: 'Android Chrome',
        'android-menu': 'Android senza pulsante Installa',
        inapp: 'Browser in-app',
      }).map(([value, nome]) => h('option', { value }, nome))
    );
    dispositivo.value = sessione(PROVA_KEY) || '';
    dispositivo.addEventListener('change', () => {
      sessione(PROVA_KEY, dispositivo.value);
      sessione(CONTINUA_KEY, '');
      window.location.reload();
    });
    const memoria = h('span', { class: 'note', id: 'prova-memoria' });
    const panel = h(
      'details',
      { class: 'prova', id: 'prova' },
      h('summary', {}, 'Prove · solo su localhost'),
      h('label', { for: 'prova-dispositivo' }, 'Simula'),
      dispositivo,
      h('label', { for: 'prova-specie' }, 'Specie'),
      scelta,
      // The real thing: a new page load with ?p=
      btn('Simula il QR della specie', () => window.location.assign(`./?p=${scelta.value}`)),
      memoria
    );
    const soloApp = h(
      'div',
      { id: 'prova-app' },
      btn('Estrai un vaso', () => estraiERivela(scelta.value)),
      btn('Estrai fino a completare la specie, più uno', () => {
        esito.replaceChildren();
        let nuova = true;
        while (nuova) {
          const e = R.estrai(scelta.value);
          nuova = e.nuova;
          esito.append(
            h('li', {}, `${e.carattere.titolo} · ${RARITA[e.carattere.rarita]} · ${nuova ? 'nuova scoperta' : 'collezione completa, nuovo vaso'}`)
          );
        }
        render();
      }),
      esito,
      h('span', { class: 'note' }, 'Stato del vaso aperto (non cambia i dati)'),
      stati,
      btn('Azzera il registro locale', () =>
        askConfirm('Azzerare tutti i vasi e l’Erbario salvati in questo browser? Non si può annullare.', 'Azzera', () => {
          R.azzera();
          esito.replaceChildren();
          go('#/');
          render();
          showToast('Registro azzerato.');
        })
      )
    );
    panel.append(soloApp);
    panel.open = Boolean(sessione(PROVA_KEY));
    window.setInterval(() => {
      const salvato = window.localStorage.getItem(R.STORAGE_KEY);
      const { esemplari = [], erbario = {} } = JSON.parse(salvato) || {};
      memoria.textContent = salvato
        ? `localStorage: ${esemplari.length} vasi, ${Object.keys(erbario).length} caratteri nell’Erbario`
        : 'localStorage: nessun registro';
    }, 300);
    return panel;
  }

  /* ---------- Events ---------- */

  el.waterBtn.addEventListener('click', water);
  el.undoBtn.addEventListener('click', undoWater);
  el.editBtn.addEventListener('click', openEdit);
  el.editForm.addEventListener('submit', saveEdit);
  el.removeBtn.addEventListener('click', () => {
    el.edit.close();
    removeVaso();
  });
  el.locIndoor.addEventListener('click', () => setPosto('casa'));
  el.locOutdoor.addEventListener('click', () => setPosto('fuori'));
  el.aggiungiBtn.addEventListener('click', () => estraiERivela(specie.id));
  el.filtri.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    filtro = btn.dataset.filtro;
    render();
  });
  el.tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => setTab(i));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      setTab(1 - i);
      el.tabs[1 - i].focus();
    });
  });

  for (const btn of document.querySelectorAll('[data-close]')) {
    btn.addEventListener('click', () => btn.closest('dialog').close());
  }
  el.revealForm.addEventListener('submit', (event) => {
    event.preventDefault();
    el.reveal.close();
  });
  el.reveal.addEventListener('close', closeReveal);

  el.scanBtn.addEventListener('click', openScanner);
  el.vuotoScan.addEventListener('click', openScanner);
  el.scanner.addEventListener('close', stopScan);

  el.bloccoCopia.addEventListener('click', copiaLink);
  el.bloccoContinua.addEventListener('click', () =>
    askConfirm(
      'Su iPhone i dati nel browser sono separati dall’app e possono cancellarsi dopo alcuni giorni di inattività.',
      'Continua nel browser',
      () => {
        sessione(CONTINUA_KEY, '1');
        entra();
      }
    )
  );

  /* ---------- Start ---------- */

  const query = new URLSearchParams(window.location.search);
  const linked = specieFromQr(query.get('p'));
  const prove = LOCALE ? buildTestPanel() : null;
  let entrata = false;

  // From here on the register exists and can be written
  function entra() {
    if (entrata) return;
    entrata = true;
    el.blocco.hidden = true;
    el.shell.hidden = false;
    R.avvia();
    if (prove) {
      prove.querySelector('#prova-app').hidden = false;
      document.querySelector('.app-footer').before(prove);
    }
    // Drop ?p= so that a reload does not count as a new scan
    if (window.location.search) {
      window.history.replaceState(null, '', window.location.pathname + (query.has('p') ? '#/' : window.location.hash));
    }

    window.addEventListener('hashchange', openRoute);
    // Another tab changed the register
    window.addEventListener('storage', (event) => {
      if (event.key !== R.STORAGE_KEY) return;
      R.ricarica();
      render();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (el.scanner.open) el.scanner.close();
      } else if (renderedDay !== R.dayKey()) {
        render();
      }
    });
    window.setInterval(() => {
      if (renderedDay !== R.dayKey()) render();
    }, 60000);

    openRoute();
    if (linked) apriSpecie(linked);
    checkSaved();
  }

  const tipo = ambiente();
  if (tipo === 'app' || sessione(CONTINUA_KEY)) {
    entra();
  } else {
    if (prove) {
      prove.querySelector('#prova-app').hidden = true;
      el.blocco.append(prove);
    }
    mostraBlocco(tipo, linked);
    // On a computer, installing turns this same tab into the app window
    APP_INSTALLATA.addEventListener('change', (event) => {
      if (event.matches) entra();
    });
  }
})();

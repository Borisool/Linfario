/*
 * The local register: which pots the user owns, which characters were found,
 * the blind-box draw and the water maths. No interface code here.
 */
window.LINFARIO_REGISTRO = (() => {
  'use strict';

  const SPECIE = window.LINFARIO_SPECIE;
  const CARATTERI = window.LINFARIO_CARATTERI;
  const STORAGE_KEY = 'linfario.v3';
  // One plant per character, from before the collection existed
  const V2_KEYS = ['linfario.v2', 'bloomerang.v2'];
  const V1_KEY = 'bloomerang.plant.v1';
  const OLD_SPECIES = { potos: 'pothos' };
  const PESI = { comune: 60, rara: 28, esclusiva: 10, segreta: 2 };
  const MS_PER_DAY = 86400000;
  const MAX_STORICO = 200;

  const trovaSpecie = (id) => SPECIE.find((s) => s.id === id);
  const trovaCarattere = (id) => CARATTERI.find((c) => c.id === id);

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

  function daysBetween(from, to) {
    const diff = Math.round((parseDay(to) - parseDay(from)) / MS_PER_DAY);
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

  function newId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function newEsemplare(carattere, dati = {}) {
    const oggi = dayKey();
    return {
      instanceId: newId(),
      specieId: carattere.specieId,
      carattereId: carattere.id,
      etichetta: '',
      posto: trovaSpecie(carattere.specieId).dove,
      dataAggiunta: oggi,
      ultimaInnaffiatura: oggi, // a new pot starts full
      storico: [], // days the user actually watered it
      frasi: {}, // the user's own phrases, by state
      ...dati,
    };
  }

  function migrate() {
    const registro = { esemplari: [], erbario: {} };
    const old = V2_KEYS.map(readJson).find(Boolean);
    const v1 = readJson(V1_KEY);
    const watered = { ...(old && old.watered) };
    if (!old && v1) watered['linfario:ficus:saggio'] = v1.lastWateredDate;

    for (const [oldId, day] of Object.entries(watered)) {
      const [, specie, slug] = oldId.split(':');
      const carattere = trovaCarattere(`${OLD_SPECIES[specie] || specie}-${slug}`);
      if (!carattere || !Number.isFinite(parseDay(day))) continue;
      const custom = (old && old.custom && old.custom[oldId]) || {};
      const { ok = '', presto = '', sete = '' } = custom.phrases || {};
      registro.esemplari.push(
        newEsemplare(carattere, {
          etichetta: custom.name || '',
          posto: old && old.outdoor && old.outdoor[oldId] ? 'fuori' : trovaSpecie(carattere.specieId).dove,
          ultimaInnaffiatura: day,
          storico: [day],
          frasi: { ok, inCalo: presto, aSecco: sete },
        })
      );
      registro.erbario[carattere.id] = { dataPrimaScoperta: dayKey(), volteTrovato: 1 };
    }
    return registro;
  }

  function load() {
    const saved = readJson(STORAGE_KEY);
    if (!saved) return migrate();
    return {
      esemplari: Array.isArray(saved.esemplari) ? saved.esemplari : [],
      erbario: saved.erbario && typeof saved.erbario === 'object' ? saved.erbario : {},
    };
  }

  // False when the browser refuses to store (private mode, full storage)
  function save() {
    if (!attivo) return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(registro));
      return true;
    } catch {
      return false;
    }
  }

  // Until avvia() nothing is written: an ordinary browser tab must leave no trace
  let attivo = false;
  let registro = { esemplari: [], erbario: {} };
  let salvataggioOk = true;

  function avvia() {
    attivo = true;
    registro = load();
    salvataggioOk = save();
  }

  // Another tab may have changed the register: always start from what is stored
  function ricarica() {
    if (salvataggioOk) registro = load();
  }

  function change(edit) {
    if (!attivo) throw new Error('Registro non avviato');
    ricarica();
    const result = edit();
    salvataggioOk = save();
    return result;
  }

  /* ---------- Reading ---------- */

  // Pots whose character no longer exists in dati.js stay stored but are not shown
  function esemplari(specieId) {
    return registro.esemplari.filter(
      (v) => trovaCarattere(v.carattereId) && (!specieId || v.specieId === specieId)
    );
  }

  function trova(instanceId) {
    return esemplari().find((v) => v.instanceId === instanceId);
  }

  function scoperta(carattereId) {
    return Object.hasOwn(registro.erbario, carattereId) ? registro.erbario[carattereId] : null;
  }

  /* ---------- Draw ---------- */

  // Picks a rarity by weight among those present, then a character inside it
  function pesca(pool) {
    const fasce = Object.keys(PESI).filter((r) => pool.some((c) => c.rarita === r));
    let tiro = Math.random() * fasce.reduce((sum, r) => sum + PESI[r], 0);
    const fascia = fasce.find((r) => (tiro -= PESI[r]) < 0) || fasce[fasce.length - 1];
    const candidati = pool.filter((c) => c.rarita === fascia);
    return candidati[Math.floor(Math.random() * candidati.length)];
  }

  // The result is stored before anything is shown, so a refresh cannot draw again
  function estrai(specieId) {
    return change(() => {
      const tutti = CARATTERI.filter((c) => c.specieId === specieId);
      let pool = tutti.filter((c) => !scoperta(c.id));
      const nuova = pool.length > 0;
      if (!nuova) {
        const copie = (c) => registro.esemplari.filter((v) => v.carattereId === c.id).length;
        const minimo = Math.min(...tutti.map(copie));
        pool = tutti.filter((c) => copie(c) === minimo);
      }
      const carattere = pesca(pool);
      const esemplare = newEsemplare(carattere);
      registro.esemplari.push(esemplare);
      const prima = scoperta(carattere.id) || { dataPrimaScoperta: dayKey(), volteTrovato: 0 };
      registro.erbario[carattere.id] = { ...prima, volteTrovato: prima.volteTrovato + 1 };
      return { esemplare, carattere, nuova };
    });
  }

  /* ---------- Changes ---------- */

  function aggiorna(instanceId, dati) {
    change(() => {
      const v = trova(instanceId);
      if (v) Object.assign(v, dati);
    });
  }

  function innaffia(instanceId) {
    change(() => {
      const v = trova(instanceId);
      if (!v) return;
      v.ultimaInnaffiatura = dayKey();
      v.storico = [...(v.storico || []), dayKey()].slice(-MAX_STORICO);
    });
  }

  // Only today's watering can be taken back
  function annullaInnaffiatura(instanceId) {
    change(() => {
      const v = trova(instanceId);
      if (!v || !innaffiataOggi(v)) return;
      v.storico = v.storico.slice(0, -1);
      v.ultimaInnaffiatura = v.storico[v.storico.length - 1] || v.dataAggiunta;
    });
  }

  function innaffiataOggi(v) {
    return Boolean(v.storico && v.storico.length && v.storico[v.storico.length - 1] === dayKey());
  }

  // The pot goes away, the discovery stays in the herbarium
  function rimuovi(instanceId) {
    change(() => {
      registro.esemplari = registro.esemplari.filter((v) => v.instanceId !== instanceId);
    });
  }

  function azzera() {
    registro = { esemplari: [], erbario: {} };
    salvataggioOk = save();
  }

  /* ---------- Water ---------- */

  // giorniAcqua holds for the usual place. An indoor plant moved outside
  // dries faster in the warm months and slower in winter.
  function intervallo(v) {
    const { dove, giorniAcqua } = trovaSpecie(v.specieId);
    if (dove === 'fuori' || v.posto !== 'fuori') return { giorni: giorniAcqua, stagione: '' };
    const month = new Date().getMonth(); // 0 = January
    let factor = 1.15;
    let stagione = 'mesi freddi';
    if (month >= 4 && month <= 8) {
      factor = 0.6;
      stagione = 'mesi caldi';
    } else if (month === 2 || month === 3 || month === 9) {
      factor = 0.85;
      stagione = 'mezza stagione';
    }
    return { giorni: Math.max(1, Math.round(giorniAcqua * factor)), stagione };
  }

  function sogliaCalo(giorni) {
    return Math.max(1, Math.round(giorni * 0.25));
  }

  // Watered again when less than 40% of the wait had passed
  function troppaAcqua(v, giorni) {
    const [prima, ultima] = (v.storico || []).slice(-2);
    return Boolean(ultima) && daysBetween(prima, ultima) < giorni * 0.4;
  }

  function statoAcqua(v) {
    const { giorni } = intervallo(v);
    const trascorsi = daysBetween(v.ultimaInnaffiatura, dayKey());
    const mancano = giorni - trascorsi;
    let stato = 'ok';
    if (mancano <= 0) stato = 'aSecco';
    else if (mancano <= sogliaCalo(giorni)) stato = 'inCalo';
    else if (trascorsi <= 1 && troppaAcqua(v, giorni)) stato = 'troppa';
    return { stato, giorni, trascorsi, mancano, percento: percento(mancano, giorni) };
  }

  function percento(mancano, giorni) {
    return Math.max(0, Math.min(100, Math.round((mancano / giorni) * 100)));
  }

  // Made-up days for the test panel; nothing is stored
  function statoFinto(v, stato) {
    const { giorni } = intervallo(v);
    const mancano = { ok: giorni, troppa: giorni, inCalo: sogliaCalo(giorni), aSecco: -1 }[stato];
    return { stato, giorni, mancano, trascorsi: giorni - mancano, percento: percento(mancano, giorni) };
  }

  return {
    STORAGE_KEY,
    avvia,
    giaSalvati: () => load().esemplari.length, // read only, also before avvia()
    PESI,
    dayKey,
    trovaSpecie,
    trovaCarattere,
    ricarica,
    esemplari,
    trova,
    scoperta,
    estrai,
    aggiorna,
    innaffia,
    annullaInnaffiatura,
    innaffiataOggi,
    rimuovi,
    azzera,
    intervallo,
    statoAcqua,
    statoFinto,
    salvato: () => salvataggioOk,
  };
})();

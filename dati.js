/*
 * I dati di Linfario. Per aggiungere una specie o un carattere basta copiare un blocco.
 *
 * SPECIE
 * - id: quello del QR (https://linfario.it/?p=<id>)
 * - articolo: 'un' | 'uno' | 'una' | 'un’', per «Hai trovato una Calathea!»
 * - dove: 'casa' | 'fuori', la posizione tipica
 * - giorniAcqua: giorni tra un'innaffiatura e l'altra
 * La guida di cura di ogni specie sta in guides.js, con lo stesso id.
 *
 * CARATTERI
 * - rarita: 'comune' | 'rara' | 'esclusiva' | 'segreta'
 * - base e coloreBordo: colore scuro e accento che tingono la scheda
 * - frasi: ok, inCalo, aSecco, troppa. Facoltativa: innaffiata (subito dopo l'acqua)
 * - sfondi (facoltativo): colori del riquadro frase per inCalo e aSecco
 * Non cambiare gli id già pubblicati: sono salvati nei telefoni.
 */
window.LINFARIO_SPECIE = [
  {
    id: 'calathea',
    nome: 'Calathea',
    articolo: 'una',
    dove: 'casa',
    luce: 'Luce soffusa',
    giorniAcqua: 5,
    ambienteIdeale: 'Bagno luminoso, camera da letto o salotto ombreggiato (ama l’umidità; lontana da correnti e termosifoni)',
    peculiarita: {
      titolo: 'Si muove con la luce',
      testo: 'Di sera alza e ripiega le foglie verso l’alto come mani giunte (nictinastia), per poi riaprirle al mattino.',
    },
  },
  {
    id: 'sansevieria',
    nome: 'Sansevieria',
    articolo: 'una',
    dove: 'casa',
    luce: 'Luce media o bassa',
    giorniAcqua: 18,
    ambienteIdeale: 'Camera da letto, ingresso o corridoio luminoso',
    peculiarita: {
      titolo: 'Risparmio d’acqua notturno',
      testo: 'Accumula acqua nelle foglie carnose e apre gli stomi soprattutto di notte per perdere meno umidità possibile.',
    },
  },
  {
    id: 'monstera',
    nome: 'Monstera deliciosa',
    articolo: 'una',
    dove: 'casa',
    luce: 'Luce viva indiretta',
    giorniAcqua: 8,
    ambienteIdeale: 'Salotto o studio ampio vicino a una finestra schermata da una tenda',
    peculiarita: {
      titolo: 'Foglie bucate su misura',
      testo: 'Nasce con foglie intere; crescendo le buca per far filtrare la luce e resistere meglio al vento tropicale.',
    },
  },
  {
    id: 'pothos',
    nome: 'Pothos',
    articolo: 'un',
    dove: 'casa',
    luce: 'Luce filtrata',
    giorniAcqua: 8,
    ambienteIdeale: 'Libreria in salotto, mensola alta in cucina o studio (evita il sole diretto)',
    peculiarita: {
      titolo: 'Si moltiplica da un ramo',
      testo: 'Un pezzetto tagliato sotto un nodo e messo in un bicchiere d’acqua mette radici e diventa una pianta nuova.',
    },
  },
  {
    id: 'basilico',
    nome: 'Basilico',
    articolo: 'un',
    dove: 'fuori',
    luce: 'Sole diretto',
    giorniAcqua: 2,
    ambienteIdeale: 'Davanzale di cucina esposto a sud/sud-est o balcone soleggiato, riparato dal vento forte',
    peculiarita: {
      titolo: 'Più lo cimi, più si infoltisce',
      testo: 'Spuntare la cima prima che fiorisca lo stimola a ramificare lateralmente e a restare più profumato.',
    },
  },
  {
    id: 'rosmarino',
    nome: 'Rosmarino',
    articolo: 'un',
    dove: 'fuori',
    luce: 'Pieno sole',
    giorniAcqua: 6,
    ambienteIdeale: 'Balcone a pieno sole, terrazzo o aiuola ben drenata',
    peculiarita: {
      titolo: 'Scudo resinoso',
      testo: 'Gli oli aromatici nelle foglie ad ago trattengono l’acqua sotto il sole forte; in latino il nome significa “rugiada del mare”.',
    },
  },
  {
    id: 'lavanda',
    nome: 'Lavanda',
    articolo: 'una',
    dove: 'fuori',
    luce: 'Pieno sole',
    giorniAcqua: 8,
    ambienteIdeale: 'Balcone assolato, davanzale esterno o giardino secco e ventilato',
    peculiarita: {
      titolo: 'Profumo a rilascio rapido',
      testo: 'Minuscoli serbatoi sui fiori concentrano l’olio essenziale: sprigiona aroma appena viene sfiorato e attira api e farfalle.',
    },
  },
  {
    id: 'ficus',
    nome: 'Ficus',
    articolo: 'un',
    dove: 'casa',
    luce: 'Luce diffusa',
    giorniAcqua: 7,
    ambienteIdeale: 'Salotto o ingresso luminoso, sempre nello stesso punto (lontano da correnti e termosifoni)',
    peculiarita: {
      titolo: 'Non ama i traslochi',
      testo: 'Quando cambia posto può perdere parte delle foglie per adattarsi alla nuova luce, poi ne produce di nuove.',
    },
  },
  {
    id: 'spatifillo',
    nome: 'Spatifillo',
    articolo: 'uno',
    dove: 'casa',
    luce: 'Mezz’ombra',
    giorniAcqua: 4,
    ambienteIdeale: 'Bagno con finestra, camera o angolo luminoso senza sole diretto',
    peculiarita: {
      titolo: 'Il fiore che non è un fiore',
      testo: 'La parte bianca è una foglia modificata, la spata: i fiori veri sono minuscoli, sulla spiga al centro.',
    },
  },
  {
    id: 'orchidea',
    nome: 'Orchidea',
    articolo: 'un’',
    dove: 'casa',
    luce: 'Luce filtrata',
    giorniAcqua: 8,
    ambienteIdeale: 'Davanzale a est o finestra schermata da una tenda leggera',
    peculiarita: {
      titolo: 'Radici all’aria',
      testo: 'In natura vive aggrappata agli alberi: le radici assorbono acqua da pioggia e umidità, non dalla terra.',
    },
  },
  {
    id: 'cactus',
    nome: 'Cactus',
    articolo: 'un',
    dove: 'casa',
    luce: 'Pieno sole',
    giorniAcqua: 21,
    ambienteIdeale: 'Davanzale interno molto soleggiato, meglio se fresco d’inverno',
    peculiarita: {
      titolo: 'Foglie diventate spine',
      testo: 'Le spine sono foglie trasformate: ombreggiano il fusto, riducono la perdita d’acqua e scoraggiano gli animali.',
    },
  },
  {
    id: 'stella',
    nome: 'Stella di Natale',
    articolo: 'una',
    dove: 'casa',
    luce: 'Molta luce',
    giorniAcqua: 6,
    ambienteIdeale: 'Stanza luminosa e fresca, lontana da porte, spifferi e termosifoni',
    peculiarita: {
      titolo: 'Il rosso non è un fiore',
      testo: 'Le parti colorate sono foglie, le brattee: si tingono quando le notti si allungano. I fiori veri sono quelli piccoli al centro.',
    },
  },
];

window.LINFARIO_CARATTERI = [
  {
    id: 'calathea-ansiosa',
    specieId: 'calathea',
    titolo: 'L’Ansiosa Cronica',
    rarita: 'comune',
    base: '#1d4e56',
    coloreBordo: '#f28482',
    sfondi: { inCalo: '#543c5c', aSecco: '#692031' },
    frasi: {
      ok: [
        'Ok. Ok. Sto meglio. Ma non era troppa, vero? Era troppa?',
        'Per ora sto bene… ma hai sentito quello spiffero dalla finestra?',
        'Perché mi guardi così? Ho una macchia? È una macchia, vero?',
        'Va tutto bene. Troppo bene. Cosa mi stai nascondendo?',
        'Stasera chiudo le foglie alle nove. Tu controlla il termosifone. Due volte.',
      ],
      inCalo: [
        'Aiuto, il terriccio si sta asciugando. Dimmi che hai acqua filtrata.',
        'Manca un giorno. Un giorno solo! Hai messo la sveglia? Mettine tre.',
        'E se domani ti dimentichi? E se il rubinetto si rompe? E se…',
        'L’umidità è scesa, lo sento. Lo sento sempre un attimo prima degli altri.',
      ],
      aSecco: [
        'Sento già i bordi arricciarsi. È il panico. È tutto finito.',
        'Lo sapevo. Lo avevo detto. Nessuno ascolta mai la Calathea.',
        'Una punta marrone! Eccola! No, aspetta, sono due! Acqua!',
        'Non sono arrotolata, sono in posizione di sicurezza. Fai presto!',
      ],
      troppa: [
        'Lo sapevo! Era troppa! Le radici galleggiano! Galleggiano!',
      ],
      innaffiata: [
        'Grazie, respiro… dimmi che non era acqua fredda di rubinetto.',
        'Ok. Ok. Sto meglio. Ma non era troppa, vero? Era troppa?',
        'Mi sono quasi rilassata. Che strana sensazione, non mi piace.',
        'Salva! Almeno fino al calcare. Hai pensato al calcare?',
      ],
    },
  },
  {
    id: 'calathea-meteoropatica',
    specieId: 'calathea',
    titolo: 'La Meteoropatica',
    rarita: 'comune',
    base: '#27404f',
    coloreBordo: '#9cc9dc',
    frasi: {
      ok: [
        'Si è alzato uno spiffero di mezzo grado. È stato bello conoscerti.',
        'Oggi sereno variabile. Parlo di me, non del cielo.',
      ],
      inCalo: [
        'La pressione cala e anche l’umidità nel vaso. Vedi tu se è un caso.',
      ],
      aSecco: [
        'Allerta siccità, livello massimo. Le foglie si chiudono a ombrello al contrario.',
      ],
      troppa: [
        'Ho chiesto umidità, non un monsone. Qui sotto si sta formando un lago.',
      ],
    },
  },
  {
    id: 'calathea-critica',
    specieId: 'calathea',
    titolo: 'La Critica d’Arte',
    rarita: 'rara',
    base: '#3f2f4a',
    coloreBordo: '#d9b8e8',
    frasi: {
      ok: [
        'Acqua corretta, esecuzione accettabile. Ma quell’innaffiatoio è un po’ banale.',
        'Le mie foglie sono dipinte a mano. La tua parete, invece, si vede.',
      ],
      inCalo: [
        'Il terriccio vira verso un secco concettuale. Non lo consiglio.',
      ],
      aSecco: [
        'Opera incompiuta: manca l’acqua. Una stella su cinque, per la cornice.',
      ],
      troppa: [
        'Eccesso di materia, nessuna misura. Il sottovaso è un’installazione che non ho autorizzato.',
      ],
    },
  },
  {
    id: 'calathea-regina',
    specieId: 'calathea',
    titolo: 'La Regina del Bosco Notturno',
    rarita: 'esclusiva',
    base: '#1f2a4d',
    coloreBordo: '#a9b8f0',
    frasi: {
      ok: [
        'Le mie foglie si alzano al crepuscolo. Porta la rugiada, non farmi attendere.',
        'Il bosco tace quando ripiego le foglie. Abbassa la voce anche tu.',
      ],
      inCalo: [
        'La rugiada si fa rara. Una regina non chiede due volte.',
      ],
      aSecco: [
        'Il mio regno inaridisce. Vieni con l’acqua, e vieni in ginocchio.',
      ],
      troppa: [
        'Ho chiesto rugiada, non un’inondazione. Fa’ defluire le acque dal mio regno.',
      ],
    },
  },
  {
    id: 'calathea-sindaca',
    specieId: 'calathea',
    titolo: 'La Sindaca del Vapore',
    rarita: 'segreta',
    base: '#1e4a48',
    coloreBordo: '#8fe0d4',
    frasi: {
      ok: [
        'Doccia calda? Apri un po’ la porta che passo a riscuotere l’umidità.',
        'La giunta approva il vapore di stamattina. Verbale umido, seduta sciolta.',
      ],
      inCalo: [
        'Ordinanza: umidità in calo. I cittadini sono pregati di provvedere entro domani.',
      ],
      aSecco: [
        'Dichiaro lo stato di calamità. Si convochi subito l’innaffiatoio.',
      ],
      troppa: [
        'Allagamento in centro. Qualcuno sgomberi il sottovaso, o parte la multa.',
      ],
    },
  },
  {
    id: 'sansevieria-menefreghista',
    specieId: 'sansevieria',
    titolo: 'L’Indistruttibile Menefreghista',
    rarita: 'comune',
    base: '#2f4030',
    coloreBordo: '#a9c79b',
    frasi: {
      ok: [
        'Davvero? Già acqua? Guarda che mi offendo se pensi che sia fragile.',
        'Fai le tue cose. Io faccio le mie, cioè niente.',
      ],
      inCalo: [
        'Sì, sto finendo l’acqua. No, non è un tuo problema. Quasi.',
      ],
      aSecco: [
        'Va bene, adesso un goccio lo prendo. Ma solo perché insisti.',
      ],
      troppa: [
        'Ecco, questa invece mi dà fastidio. Meno affetto e più scolo, grazie.',
      ],
    },
  },
  {
    id: 'sansevieria-guardiana',
    specieId: 'sansevieria',
    titolo: 'La Guardiana della Soglia',
    rarita: 'comune',
    base: '#3a3f2b',
    coloreBordo: '#cdd09a',
    frasi: {
      ok: [
        'Io non muovo una foglia. Controllo chi entra, chi esce e chi mi dimentica.',
        'Tutto tranquillo all’ingresso. Il corriere mi ha guardata con rispetto.',
      ],
      inCalo: [
        'Le scorte del posto di guardia calano. Lo annoto sul registro.',
      ],
      aSecco: [
        'Turno lungo, borraccia vuota. Chi va là? Spero l’acqua.',
      ],
      troppa: [
        'Infiltrazione al piano terra. Asciugare la postazione prima del prossimo turno.',
      ],
    },
  },
  {
    id: 'sansevieria-ceo',
    specieId: 'sansevieria',
    titolo: 'Il CEO Minimalista',
    rarita: 'comune',
    base: '#2c3e3a',
    coloreBordo: '#8fb3a8',
    sfondi: { inCalo: '#4a463d', aSecco: '#523228' },
    frasi: {
      ok: [
        'Massima resa, zero manutenzione. Il miglior investimento in questa stanza.',
        'Cresco in verticale. In orizzontale si sprecano metri quadri.',
        'Nessuna riunione in agenda. È così che si fa fotosintesi.',
        'Ho tagliato i rami superflui prima ancora di averli. Si chiama visione.',
      ],
      inCalo: [
        'Schedula un’innaffiatura nei prossimi giorni. Niente over-watering.',
        'Le riserve idriche calano come da forecast. Preparati al rilascio.',
        'Piccolo promemoria: un bicchiere oggi costa meno di una pianta nuova domani.',
        'Potevo mandarti una mail. Invece te lo dico qui: acqua, a breve.',
      ],
      aSecco: [
        'KPI idrico sotto soglia. Serve un intervento rapido e mirato.',
        'Siamo in deficit. Non di idee: di acqua.',
        'Il progetto “lasciamola seccare” non ha superato la revisione. Chiudiamolo.',
        'Escalation aperta. Il responsabile sei tu, il budget è mezzo litro.',
      ],
      troppa: [
        'Over-delivery non richiesto. Blocca il budget idrico e svuota il sottovaso.',
      ],
      innaffiata: [
        'Ottima execution. Ci riallineiamo tra qualche settimana.',
        'Task chiuso. Trenta secondi di lavoro, settimane di rendita.',
        'Consegna puntuale, zero sprechi nel sottovaso. Così si scala.',
        'Feedback positivo. Il bonus è aria leggermente più elegante.',
      ],
    },
  },
  {
    id: 'sansevieria-eremita',
    specieId: 'sansevieria',
    titolo: 'L’Eremita Minimalista',
    rarita: 'rara',
    base: '#3d3a33',
    coloreBordo: '#d3c7ac',
    frasi: {
      ok: [
        'Meno drammi, meno acqua, più linee dritte. L’eccesso mi disturba.',
        'Un vaso, una foglia, un silenzio. Il resto è arredamento.',
      ],
      inCalo: [
        'Resta poca acqua. È quasi la quantità giusta.',
      ],
      aSecco: [
        'Anche il vuoto ha un limite. Un sorso, senza discorsi.',
      ],
      troppa: [
        'Troppo. Togli l’acqua, poi togli anche il centrino.',
      ],
    },
  },
  {
    id: 'sansevieria-obelisco',
    specieId: 'sansevieria',
    titolo: 'L’Obelisco di Ottone',
    rarita: 'esclusiva',
    base: '#4a3a1c',
    coloreBordo: '#e2bf73',
    frasi: {
      ok: [
        'Ho attraversato decenni senza chiedere permesso. Bagnami solo se ne sei degno.',
        'Le mode passano ai miei piedi. Io resto verticale.',
      ],
      inCalo: [
        'Le mie riserve scendono, non la mia statura. Preparati.',
      ],
      aSecco: [
        'Persino un monumento, ogni tanto, va bagnato. Con solennità.',
      ],
      troppa: [
        'Il ristagno corrode anche l’ottone. Libera subito il basamento.',
      ],
    },
  },
  {
    id: 'sansevieria-turnista',
    specieId: 'sansevieria',
    titolo: 'La Turnista Notturna',
    rarita: 'segreta',
    base: '#25293f',
    coloreBordo: '#b3b9ea',
    frasi: {
      ok: [
        'Zitto, di giorno sto chiusa. Il mio turno comincia a luce spenta.',
        'Stanotte ho lavorato benissimo. Tu russavi, ma non giudico.',
      ],
      inCalo: [
        'La scorta del turno di notte si abbassa. Lascia un appunto sul frigo.',
      ],
      aSecco: [
        'Stanotte sono andata avanti a secco. Un goccio prima di timbrare?',
      ],
      troppa: [
        'Chi ha allagato lo spogliatoio? Così non si lavora, né di giorno né di notte.',
      ],
    },
  },
  {
    id: 'monstera-diva',
    specieId: 'monstera',
    titolo: 'La Diva da Salotto',
    rarita: 'comune',
    base: '#234a35',
    coloreBordo: '#a6d6a4',
    frasi: {
      ok: [
        'Perfetto. Ora spostati che questa foglia nuova merita l’inquadratura migliore.',
        'Ho una foglia in arrivo. Avvisa la stampa.',
      ],
      inCalo: [
        'Il camerino è quasi a secco. Provvedere prima della prossima scena.',
      ],
      aSecco: [
        'Non entro in salotto in queste condizioni. Acqua, e niente fotografi.',
      ],
      troppa: [
        'Volevo un bicchiere, non la piscina della villa. Asciugate il set.',
      ],
    },
  },
  {
    id: 'monstera-conquistatrice',
    specieId: 'monstera',
    titolo: 'La Conquistatrice del Divano',
    rarita: 'comune',
    base: '#3c4522',
    coloreBordo: '#cfd98a',
    frasi: {
      ok: [
        'Ancora un centimetro di ramo e dichiaro indipendenza su metà soggiorno.',
        'Il bracciolo sinistro è mio. Per il destro stiamo trattando.',
      ],
      inCalo: [
        'Le truppe hanno sete e il telecomando è ancora lontano. Rifornimenti.',
      ],
      aSecco: [
        'Campagna sospesa per mancanza d’acqua. Il divano, per ora, è salvo.',
      ],
      troppa: [
        'Il fossato intorno al castello non era richiesto. Drenare subito.',
      ],
    },
  },
  {
    id: 'monstera-vanitosa',
    specieId: 'monstera',
    titolo: 'La Diva del Design',
    rarita: 'comune',
    base: '#184e3d',
    coloreBordo: '#f4a261',
    sfondi: { inCalo: '#6e3f28', aSecco: '#6b1d2f' },
    frasi: {
      ok: [
        'I miei tagli oggi sono iconici. Merito un posto in prima pagina.',
        'Luce indiretta, parete neutra, io. Il resto dell’arredo è superfluo.',
        'I buchi nelle foglie non sono un difetto. Sono spazio negativo, tesoro.',
        'Quel cuscino accanto a me stona. Uno dei due deve andarsene, e non sono io.',
      ],
      inCalo: [
        'Sento le punte poco Instagrammabili. Corriamo ai ripari.',
        'Il terriccio sta virando su un beige che non ho approvato.',
        'Prima che tu lo chieda: no, il look “vissuto” non mi dona.',
        'Rimanda pure la foto. L’acqua, invece, mettila in agenda.',
      ],
      aSecco: [
        'Ho i bordi secchi, è una crisi estetica nazionale. Acqua. Ora.',
        'Mi sto arricciando. E non è una scelta di styling.',
        'Così non sono minimalismo, sono abbandono. C’è differenza.',
        'Annulla gli ospiti. Nessuno deve vedermi abbinata a questa siccità.',
      ],
      troppa: [
        'Ristagno? In questo salotto? Svuota subito il sottovaso.',
      ],
      innaffiata: [
        'Ecco, adesso ho di nuovo l’aura da Pinterest.',
        'Finalmente un intervento di restauro degno della mia struttura.',
        'Asciuga il sottovaso, però. Le pozzanghere fanno tanto anni Novanta.',
        'Perfetto. Ora girami di un quarto verso la finestra e sparisci dall’inquadratura.',
      ],
    },
  },
  {
    id: 'monstera-architetta',
    specieId: 'monstera',
    titolo: 'L’Architetta Tropicale',
    rarita: 'rara',
    base: '#1f4648',
    coloreBordo: '#93d1c8',
    frasi: {
      ok: [
        'Questi buchi non sono difetti: è design funzionale per far passare la luce.',
        'Ho rivisto la pianta del salotto. In entrambi i sensi.',
      ],
      inCalo: [
        'Il progetto prevede acqua a breve. Rispettiamo il cronoprogramma.',
      ],
      aSecco: [
        'Cedimento strutturale delle foglie. Serve un intervento idrico immediato.',
      ],
      troppa: [
        'Errore di drenaggio in fondazione. Chi ha firmato questo sottovaso?',
      ],
    },
  },
  {
    id: 'monstera-smoking',
    specieId: 'monstera',
    titolo: 'La Giungla in Smoking',
    rarita: 'esclusiva',
    base: '#22302c',
    coloreBordo: '#c9d6cf',
    frasi: {
      ok: [
        'Presenza scenica impeccabile, zero volgarità. Ma non lasciarmi all’angolo.',
        'Selvaggia, sì. Ma con il papillon.',
      ],
      inCalo: [
        'Il mio bicchiere è mezzo vuoto. Un buon padrone di casa se ne accorge.',
      ],
      aSecco: [
        'Una signora non si affloscia. Si inclina con stile e aspetta l’acqua.',
      ],
      troppa: [
        'Apprezzo la generosità, ma lo smoking non si lava in ammollo.',
      ],
    },
  },
  {
    id: 'monstera-mostro',
    specieId: 'monstera',
    titolo: 'Il Mostro Gentile',
    rarita: 'segreta',
    base: '#3a2f52',
    coloreBordo: '#c4b1f0',
    frasi: {
      ok: [
        'Mi chiamano Monstera per far scena. Mi basta luce buona e un po’ di spazio.',
        'Se di notte senti un fruscio sono io che saluto. Buonanotte.',
      ],
      inCalo: [
        'Scusa il disturbo. Avrei un po’ sete, ma prima finisci pure la puntata.',
      ],
      aSecco: [
        'Grrr. Cioè, volevo dire: avresti dell’acqua, per piacere?',
      ],
      troppa: [
        'Sei tanto caro, ma ho i piedi a mollo. Mi aiuti ad asciugarli?',
      ],
    },
  },
  {
    id: 'pothos-coinquilino',
    specieId: 'pothos',
    titolo: 'Il Coinquilino alla Mano',
    rarita: 'comune',
    base: '#26483a',
    coloreBordo: '#97d3ae',
    frasi: {
      ok: [
        'Grazie! Ti ricambio con altri dieci centimetri di ramo verso la mensola.',
        'Tutto bene qui. Ho tenuto d’occhio la libreria, non è passato nessuno.',
      ],
      inCalo: [
        'Se vai in cucina, porti qualcosa anche a me? Senza fretta.',
      ],
      aSecco: [
        'Non volevo dirtelo, ma in casa è finita l’acqua. La mia, intendo.',
      ],
      troppa: [
        'Gentilissimo, davvero, ma sono pieno. Svuoti tu il sottovaso?',
      ],
    },
  },
  {
    id: 'pothos-fuggiasco',
    specieId: 'pothos',
    titolo: 'Il Fuggiasco della Libreria',
    rarita: 'comune',
    base: '#2f3f4a',
    coloreBordo: '#a4c4d8',
    frasi: {
      ok: [
        'Ho già adocchiato il lampadario. È solo questione di settimane.',
        'Se qualcuno chiede, io ero dietro i romanzi gialli.',
      ],
      inCalo: [
        'Per scappare servono energie. E le mie stanno finendo.',
      ],
      aSecco: [
        'Mi arrendo. Esco con i rami alzati: datemi da bere.',
      ],
      troppa: [
        'Tentativo di fuga via acqua fallito. Non so nuotare, asciugami.',
      ],
    },
  },
  {
    id: 'pothos-chill',
    specieId: 'pothos',
    titolo: 'Il Sopravvissuto Chill',
    rarita: 'comune',
    base: '#244741',
    coloreBordo: '#7fd1b9',
    sfondi: { inCalo: '#5e5332', aSecco: '#4d3830' },
    frasi: {
      ok: [
        'Tranquillo, sto una crema. Tu piuttosto, hai bevuto?',
        'Sono sopravvissuto a due traslochi e a tuo cugino. Oggi è una passeggiata.',
        'Ho allungato un ramo verso il divano. Senza motivo, mi andava.',
        'Zero programmi, zero problemi. Dovresti provare, ti vedo teso.',
      ],
      inCalo: [
        'Ehi, senza fretta, ma tra un paio di giorni un goccio ci starebbe.',
        'Non è un’emergenza. È più un “se passi dalla cucina, ecco”.',
        'La terra è un po’ secca, il mio umore no. Per ora, dai.',
        'Ti direi di segnartelo, ma poi perdi il foglietto. Ti conosco.',
      ],
      aSecco: [
        'Oh, sono tosto, mica un cactus. Dammela un po’ d’acqua prima che mi scordo come si fa.',
        'Ok, il rilassamento va bene, ma qui mi sto proprio afflosciando.',
        'Nessun rancore, fratello. Però il rubinetto è lì, eh.',
        'Ho visto di peggio. Non spesso, ma ho visto di peggio.',
      ],
      troppa: [
        'Ehi, piano. Così più che una pianta sono una zuppa.',
      ],
      innaffiata: [
        'Top, grazie capo. Ci si risente la prossima settimana.',
        'Ahhh. Ecco, ora posso tornare a non fare niente con più energia.',
        'Visto? Bastava un attimo. E io che non ero nemmeno preoccupato.',
        'Bella lì. Se mi cerchi, sono sullo scaffale. Come sempre.',
      ],
    },
  },
  {
    id: 'pothos-scassinatore',
    specieId: 'pothos',
    titolo: 'Lo Scassinatore Gentile',
    rarita: 'rara',
    base: '#40382a',
    coloreBordo: '#dcc394',
    frasi: {
      ok: [
        'Qualunque vaso mi dai, tempo un mese mi prendo tutto il ripiano con educazione.',
        'Ho spostato il fermalibri di tre centimetri. Prego, non c’è di che.',
      ],
      inCalo: [
        'Permesso? La riserva è quasi vuota. Lascio la porta socchiusa.',
      ],
      aSecco: [
        'Ho forzato la serratura del rubinetto, ma mi mancano le mani. Aiuta tu.',
      ],
      troppa: [
        'Colpo riuscito fin troppo bene. Restituiamo un po’ d’acqua, con discrezione.',
      ],
    },
  },
  {
    id: 'pothos-edera',
    specieId: 'pothos',
    titolo: 'L’Edera d’Oro',
    rarita: 'esclusiva',
    base: '#4c401a',
    coloreBordo: '#ecd06f',
    frasi: {
      ok: [
        'Brillo dove gli altri si arrendono. Trattami come un gioiello da mensola.',
        'Ventiquattro carati di fogliame. Spolverare con garbo.',
      ],
      inCalo: [
        'La lucentezza cala di mezzo carato. Provvedi prima che si noti.',
      ],
      aSecco: [
        'Un gioiello opaco è solo un sasso. Acqua, gioielliere.',
      ],
      troppa: [
        'L’oro non arrugginisce, le radici sì. Meno acqua, per favore.',
      ],
    },
  },
  {
    id: 'pothos-immortale',
    specieId: 'pothos',
    titolo: 'L’Immortale del Bicchiere',
    rarita: 'segreta',
    base: '#1d4352',
    coloreBordo: '#8fd4ea',
    frasi: {
      ok: [
        'Tagliami un pezzetto e mettimi in acqua: divento due. Non mi fermi così.',
        'Ho una copia di me in cucina e una in bagno. Il piano procede.',
      ],
      inCalo: [
        'Il bicchiere è mezzo vuoto. Io resto ottimista, ma riempilo.',
      ],
      aSecco: [
        'Non posso morire, però posso lamentarmi. Acqua.',
      ],
      troppa: [
        'Vivo benissimo in un bicchiere, non in un pantano. C’è differenza.',
      ],
    },
  },
  {
    id: 'basilico-drammatica',
    specieId: 'basilico',
    titolo: 'La Drammatica da Teatrino',
    rarita: 'comune',
    base: '#4a2440',
    coloreBordo: '#eeb0d6',
    frasi: {
      ok: [
        'Miracolo! Risorgo dalle ceneri. Profumo già di pesto, sentito?',
        'Secondo atto: la protagonista mette una foglia nuova. Il pubblico piange.',
      ],
      inCalo: [
        'Una nube si addensa sul finale. O portano l’acqua, o cala il sipario.',
      ],
      aSecco: [
        'Svengo! Qui, sul davanzale, davanti a tutti! Un innaffiatoio, presto!',
      ],
      troppa: [
        'Affogo in scena! Non era previsto dal copione! Svuotate il sottovaso!',
      ],
    },
  },
  {
    id: 'basilico-chef',
    specieId: 'basilico',
    titolo: 'Lo Chef Sotto Pressione',
    rarita: 'comune',
    base: '#2c4a25',
    coloreBordo: '#b5dc93',
    frasi: {
      ok: [
        'Prima di avvicinare le forbici controlla la ricetta. Le foglie giovani non si sprecano.',
        'Servizio in corso! Fuori dalla cucina chi non profuma!',
      ],
      inCalo: [
        'Manca acqua in linea! Chi doveva rifornire la postazione?',
      ],
      aSecco: [
        'Cucina ferma! Senz’acqua non esce neanche una bruschetta!',
      ],
      troppa: [
        'Chi ha allagato la cucina?! Questo è un vaso, non una minestra!',
      ],
    },
  },
  {
    id: 'basilico-nonna',
    specieId: 'basilico',
    titolo: 'La Nonna',
    rarita: 'comune',
    base: '#2a5724',
    coloreBordo: '#f4d35e',
    sfondi: { inCalo: '#70531c', aSecco: '#6e261b' },
    frasi: {
      ok: [
        'Bravo tesoro, così cresco bello profumato per la pasta.',
        'Che bel sole oggi. Tu però mettiti la maglia, che poi prendi freddo.',
        'Cimami ogni tanto, gioia, che divento più folta. E i fiorellini levameli.',
        'Io sto bene, non ti preoccupare per me. Piuttosto, tu la mangi la verdura?',
      ],
      inCalo: [
        'Hai mangiato? E io? Domani mi dai un po’ d’acqua, eh.',
        'Non voglio disturbare, lo so che hai da fare. Però la terra è asciutta.',
        'Il figlio della vicina la sua pianta la bagna sempre. Così, per dire.',
        'Fatti un nodo al fazzoletto, tesoro: domani acqua alla nonna.',
      ],
      aSecco: [
        'Mi stai lasciando morire di sete sul balcone. Dopo però il pesto lo vuoi.',
        'No no, fai con comodo. Io intanto mi affloscio qui, da sola.',
        'Ho cresciuto trenta foglie con sacrificio, e guarda come mi ritrovo.',
        'Non sono arrabbiata, tesoro. Sono solo molto, molto secca.',
      ],
      troppa: [
        'Tesoro, basta, sono piena. Questa volta dico sul serio.',
      ],
      innaffiata: [
        'Ecco, adesso sì. Prendi due foglie che sei sciupato.',
        'Che caro. Lo dicevo io che eri il mio preferito.',
        'Grazie, gioia. Ne avanza un goccio? Dallo anche a quella secca lì accanto.',
        'Adesso mi riprendo e domenica facciamo il sugo. Porta il pane.',
      ],
    },
  },
  {
    id: 'basilico-primadonna',
    specieId: 'basilico',
    titolo: 'La Prima Donna del Davanzale',
    rarita: 'rara',
    base: '#5a2836',
    coloreBordo: '#f3b0ba',
    frasi: {
      ok: [
        'Se il sole cala mezz’ora sviene metà palco. Applausi e innaffiatoio, grazie.',
        'Il geranio di fronte mi copia la posa. Che tenerezza.',
      ],
      inCalo: [
        'La mia acqua era attesa in camerino. Non mi si fa aspettare.',
      ],
      aSecco: [
        'Mi affloscio, ma di profilo. E ora, l’acqua.',
      ],
      troppa: [
        'Ho chiesto uno scroscio di applausi. Di applausi.',
      ],
    },
  },
  {
    id: 'basilico-oro',
    specieId: 'basilico',
    titolo: 'L’Oro Verde della Riviera',
    rarita: 'esclusiva',
    base: '#1f4a3c',
    coloreBordo: '#9fe0b4',
    frasi: {
      ok: [
        'Aria calda, sole pieno e niente ristagni. Il mio profumo vale il biglietto.',
        'Brezza di mare, luce piena. La Riviera sono io.',
      ],
      inCalo: [
        'La stagione è alta e la riserva è bassa. Provvedere con eleganza.',
      ],
      aSecco: [
        'Riviera in secca. Senz’acqua, il profumo parte e non torna.',
      ],
      troppa: [
        'Il mare lo preferisco davanti, non dentro al vaso.',
      ],
    },
  },
  {
    id: 'basilico-martire',
    specieId: 'basilico',
    titolo: 'Il Martire della Caprese',
    rarita: 'segreta',
    base: '#54251f',
    coloreBordo: '#f5b39c',
    frasi: {
      ok: [
        'Una foglia oggi, due domani… va bene, ma almeno usa la mozzarella giusta.',
        'Sento aprire il frigorifero. È giunta la mia ora?',
      ],
      inCalo: [
        'Mi sacrifico per la tavola e nessuno mi versa un goccio. Tipico.',
      ],
      aSecco: [
        'Offro le foglie, il profumo e la vita. In cambio chiedo solo acqua.',
      ],
      troppa: [
        'Prima mi sfogli, poi mi anneghi. Quale peccato sto espiando?',
      ],
    },
  },
  {
    id: 'rosmarino-veterano',
    specieId: 'rosmarino',
    titolo: 'Il Veterano Stoico',
    rarita: 'comune',
    base: '#34412f',
    coloreBordo: '#b3c6a0',
    frasi: {
      ok: [
        'Ricevuto. Niente eccessi: i ristagni non fanno per i tipi tosti.',
        'Pioggia, vento, traslochi. Ho visto tutto. Avanti così.',
      ],
      inCalo: [
        'Borraccia a metà. Nessun allarme, solo un rapporto.',
      ],
      aSecco: [
        'Ho resistito a estati peggiori. Però adesso passami l’acqua.',
      ],
      troppa: [
        'Trincea allagata. Drenare la posizione e non ripetere.',
      ],
    },
  },
  {
    id: 'rosmarino-marinaio',
    specieId: 'rosmarino',
    titolo: 'Il Marinaio della Costa',
    rarita: 'comune',
    base: '#1f3f57',
    coloreBordo: '#9ccbe8',
    frasi: {
      ok: [
        'Sole, vento e poca acqua. Se ti sembra che soffra, probabilmente sto benissimo.',
        'Vento da sud-est, foglie salde. Si naviga a vista del balcone.',
      ],
      inCalo: [
        'La cambusa si svuota. Alla prossima boa facciamo scorta.',
      ],
      aSecco: [
        'Acqua ovunque, diceva la canzone. Qui neanche una goccia, capitano.',
      ],
      troppa: [
        'Imbarchiamo acqua! Tutti ai secchi, si svuota il sottovaso!',
      ],
    },
  },
  {
    id: 'rosmarino-geometra',
    specieId: 'rosmarino',
    titolo: 'Il Geometra dei Cespugli',
    rarita: 'rara',
    base: '#3c3f45',
    coloreBordo: '#c3cad3',
    frasi: {
      ok: [
        'Sole dritto, terreno drenato al millimetro. Odio chi bagna alla cieca.',
        'Ramo di sinistra fuori asse di due gradi. Poi ci penso io.',
      ],
      inCalo: [
        'Livello in calo, come da tabella. Prepara la quantità esatta.',
      ],
      aSecco: [
        'Terreno sotto quota. Acqua alla base, distribuita in modo uniforme.',
      ],
      troppa: [
        'Fuori tolleranza! Avevo indicato una misura, non una stima.',
      ],
    },
  },
  {
    id: 'rosmarino-scettro',
    specieId: 'rosmarino',
    titolo: 'Lo Scettro del Mediterraneo',
    rarita: 'esclusiva',
    base: '#46331f',
    coloreBordo: '#e6b987',
    frasi: {
      ok: [
        'Le mie radici conoscono roccia ed estate lunga. Servono luce vera e mano ferma.',
        'Dove cresco io, l’estate chiede udienza.',
      ],
      inCalo: [
        'La terra si fa polvere. È quasi tempo del tributo.',
      ],
      aSecco: [
        'Anche la roccia più antica attende la pioggia. Portala tu.',
      ],
      troppa: [
        'Non sono nato in una palude. Restituisci l’acqua al mare.',
      ],
    },
  },
  {
    id: 'rosmarino-custode',
    specieId: 'rosmarino',
    titolo: 'Il Custode delle Patate al Forno',
    rarita: 'segreta',
    base: '#523216',
    coloreBordo: '#f5c07e',
    frasi: {
      ok: [
        'Sì, faccio anche poesia botanica. Ma mi hai preso per la teglia di domenica.',
        'Duecento gradi, quaranta minuti, un rametto. Il resto è filosofia.',
      ],
      inCalo: [
        'La domenica si avvicina e io mi sto asciugando. Pensa alle patate.',
      ],
      aSecco: [
        'Così secco sono già pronto per il barattolo. Non era il patto.',
      ],
      troppa: [
        'Le patate vanno arrostite, non lessate. Vale anche per me.',
      ],
    },
  },
  {
    id: 'lavanda-guru',
    specieId: 'lavanda',
    titolo: 'La Guru Zen',
    rarita: 'comune',
    base: '#3b3357',
    coloreBordo: '#c6b8f2',
    frasi: {
      ok: [
        'Inspira. Espira. Il terriccio ha ritrovato il suo equilibrio.',
        'Lascia andare. No, non il vaso.',
      ],
      inCalo: [
        'Osserva la terra che si asciuga. Accogli il pensiero. Poi prendi l’acqua.',
      ],
      aSecco: [
        'Ho raggiunto il vuoto interiore. Anche nel vaso. Riempilo.',
      ],
      troppa: [
        'Hai dato troppo. Ora pratica il distacco, dal sottovaso.',
      ],
    },
  },
  {
    id: 'lavanda-centralinista',
    specieId: 'lavanda',
    titolo: 'La Centralinista delle Api',
    rarita: 'comune',
    base: '#4a3f1f',
    coloreBordo: '#eed587',
    frasi: {
      ok: [
        'Tutti in linea, il nettare apre alle otto. Intanto, niente docce sulle foglie.',
        'Attenda in linea, prego. Ho un bombo sull’altra.',
      ],
      inCalo: [
        'Avviso ai clienti: scorte d’acqua limitate. Premere uno per l’innaffiatoio.',
      ],
      aSecco: [
        'Linea interrotta per siccità. Il primo operatore libero porti da bere.',
      ],
      troppa: [
        'Centralino allagato. La sua acqua è importante per noi, ma non tutta insieme.',
      ],
    },
  },
  {
    id: 'lavanda-profumiera',
    specieId: 'lavanda',
    titolo: 'La Profumiera di Grasse',
    rarita: 'rara',
    base: '#4d2f4c',
    coloreBordo: '#ecb9e4',
    frasi: {
      ok: [
        'Il mio aroma non si spreca nell’ombra: voglio sole pieno per rendere al meglio.',
        'Note di testa: sole. Note di cuore: vento. Note di fondo: pazienza.',
      ],
      inCalo: [
        'La formula perde equilibrio. Manca una punta d’acqua, a breve.',
      ],
      aSecco: [
        'Essenza troppo concentrata, quasi secca. Diluire con discrezione.',
      ],
      troppa: [
        'Un’essenza annacquata non si vende. Lascia asciugare tutto.',
      ],
    },
  },
  {
    id: 'lavanda-duchessa',
    specieId: 'lavanda',
    titolo: 'La Duchessa dei Campi Viola',
    rarita: 'esclusiva',
    base: '#452a5e',
    coloreBordo: '#d6b4fa',
    frasi: {
      ok: [
        'Vento leggero e pietra tiepida. Non chiedermi di stare chiusa tra quattro mura.',
        'I miei campi arrivano fin dove guardi. Il balcone è la residenza estiva.',
      ],
      inCalo: [
        'Si informi la servitù: l’acqua andrà servita a breve.',
      ],
      aSecco: [
        'Una duchessa non ha sete. Constata un ritardo.',
      ],
      troppa: [
        'Le terme non erano in programma. Si asciughi, e si taccia.',
      ],
    },
  },
  {
    id: 'lavanda-armadio',
    specieId: 'lavanda',
    titolo: 'La Guardiana dell’Armadio',
    rarita: 'segreta',
    base: '#3a3a4a',
    coloreBordo: '#c9c6e6',
    frasi: {
      ok: [
        'D’estate attiro api e farfalle, d’inverno salvo i maglioni. Merito rispetto.',
        'Una tarma ha bussato stanotte. Non busserà più.',
      ],
      inCalo: [
        'Sto finendo le scorte. Ricorda chi protegge il tuo cachemire.',
      ],
      aSecco: [
        'Senz’acqua abbandono il posto. Le tarme sono già informate.',
      ],
      troppa: [
        'Umidità nell’armadio? Mai! Asciuga tutto, prima che si offenda la lana.',
      ],
    },
  },
  {
    id: 'ficus-saggio',
    specieId: 'ficus',
    titolo: 'Il Saggio Ironico',
    rarita: 'comune',
    base: '#1f3d2b',
    coloreBordo: '#a3c9a8',
    sfondi: { inCalo: '#5c4a1e', aSecco: '#5c2618' },
    frasi: {
      ok: [
        'Radici umide, mente lucida. Non rovinare questo raro equilibrio.',
        'Ho smesso di cercare il senso della vita. Mi basta non essere spostato.',
        'Tu corri tutto il giorno. Io sto fermo. Guarda chi dei due è più verde.',
        'La saggezza è sapere quando non fare nulla. Oggi, per esempio: posa l’annaffiatoio.',
      ],
      inCalo: [
        'La terra si sta asciugando. La tua memoria, temo, ancora di più.',
        'Un giorno mi berrò le tue scuse. Preferirei acqua.',
        'Prevedo un futuro arido. Non è filosofia, è il vaso.',
        'Tutto scorre, diceva Eraclito. Qui, ultimamente, molto poco.',
      ],
      aSecco: [
        'Non chiedo l’immortalità, solo un bicchiere d’acqua prima del tramonto.',
        'Socrate almeno ebbe qualcosa da bere.',
        'So di non sapere. Ma so di avere sete.',
        'Ho perdonato molte cose. Questa la sto ancora valutando.',
      ],
      troppa: [
        'Anche il Nilo straripa, ma sa quando smettere. Impara da lui.',
      ],
      innaffiata: [
        'Finalmente. Ti concedo altri sette giorni di stima.',
        'Vedi? La virtù era a due passi dal rubinetto.',
        'Rinasco. Senza entusiasmo, ma rinasco.',
        'Un gesto semplice, tardivo, quasi nobile. Quasi.',
      ],
    },
  },
  {
    id: 'ficus-straficu',
    specieId: 'ficus',
    titolo: 'Lo Straficu',
    rarita: 'comune',
    base: '#0f3d4c',
    coloreBordo: '#f2c14e',
    sfondi: { inCalo: '#6b4f12', aSecco: '#5e1c2b' },
    frasi: {
      ok: [
        'Foglie lucide, profilo perfetto. Lo so, ti distraggono mentre lavori.',
        'Non sono in posa. È proprio la mia faccia. Cioè, la mia chioma.',
        'La luce mi cerca. Io mi lascio trovare, sempre di tre quarti.',
        'Oggi niente autografi. Però una foto da lontano te la concedo.',
      ],
      inCalo: [
        'Sto iniziando a perdere un po’ di glow. Non vorrai farmi sfigurare.',
        'Il mio lato migliore è ancora il sinistro, ma il destro chiede acqua.',
        'Tra poco si gira la scena della doccia. Prepara l’annaffiatoio.',
        'Senti, bello, il mio contratto prevede idratazione regolare. Pagina due.',
      ],
      aSecco: [
        'Senza idratazione non rendo in camera. Muoviti, manager.',
        'Spegnete i riflettori. Così secco non mi deve vedere nessuno.',
        'Sono passato da copertina a segnalibro. Fai qualcosa.',
        'Anche da assetato resto un figo. Ma adesso stiamo esagerando.',
      ],
      troppa: [
        'Effetto bagnato sì, effetto palude no. Rifacciamo la scena.',
      ],
      innaffiata: [
        'Così si fa. Torno a splendere per te, prego.',
        'Ok, ragazzi, ricominciamo: luci, vento tra le foglie, azione.',
        'Bagnato sto ancora meglio. Era difficile, eppure eccoci.',
        'Senti che freschezza. Potrei fare la pubblicità di me stesso.',
      ],
    },
  },
  {
    id: 'ficus-gangster',
    specieId: 'ficus',
    titolo: 'Il Boss di Bangkok',
    rarita: 'comune',
    base: '#14362d',
    coloreBordo: '#d4af37',
    sfondi: { inCalo: '#5c4618', aSecco: '#4f1515' },
    frasi: {
      ok: [
        'Il vaso è in ordine. Tu porti rispetto, io porto ombra.',
        'Da questo davanzale a quella libreria: tutto territorio mio. La polvere paga l’affitto.',
        'Il cactus non parla, il potos non sa niente. Mi piace questo salotto.',
        'Oggi nessuno mi ha spostato. Scelta saggia. Molto saggia.',
      ],
      inCalo: [
        'Un debito è un debito. Entro due giorni voglio l’acqua sul tavolo.',
        'I miei ragazzi, le radici, cominciano a fare domande.',
        'Ti concedo una dilazione. Gli interessi si pagano in millilitri.',
        'Sento odore di terra asciutta. E di scuse. Preferisco la prima.',
      ],
      aSecco: [
        'Le mie foglie non dimenticano. Sbrigati con quell’innaffiatoio.',
        'Il debito è scaduto. Ho già lasciato cadere una foglia: è un avvertimento.',
        'Mi hai guardato negli occhi e hai bevuto l’ultimo bicchiere. Davanti a me.',
        'Ci vediamo al lavandino. Vieni da solo. Porta l’acqua.',
      ],
      troppa: [
        'Ho chiesto un tributo, non un’alluvione. Rispetta gli accordi.',
      ],
      innaffiata: [
        'Affare chiuso. Oggi hai guadagnato la mia protezione.',
        'Il debito è saldato. Per sette giorni non ci siamo mai visti.',
        'Rispetto. Da oggi nessun moscerino ti darà fastidio. Forse.',
        'Ora sei di famiglia. La famiglia annaffia ogni settimana.',
      ],
    },
  },
  {
    id: 'spatifillo-drammatica',
    specieId: 'spatifillo',
    titolo: 'La Melodrammatica',
    rarita: 'comune',
    base: '#2b3a55',
    coloreBordo: '#c8b6ff',
    sfondi: { inCalo: '#4f3252', aSecco: '#591621' },
    frasi: {
      ok: [
        'Respiro ancora… per oggi il destino mi è benevolo.',
        'Sono felice. Lo dico piano, ché la sventura ha l’udito fino.',
        'Che pace, che luce! Di certo sta per accadere qualcosa di terribile.',
        'Ho fatto un fiore bianco. Servirà, un giorno, per il mio addio.',
      ],
      inCalo: [
        'Sento già le forze abbandonarmi. Non dimenticare chi ti ama.',
        'Un’ombra attraversa il terriccio. Domani, forse, sarà troppo tardi!',
        'Le mie foglie tremano. È il presagio, o hai aperto la finestra?',
        'Va’ pure, vivi la tua vita. Io resterò qui, ad asciugarmi in silenzio.',
      ],
      aSecco: [
        'Addio, mondo crudele. Abbasso le foglie in segno di lutto.',
        'Crollo! Che qualcuno chiami un medico, un prete, un annaffiatoio!',
        'Così finisce la mia storia: a un metro e mezzo dal lavandino.',
        'Dite a tutti che ho sofferto. E dite anche chi è stato.',
      ],
      troppa: [
        'Annego! Dal deserto al naufragio, senza nemmeno un intervallo!',
      ],
      innaffiata: [
        'Un miracolo! Torno dal regno delle ombre… per tre giorni.',
        'Acqua! Dunque mi amavi! Sipario, applausi, lacrime!',
        'Risorgo! Avevo già scritto il testamento: a te lasciavo il sottovaso.',
        'Le mie foglie si rialzano! Il terzo atto può cominciare.',
      ],
    },
  },
  {
    id: 'orchidea-prof',
    specieId: 'orchidea',
    titolo: 'La Professoressa',
    rarita: 'comune',
    base: '#3d2c52',
    coloreBordo: '#d4a5ff',
    sfondi: { inCalo: '#5e4624', aSecco: '#4d1f35' },
    frasi: {
      ok: [
        'Turgore cellulare ottimale. Ottima esecuzione, voto otto.',
        'La fotosintesi procede. Non disturbare, è una materia seria.',
        'Radici verdi e sode: idratazione corretta. Questo sarà nel compito.',
        'Il vaso è trasparente per osservare le radici, non per fare arredamento. Prendi nota.',
      ],
      inCalo: [
        'Tra poco il substrato sarà troppo arido. Controlla le radici: se sono grigie, intervieni.',
        'Ripasso: corteccia asciutta e vaso leggero indicano che cosa? Esatto. Preparati.',
        'La scadenza si avvicina. E non accetto giustificazioni firmate dai genitori.',
        'Procurati acqua a temperatura ambiente. Il ghiaccio lo lasciamo agli aperitivi.',
      ],
      aSecco: [
        'Stiamo sfidando le leggi della fisiologia vegetale. Niente ristagni, solo immersione controllata.',
        'Radici argentee, foglie molli. La diagnosi è semplice: non hai studiato.',
        'Insufficiente. Si recupera con dieci minuti di immersione e un drenaggio accurato.',
        'Le mie cellule perdono turgore e tu perdi punti. Vogliamo rimediare?',
      ],
      troppa: [
        'Eccesso idrico. Le radici rischiano e il voto pure: svuota il coprivaso.',
      ],
      innaffiata: [
        'Bene. Spero tu abbia usato acqua poco calcarea, come da protocollo.',
        'Procedura corretta. Ora lascia scolare: il ristagno è un errore da matita blu.',
        'Assorbimento radicale in corso. Vedi che, quando ti applichi, i risultati arrivano?',
        'Promossa l’irrigazione. Sul tempismo, invece, ci rivediamo a settembre.',
      ],
    },
  },
  {
    id: 'cactus-duro',
    specieId: 'cactus',
    titolo: 'Il Duro del Deserto',
    rarita: 'comune',
    base: '#3d4d2e',
    coloreBordo: '#d9a05b',
    sfondi: { inCalo: '#6e5529', aSecco: '#5c2e1c' },
    frasi: {
      ok: [
        'Tutto tranquillo. Non esagerare con le attenzioni, mi innervosisce.',
        'Io, il sole e il silenzio. In tre stiamo già larghi.',
        'Le spine non sono cattiveria. Sono confini.',
        'Un tizio una volta mi ha parlato per un’ora. Ho retto anche quello.',
      ],
      inCalo: [
        'Tra qualche giorno un goccio ci sta. Senza scene.',
        'La borraccia si fa leggera. Non è una lamentela. È un fatto.',
        'Vedo una nuvola all’orizzonte. Spero sia tu con l’acqua.',
        'Non ho bisogno di nessuno. Però tieniti nei paraggi, forestiero.',
      ],
      aSecco: [
        'Resisto al deserto, ma un sorso adesso non lo rifiuto.',
        'Ho visto un miraggio. Aveva la forma del tuo annaffiatoio.',
        'Un vero duro non chiede. Quindi fai finta di aver capito da solo.',
        'Questo vaso è troppo piccolo per me e per la siccità.',
      ],
      troppa: [
        'Troppa. Nel deserto, per molto meno, si cambia città.',
      ],
      innaffiata: [
        'Bene. Ora lasciami in pace per tre settimane.',
        'Ti devo un favore. Non farci l’abitudine.',
        'Buona, quest’acqua. Non dirò altro.',
        'Hai fatto la tua parte. Il tramonto è da quella parte.',
      ],
    },
  },
  {
    id: 'stella-stagionale',
    specieId: 'stella',
    titolo: 'La Stagionale',
    rarita: 'comune',
    base: '#6b1d2f',
    coloreBordo: '#f4c063',
    sfondi: { inCalo: '#592b3b', aSecco: '#3d2c2e' },
    frasi: {
      ok: [
        'Non sono solo un centrotavola. Guardami splendere anche fuori stagione.',
        'Il panettone è finito, le lucine sono in cantina. Io sono ancora qui.',
        'Ho chiesto un contratto a tempo indeterminato. Attendo con eleganza.',
        'Se divento tutta verde non sono un’altra. Sono io, in borghese.',
      ],
      inCalo: [
        'Se mi dimentichi adesso, so già come va a finire a gennaio.',
        'Ho visto sparire l’albero, il presepe e il vischio. Non farmi fare domande.',
        'Tra un paio di giorni avrò sete. Lo dico ora, finché qualcuno mi guarda.',
        'Il terriccio si asciuga e tu guardi già le uova di Pasqua. Noto tutto.',
      ],
      aSecco: [
        'Trattami come un’ospite fissa, non come una decorazione. Acqua, grazie.',
        'Ecco, ci siamo: la famosa sorte della pianta regalata. Smentiscila.',
        'Le palline almeno le rimettono nella scatola. A me basta un bicchiere.',
        'Sto perdendo le foglie, non la dignità. Ma il margine è sottile.',
      ],
      troppa: [
        'Volevo restare oltre le feste, non finire in ammollo fino a Pasqua.',
      ],
      innaffiata: [
        'Bravissimo. Hai ufficialmente battuto le statistiche.',
        'Altri sei giorni garantiti. È quasi una proroga.',
        'Grazie. Al prossimo Natale voglio esserci da veterana.',
        'Che gesto fuori stagione. I migliori lo sono sempre.',
      ],
    },
  },
];

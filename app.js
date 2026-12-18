(() => {
  const $ = (id) => document.getElementById(id);
  const G = window.KrydsGenerator;

  const CATS = {
    intern: 'Interne jokes (Thea)', sunelouise: 'Sune & Louise (interne jokes)', kbh: 'København & bagerier', kaffe: 'Kaffe', bøger: 'Bøger & romantasy',
    etymologi: 'Etymologi', gossip: 'Celeb-gossip', pop: 'Popkultur', slang: 'Slang & Gen Z',
    film: 'Film', ordsprog: 'Ordsprog & udtryk', citater: 'Filmcitater', titler: 'Titler med hul', navne: 'Kendisnavne', logoer: 'Logoer', viden: 'Almen viden', y2k: 'Y2K (1997–2008)', reality: 'Reality-tv', astro: 'Astrologi', mode: 'Mode & skønhed', barnetv: 'Nostalgisk børne-tv', hovedstader: 'Hovedstæder', rejser: 'Rejser', historie: 'Danmarkshistorie', sten: 'Sten & geologi', natur: 'Natur', fransk: 'Fransk køkken',
    spicy: '🌶️ Spicy', vin: 'Vin', kunst: 'Kunst & museer', musical: 'Musicals & teater', wellness: 'Wellness & self-care', planter: 'Stueplanter', medicin: 'Medicin & sygdom', jul: '🎄 Jul',
    danskpop: 'Dansk pop', braetspil: 'Brætspil & spil', fastfood: 'Fastfood & slik',
    lyde: '🔊 Lydklip',
    fyld: 'Basisord',
  };
  const DEFAULT_PROFILE_SL = `Sune og Louise er vores gode venner (Thea og Daniel). Krydset er til dem begge.
- Vi har været på Club La Santa (Lanzarote) sammen: padel, pool, atletikbane, windsurfing.
- Skriv flere ting, de kan lide, her: …
- Interne jokes ligger i kategorien "Sune & Louise" i ordbanken.`;
  const DEFAULT_PROFILE = `Thea er min kæreste gennem 9 år. Hun bor i København og elsker:
- København (bagerier, caféer), kaffe, det franske køkken
- Popkultur, celebrity gossip, og hvilke kendte der har dateret hvem
- Etymologi
- Bøger: Sally Rooney, Édouard Louis, Emily Henry, Emma Holten, Olga Ravn, Helle Helle, Patti Smith, Knud Romer, Han Kang, R.F. Kuang, græske tragedier, klassikere og romantasy (Fourth Wing, ACOTAR, Throne of Glass, Twilight)
- Film: Harry Potter, Shrek, Love Actually, Pretty Woman, Batman Begins, The Dark Knight, Ringenes Herre, Casablanca, Grand Budapest Hotel, Løvernes Konge, National Treasure, Bjørnebrødre, Mus i eget hus, Monsters, Inc., Familien Addams, Inception, When Harry Met Sally, Interstellar, How to Lose a Guy in 10 Days
- Rejser, natur, Danmarkshistorie
- Sten og geologi (hun vil gerne blive klogere på det – ledetråde må gerne lære hende lidt)
Interne jokes: Toke = svindler bosiddende i Thailand. "Den er ikke frisk!" = reference til Asterix & Obelix-filmen.`;

  // ---------- Lager ----------
  // Modtager: hvert kryds-"blad" har sine egne indstillinger, historik og numre. Ordbanken, egne ord og lyde deles.
  const RECIPIENTS = {
    thea: { name: 'Thea', title: 'Theas Kryds', theme: 'y2k', filter: 'f-y2k', firstIssue: 7,
      cats: ['intern', 'kbh', 'kaffe', 'bøger', 'gossip', 'pop', 'slang', 'film'] },
    sunelouise: { name: 'Sune & Louise', title: 'Sune & Louises Kryds', theme: 'cls', filter: '', firstIssue: 0,
      cats: ['sunelouise', 'pop', 'danskpop', 'braetspil', 'fastfood', 'gossip', 'film', 'slang', 'ordsprog', 'navne', 'logoer', 'viden', 'y2k', 'reality', 'rejser', 'vin', 'lyde', 'fyld'] },
  };
  let WHO = 'thea'; try { WHO = JSON.parse(localStorage.getItem('kt_recipient')) || 'thea'; } catch {}
  if (!RECIPIENTS[WHO]) WHO = 'thea';
  const R = RECIPIENTS[WHO];
  const PER = new Set(['settings', 'history', 'lastIssue', 'last', 'image']);
  const kk = (k) => 'kt_' + k + (PER.has(k) && WHO !== 'thea' ? '_' + WHO : '');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(kk(k)); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(kk(k), JSON.stringify(v)); return true; } catch { return false; } },
  };
  let own = store.get('own', null);
  if (!own) {
    own = [
      { answer: 'Toke', clue: 'Svindler i Thailand', category: 'intern', must: true },
      { answer: 'Ikke frisk', clue: '"Den er ___!"', category: 'intern', must: true },
      { answer: 'Obelix', clue: 'Menhir-bærer', category: 'intern', must: false },
      { answer: 'Asterix', clue: 'Galler med trylledrik', category: 'intern', must: false },
    ];
    store.set('own', own);
  }
  let learned = store.get('learned', {}); // ledetråde du/AI har skrevet til fyldord
  let history = store.get('history', null);   // de printede kryds: ord og ledetråde (mod gentagelser)
  if (!history && WHO !== 'thea') history = [];
  // Sune & Louise: kun nr. 1 og 2 (26/10-2026, med de lettere ledetråde) tæller – testkrydsene før det fjernes én gang
  if (WHO === 'sunelouise' && !store.get('slReset2', false)) {
    history = [{"id": "...............PHOEBE........A.PR.M........SZA.GUD........ALOE.E.......PC.KRIS........K..ELV.......L.LA.SE.ELSA..O.EU.ADELE..S.U.IDE.IT..SPÅ.I.AI.OG.RAYE..S...KRETA..BO.EMMA.K.ATE.ED..O..LARSEN.RE.PROTON.K.DEN..A.SOL.MEME.ØL.DA.T.DU.A..DE.E.HEJ.SATIN.G.LAM.OH.NED.HO", "date": "2026-10-26", "issue": 1, "words": ["PHOEBE", "PR", "SZA", "ER", "GUD", "PAS", "ALOE", "EMU", "PC", "OPAL", "KRIS", "OK", "ELV", "ZACK", "LA", "GERE", "SE", "ELSA", "EU", "ADELE", "IDE", "ILSA", "IT", "EL", "LE", "SPÅ", "AI", "OG", "ET", "RAYE", "SÅ", "LEIA", "AUDI", "KRETA", "SY", "BO", "EMMA", "DESVEDIGE", "ATE", "ED", "LOUISE", "LARSEN", "RE", "PROTON", "RATE", "DEN", "ODE", "MOR", "SOL", "ORKAN", "MEME", "ØL", "DA", "OS", "LOL", "DU", "TASKE", "ENDE", "DE", "HEJ", "SATIN", "PEBERNØD", "PADEL", "HM", "LAM", "TOTE", "JO", "OH", "MUS", "AN", "MATE", "ID", "NED", "HO", "LEGO"], "clues": ["lyd:phoebe", "___-stunt", "\"Kill Bill\"-sangerinde", "___ du klar?", "Skaberen", "Rejsedokument", "___ vera", "Strudsens fætter", "Mac'ens rival", "Regnbuesten", "Momager ___ Jenner", "Fint nok", "Norsk å", "Drengenavn, kort for Zachary", "Los Angeles, kort", "Richard ___", "\"___ Venedig og dø\"", "lyd:elsa", "Flag med 12 stjerner", "\"Hello\"-sangerinde", "ikon:lightbulb", "Ilse stavet med A", "___-afdelingen", "___-cykel", "___ i skægget", "Forudsige", "ChatGPT, f.eks.", "Bonnie ___ Clyde", "Spielberg-alien", "Britisk popsangerinde (Raye)", "\"Hvad ___ med det?\"", "Prinsesse i \"Star Wars\"", "logo:audi", "Græsk ferieø", "Bruge nål og tråd", "Døds- eller fælles-", "___ Watson (Hermione)", "📷 SE BILLEDET", "Spiste (eng.)", "___ Sheeran", "Fynsmester i badminton", "Brokker sig altid", "Præfiks for \"igen\"", "Positiv del af atomet", "Afdrag på lån", "\"___ grimme ælling\"", "Hyldestdigt", "Mama", "Skinner på Lanzarote", "Storm", "Internetjoke", "Giver Sune dum nums", "Dengang", "Vi, objekt", "Griner højt", "___ og jeg", "Mulepose f.eks.", "Happy ___", "___ tre musketerer", "\"___ Matematik\"", "Glat lagenstof", "Råbes ved spring i poolen", "Tennis i glasbur?", "Tænke-lyd", "Påskesteg", "Stoftaske", "___ mere, ___ bedre", "\"___ my God\"", "___ i eget hus", "Slå ___ (blive et hit)", "Ven på australsk", "Identitet, kort", "Op og ___", "Julemands-grin", "Af \"leg godt\""]}, {"id": "................KORMA........HO.ISTE.......O.BEN.L.......MOHS.S........EM.LAUS.......R.NISSE........L.NI.TRUMP.B.TANGA.HYL.RAR.R...N..TV..NU.EILISH.M.TE.N..PEN.ABE.H.OP.BO.SUNE.POESI.UD.T.OSCAR..S.R.HA.IT.R.HAT.GLØGG.IN.HAN..E..R.REOL.POV.ROTATE.DEJ.RE..KIM.BRED.MAJ", "date": "2026-10-26", "issue": 2, "words": ["KORMA", "HO", "ISTE", "KO", "BEN", "AT", "MOHS", "MSN", "EL", "EM", "BH", "LAUS", "OM", "NISSE", "HOMER", "NI", "SUS", "TRUMP", "TANGA", "HYL", "RAR", "LA", "RIESLING", "SETH", "TV", "PR", "NU", "EILISH", "ULV", "TE", "AN", "TRE", "PEN", "ASIANS", "ABE", "OP", "BO", "LE", "SUNE", "RYTME", "POESI", "UD", "OSCAR", "OS", "IPOD", "HA", "IT", "THOR", "HAT", "GLØGG", "HANOI", "IN", "PAR", "HAN", "BRUNPIST", "HØ", "REOL", "POV", "ROTATE", "BESTIE", "DEJ", "HAP", "RE", "BURGER", "OK", "TI", "INSTAGRAM", "KIM", "REB", "NODE", "LED", "BRED", "ANORA", "MAJ", "VEJ"], "clues": ["Sunes take-away", "Julemandens grin", "Kold sommer-drik", "Havremælkens rival", "___ 10", "Lyst til ___ danse", "Skala for hårdhed (diamant = 10)", "Messenger med \"Nudge\"", "Teslas drivkraft", "Europamesterskab", "Undertøj, kort", "Dårlig taber i sport/spil", "___ forladelse", "Julevæsen", "lyd:homer", "Tal efter otte", "Mistænkelig", "lyd:trump", "Lille trusse", "Skrig", "Venlig, flink", "So, ___, ti", "Tysk hvidvinsdrue", "___ Rogen (komiker)", "___-avisen", "Spindoktorens felt, kort", "___ eller aldrig", "Billie ___", "Team Jacob-dyr", "Varm drik med citron", "Lægge ___ på (flirte)", "Antal i en trio", "ikon:pen", "\"Crazy Rich ___\"", "___ efter (efterligne)", "Modsat ned", "Døds-___", "___ ad nogen", "Nyser når ser solen", "Trommeslagerens job", "Digte", "Ikke ind", "Filmpris", "Røg fra panden", "\"1.000 sange i lommen\"", "Kort latter", "Computerfag", "Nordisk gud med hammer", "ikon:hat-cowboy", "Varm julevin", "Vietnams hovedstad", "___ and out", "Sune & Louise f.eks.", "___ Solo", "📷 SE BILLEDET", "\"En nål i en ___stak\"", "Til bøgerne", "Synsvinkel på TikTok", "Roter (eng.)", "Bedste ven", "Bliver til brød", "\"___ og hip\"", "\"___: Re: Re:\" i mailtråd", "Skal man ikke bestille På La Santa", "Fint nok", "Fingre i alt", "logo:instagram", "___ Kardashian", "Sjippe-redskab", "ikon:music", "Lysdiode, kort", "Ikke smal", "Vinder af Oscar for bedste film 2025", "Forårsmåned", "Hvor der er vilje, er der ___"]}];
    store.set('history', history); store.set('lastIssue', Math.max(2, store.get('lastIssue', 0))); store.set('slReset1', true); store.set('slReset2', true);
  }
  if (!history) { // nr. 01–03 blev printet før historikken fandtes
    history = [
      { id: '01', date: '01', words: 'JACOB TACO TOKE ORD TERN SERENA ACOTAR CORE DRAGE INDIE BRUG BANE KEN KOFFEIN NEON DNF IKKEFRISK TRÅD SNIT ENDER SANG UNO RAND BOGEN DALE ILIADEN UGE EGE EDER OND ANDE ALT GIDE MENER NET'.split(' '),
        clues: ['Krydsets byggesten', 'Føj for ___!', 'Team ___ (Varulv)', 'Bruxelles-union', '___ for alle', 'Barbies Ryan Gosling', 'Opgivet bog, kort'] },
      { id: '02', date: '02', words: 'BREV BYEN ROD VIKING HEN LATTE ILE KAN SONATE SET SIT KAMEL KONTO IKON BIDE ANGER TEMA NETTO KLO RHYSAND KANT LEVER AMOK FAR TANGO KRAFT RUNE MAAS TORN TRE TEA ARK GREN KRONE'.split(' '),
        clues: ['Krydsets byggesten', 'Føj for ___!', '___ for den!', "Paris' ___ de la Cité", 'Bruxelles-union', 'Hipphop-hilsen'] },
      { id: '03', date: '03', words: 'JACOB ANIS DET ERA EMU HAR ANER CITAT JADE SLADDER TBR BASTIAN HELLE LAG KLO KAM DNF TAK SKO EGE DEL ILE ENTEN PEN SONET PRIS DIN ISTE KAGE INDE STI STINE STAN TAGE KEN NED DUE'.split(' '),
        clues: ['Føj for ___!', 'Team ___ (Varulv)', "Paris' ___ de la Cité", 'Opgivet bog, kort', 'Croissantens mange'] },
    ];
    store.set('history', history);
  }
  let blacklist = store.get('blacklist', ['EGE', 'SIT']);
  const badClues = new Set(store.get('badClues', []));
  const extra = store.get('extra', {});   // { ORD: { cat, clues: ['ledetråd', '!svær'] } } – dine tilføjelser i overblikket
  const saveExtra = () => store.set('extra', extra);
  // Citater står altid i anførselstegn: "May the ___ be with you" (ret ældre tilføjelser én gang)
  { let ch = false; for (const e of Object.values(extra)) if (e.cat === 'citater') e.clues = e.clues.map(c => {
      if (/^!?"/.test(c)) return c; ch = true; const hard = c.startsWith('!'), m = c.replace(/^!/, '').match(/^(.*?)(\s*\([^)]*\))?$/);
      return (hard ? '!' : '') + '"' + m[1].trim() + '"' + (m[2] || ''); });
    if (ch) saveExtra(); }   // "ORD|ledetråd" – enkelte ledetråde, du har slettet i overblikket
  // Engangs-oprydning: ledetråde vi har set fejle i nr. 01–03
  if (!store.get('cleaned1', false)) {
    const BAD = [/hjul.*st[æa]nger/i, /festens dresskode/i, /rose med pigge/i, /dragens våben/i, /tre små kinesere/i, /get .*or die/i,
      /yes we/i, /hundekommando/i, /kæmpe sten i kina/i, /grøn sten, ikke ægte/i, /alt godt .* godt/i, /køb, .*smid væk/i,
      /vis .* i baren/i, /ayn /i, /grøndal/i, /fabric/i, /^1\.\s*=/, /fanme/i, /dem derovre/i, /svar på et nej/i, /mig og ___/i];
    for (const k of Object.keys(learned)) if (BAD.some(re => re.test(learned[k]))) delete learned[k];
    store.set('learned', learned); store.set('blacklist', blacklist); store.set('cleaned1', true);
  }
  const base = G.parseBank(window.ORDBANK_TEKST);
  const fillWords = window.FYLDORD_TEKST.split(/\s+/).filter(Boolean);
  let current = null; // seneste kryds
  let imageURL = store.get('image', null);

  // ---------- Faner ----------
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p.id === 'tab-' + b.dataset.tab));
  });

  // ---------- Indstillinger ----------
  { const built = new Set(Object.values((window.KrydsLyde && KrydsLyde.KLIP) || {}).map(k => k.svar[0][0]).concat(['WILL', 'LUSSING']));
    const n = own.length; own = own.filter(w => !(/^lyd:/.test(w.clue || '') && built.has(String(w.answer).toUpperCase()))); if (own.length !== n) store.set('own', own); }
  // Lyd-ledetråde er kun et ikon (ingen tekst) og har deres egen kategori
  { let ch = false; for (const w of own) if (/^lyd:/.test(w.clue || '') && (w.clue.includes(' ') || w.category !== 'lyde')) { w.clue = w.clue.split(' ')[0]; w.category = 'lyde'; ch = true; } if (ch) store.set('own', own); }
  const settingIds = ['nSounds', 'level', 'theme', 'title', 'issue', 'W', 'H', 'iw', 'ih', 'iside', 'ifilter', 'time', 'profile', 'useFill', 'imgAns', 'imgClue', 'secret'];
  const saved = store.get('settings', {});
  const months = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
  const now = new Date();
  $('issue').value = `Nr. 1 · ${months[now.getMonth()]} ${now.getFullYear()}`;
  $('profile').value = WHO === 'thea' ? DEFAULT_PROFILE : DEFAULT_PROFILE_SL;
  $('title').value = R.title; $('theme').value = R.theme; $('ifilter').value = R.filter;
  if (WHO === 'sunelouise') $('level').value = 'mellem';
  $('recipient').value = WHO;
  $('appWho').textContent = 'til ' + R.name; document.title = 'Kryds til ' + R.name;
  $('recipient').onchange = () => { try { localStorage.setItem('kt_recipient', JSON.stringify($('recipient').value)); } catch {} location.reload(); };
  if (WHO === 'sunelouise' && !store.get('slCats2', false)) { // feedback: ikke så litterært, lettere emner
    const drop = ['bøger', 'titler', 'etymologi', 'kunst', 'musical', 'hovedstader', 'medicin'];
    saved.cats = [...new Set([...(saved.cats || R.cats).filter(c => !drop.includes(c)), 'danskpop', 'braetspil', 'fastfood', 'viden'])];
    saved.level = 'mellem'; saved.knownCats = Object.keys(CATS);
    store.set('settings', saved); store.set('slCats2', true);
  }
  for (const id of settingIds) if (saved[id] !== undefined) {
    if ($(id).type === 'checkbox') $(id).checked = saved[id]; else $(id).value = saved[id];
  }
  if (!/Film:/.test($('profile').value)) $('profile').value = $('profile').value.replace(/(\n- Rejser)/, '\n- Film: Harry Potter, Shrek, Love Actually, Pretty Woman, Batman Begins, The Dark Knight, Ringenes Herre, Casablanca, Grand Budapest Hotel, Løvernes Konge, National Treasure, Bjørnebrødre, Mus i eget hus, Monsters, Inc., Familien Addams, Inception, When Harry Met Sally, Interstellar, How to Lose a Guy in 10 Days$1');
  if (!saved.filterReset && saved.ifilter === 'f-blue') $('ifilter').value = ''; // billeder i originale farver som standard
  if (!saved.y2kFx && ['y2k', 'y2kjul'].includes($('theme').value || 'y2k')) $('ifilter').value = $('theme').value === 'y2kjul' ? 'f-jul' : 'f-y2k'; // Y2K glitter som standard
  if (!saved.grid1216) { $('W').value = 12; $('H').value = 16; $('iw').value = 5; $('ih').value = 5; $('iside').value = 'left'; } // 12×16 er standard: tættere fyld, færre småord
  if (!saved.fillOff) $('useFill').checked = false; // fyldord uden ledetråd er slået fra som standard (Theas feedback)
  $('apikey').value = store.get('apikey', '');
  $('apikey').onchange = () => store.set('apikey', $('apikey').value.trim());
  const saveSettings = () => {
    const s = {};
    for (const id of settingIds) s[id] = $(id).type === 'checkbox' ? $(id).checked : $(id).value;
    s.cats = [...document.querySelectorAll('#cats input:checked')].map(i => i.value);
    s.filmAdded = true;
    s.knownCats = Object.keys(CATS);
    s.filterReset = true;
    s.fillOff = true;
    s.grid1216 = true;
    s.y2kFx = true;
    store.set('settings', s);
  };
  settingIds.forEach(id => $(id).addEventListener('change', saveSettings));
  // store gitre søger automatisk længere (samme skala som i generatoren)
  const timeLbl = () => {
    const sc = Math.max(1, Math.pow(+$('W').value * +$('H').value / 192, 1.5)), t = +$('time').value;
    $('timeLbl').textContent = sc > 1.05 ? `${t} (≈${Math.round(t * sc)} ved ${$('W').value}×${$('H').value})` : t;
  };
  ['time', 'W', 'H'].forEach(id => $(id).addEventListener('input', timeLbl));
  timeLbl();
  document.querySelectorAll('.presets button').forEach(b => b.onclick = () => {
    const [W, H, iw, ih, side] = b.dataset.p.split(',');
    Object.assign($('W'), { value: W }); $('H').value = H; $('iw').value = iw; $('ih').value = ih; $('iside').value = side;
    saveSettings(); timeLbl();
  });
  $('theme').addEventListener('change', () => { // jul-tema ⇄ jule-glitter
    const f = $('ifilter').value, t = $('theme').value;
    if (t === 'y2kjul' && f === 'f-y2k') $('ifilter').value = 'f-jul';
    else if (t !== 'y2kjul' && f === 'f-jul') $('ifilter').value = 'f-y2k';
    if ($('ifilter').value !== f) ['change', 'input'].forEach(e => $('ifilter').dispatchEvent(new Event(e)));
  });
  ['title', 'issue', 'ifilter', 'theme', 'imgAns'].forEach(id => $(id).addEventListener('input', () => current && renderSheets()));

  // Kategorier
  function renderCats() {
    const counts = {};
    for (const w of base) counts[w.category] = (counts[w.category] || 0) + 1;
    for (const w of own) counts[w.category] = (counts[w.category] || 0) + 1;
    counts.lyde = (counts.lyde || 0) + Object.keys(window.KrydsLyde ? KrydsLyde.LYDE : {}).length;
    const inBankC = new Set(base.map(w => G.normalize(w.answer)));
    for (const [k, e] of Object.entries(extra)) if (!inBankC.has(k)) counts[e.cat] = (counts[e.cat] || 0) + 1; // dine tilføjede ord
    const chosen = saved.cats || [...R.cats];
    // nye kategorier slås til første gang de dukker op
    const NEW = ['ordsprog', 'citater', 'navne', 'titler', 'logoer', 'viden', 'y2k', 'reality', 'astro', 'mode', 'barnetv', 'hovedstader', 'lyde', 'spicy', 'vin', 'kunst', 'musical', 'wellness', 'planter', 'medicin', 'jul'].concat(saved.filmAdded ? [] : ['film']);
    const known = saved.knownCats || Object.keys(CATS).filter(k => !NEW.includes(k));
    const otherJokes = (k) => (k === 'sunelouise' && WHO !== 'sunelouise') || (k === 'intern' && WHO !== 'thea') // andres interne jokes slås aldrig til af sig selv
      || (WHO === 'thea' && ['danskpop', 'braetspil', 'fastfood'].includes(k));                                 // Sune & Louise-emner
    if (saved.cats) for (const k of Object.keys(CATS)) if (!known.includes(k) && !chosen.includes(k) && !otherJokes(k)) chosen.push(k);
    if (!saved.cats && WHO === 'thea') chosen.push('ordsprog', 'citater', 'navne', 'titler', 'logoer', 'viden', 'y2k', 'reality', 'astro', 'mode', 'barnetv', 'hovedstader', 'lyde', 'spicy', 'vin', 'kunst', 'musical', 'wellness', 'planter', 'medicin', 'jul');
    $('cats').innerHTML = Object.entries(CATS).filter(([k]) => k !== 'fyld').map(([k, label]) =>
      `<label class="chk"><input type="checkbox" value="${k}" ${chosen.includes(k) ? 'checked' : ''}> ${label} <small>${counts[k] || 0}</small></label>`).join('');
    $('cats').querySelectorAll('input').forEach(i => i.onchange = saveSettings);
    const opts = Object.entries(CATS).map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
    $('nCat').innerHTML = opts; $('aiCat').innerHTML = `<option value="auto">Automatisk</option>` + opts;
    $('nCat').value = store.get('lastCat_' + WHO, WHO === 'thea' ? 'intern' : 'sunelouise'); // husk den senest brugte kategori
    $('nCat').onchange = () => store.set('lastCat_' + WHO, $('nCat').value);
  }

  // Billede
  $('imgfile').onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      // skaler ned så det kan gemmes i browseren
      const max = 1400, s = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = img.width * s; cv.height = img.height * s;
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      imageURL = cv.toDataURL('image/jpeg', 0.85);
      store.set('image', imageURL);
      if (current) renderSheets();
    };
    img.src = URL.createObjectURL(f);
  };

  // Svar på flere ord: sammenskrevne svar i ordbanken/tilføjelser, der skal have en streg mellem ordene i gitteret
  const SPACED = {"GIRLDINNER": "GIRL DINNER", "SOFTLAUNCH": "SOFT LAUNCH", "NEPOBABY": "NEPO BABY", "REDFLAG": "RED FLAG", "GREENFLAG": "GREEN FLAG", "GLOWUP": "GLOW UP", "RENTFREE": "RENT FREE", "PICKME": "PICK ME", "TRADWIFE": "TRAD WIFE", "GIRLMATH": "GIRL MATH", "VIBECHECK": "VIBE CHECK", "CLEANGIRL": "CLEAN GIRL", "MOBWIFE": "MOB WIFE", "HOTGIRL": "HOT GIRL", "OKBOOMER": "OK BOOMER", "FLATWHITE": "FLAT WHITE", "CAFEAULAIT": "CAFE AU LAIT", "COLDBREW": "COLD BREW", "NORMALPEOPLE": "NORMAL PEOPLE", "BEACHREAD": "BEACH READ", "JUSTKIDS": "JUST KIDS", "HANKANG": "HAN KANG", "FOURTHWING": "FOURTH WING", "DUALIPA": "DUA LIPA", "REDCARPET": "RED CARPET", "WHITELOTUS": "WHITE LOTUS", "THEBEAR": "THE BEAR", "LOVEISLAND": "LOVE ISLAND", "COQAUVIN": "COQ AU VIN", "BONAPPETIT": "BON APPETIT", "TARTETATIN": "TARTE TATIN", "HARRYPOTTER": "HARRY POTTER", "LOVEACTUALLY": "LOVE ACTUALLY", "PRETTYWOMAN": "PRETTY WOMAN", "LOBBYBOY": "LOBBY BOY", "HAKUNAMATATA": "HAKUNA MATATA", "LALALAND": "LA LA LAND", "PASTLIVES": "PAST LIVES", "VANGOGH": "VAN GOGH", "NEWYORK": "NEW YORK", "VONDUTCH": "VON DUTCH", "SPICEWORLD": "SPICE WORLD", "CASAAMOR": "CASA AMOR", "LOVEISBLIND": "LOVE IS BLIND", "TOOHOT": "TOO HOT", "COSTAR": "CO STAR", "QUIETLUXURY": "QUIET LUXURY", "NEWBALANCE": "NEW BALANCE", "REDBULL": "RED BULL", "DISNEYSJOV": "DISNEY SJOV", "CAMPROCK": "CAMP ROCK", "DEEDEE": "DEE DEE", "BUENOSAIRES": "BUENOS AIRES", "NEWDELHI": "NEW DELHI", "CLAWCLIP": "CLAW CLIP", "TRUCKERCAP": "TRUCKER CAP", "BIGBROTHER": "BIG BROTHER", "VILDMEDDANS": "VILD MED DANS", "KONGENSHAVE": "KONGENS HAVE", "DONJUAN": "DON JUAN", "GPUNKT": "G PUNKT", "POLEDANCE": "POLE DANCE", "PETNAT": "PET NAT", "RØDEHUNDE": "RØDE HUNDE", "XFACTOR": "X FACTOR", "GEORGEBUSH": "GEORGE BUSH", "KARENSMITH": "KAREN SMITH", "TREATYOSELF": "TREAT YO SELF", "WILLSMITH": "WILL SMITH", "BEARGRYLLS": "BEAR GRYLLS", "MEANGIRLS": "MEAN GIRLS", "LACASADEPAPEL": "LA CASA DE PAPEL", "SQUIDGAME": "SQUID GAME", "GREENTEAM": "GREEN TEAM", "INTHEMOOD": "IN THE MOOD", "BRUNPIST": "BRUN PIST"};
  const spaced = (a) => /[\s-]/.test(String(a)) ? a : (SPACED[G.normalize(a)] || a);

  // ---------- Ordliste til generatoren ----------
  function buildWordList() {
    const JULTEMA = $('theme').value === 'y2kjul';
    const cats = new Set([...document.querySelectorAll('#cats input:checked')].map(i => i.value));
    const words = [];
    const HIGH = ['ordsprog', 'citater', 'navne', 'titler', 'logoer'];
    // Mod gentagelser: ledetråde fra de sidste 12 kryds bruges ikke igen. Har et ord kun brugte ledetråde tilbage,
    // springes det over (3+ bogstaver) eller får meget lav vægt (2 bogstaver, som gitteret har brug for).
    const usedClues = new Set(history.slice(-12).flatMap(h => h.clues).map(c => String(c).toLowerCase()));
    const freshen = (cl, key, weight) => {
      const fr = cl.filter(c => !usedClues.has(c.replace(/^!/, '').toLowerCase()));
      if (fr.length) return { cl: fr, weight };
      return key.length >= 3 ? null : { cl, weight: weight * 0.03 };
    };
    for (const w of base) {
      const POPCATS = ['pop', 'gossip', 'film', 'slang', 'y2k', 'reality', 'astro', 'mode', 'barnetv', 'spicy', 'jul'];
      const weight = w.category === 'fyld' ? 0.7 : !cats.has(w.category) ? 1.5 : (w.category === 'jul' && JULTEMA) ? 150 : HIGH.includes(w.category) ? 40 : POPCATS.includes(w.category) ? 30 : 12; // julekryds: juleord først
      const key = G.normalize(w.answer);
      const all = [...w.clues, ...((extra[key] && extra[key].clues) || []), ...(learned[key] ? [learned[key]] : [])]
        .filter((c, i, a) => a.indexOf(c) === i && !badClues.has(key + '|' + c.replace(/^!/, '')));
      if (!all.length) continue;
      const f = freshen(all, key, weight); if (!f) continue;
      words.push({ ...w, clues: f.cl, clue: (f.cl.find(c => !c.startsWith('!')) || f.cl[0]).replace(/^!/, ''), weight: f.weight });
    }
    const inBank = new Set(base.map(w => G.normalize(w.answer)));
    for (const [k, e] of Object.entries(extra)) { // helt nye ord fra overblikket
      if (inBank.has(k) || !e.clues.length) continue;
      const cl0 = e.clues.filter(c => !badClues.has(k + '|' + c.replace(/^!/, '')));
      if (!cl0.length) continue;
      const f = freshen(cl0, k, !cats.has(e.cat) ? 1.5 : HIGH.includes(e.cat) ? 40 : 30); if (!f) continue;
      words.push({ answer: e.ans || k, clues: f.cl, clue: (f.cl.find(c => !c.startsWith('!')) || f.cl[0]).replace(/^!/, ''), category: e.cat, weight: f.weight });
    }
    for (const w of own) {
      // interne jokes (Thea / Sune & Louise) bruges kun, når deres kategori er slået til – så de ikke havner i det forkerte kryds
      if ((w.category === 'intern' || w.category === 'sunelouise') && !cats.has(w.category)) continue;
      words.push({ ...w, own: true, weight: cats.has(w.category) ? 40 : 15, must: !!w.must });
    }
    // Billedet som ledetråd: svaret placeres med garanti ved billedet
    const ia = $('imgAns').value.trim();
    if (ia && $('iside').value !== 'none') {
      words.push({ answer: ia, clue: $('imgClue').value.trim() || '📷 SE BILLEDET', category: 'intern', own: true, weight: 50, must: true, imageWord: true });
    }
    if ($('useFill').checked) {
      for (const f of fillWords) {
        const key = G.normalize(f);
        if (inBank.has(key)) continue; // ordbankens ord har allerede deres huskede ledetråd med
        if (learned[key] && usedClues.has(learned[key].toLowerCase())) { if (key.length >= 3) continue; }
        words.push({ answer: f, clue: learned[key] || '', category: 'fyldord', weight: learned[key] ? (usedClues.has(learned[key].toLowerCase()) ? 0.03 : 1) : 0.3 });
      }
    }
    // Ord fra de seneste kryds undgås, og ord på blacklisten bruges aldrig
    // Ord fra de sidste 6 kryds: 4+ bogstaver udelukkes helt; 3-bogstavsord fra de sidste 3 udelukkes, ældre får lav vægt;
    // 2-bogstavsord (nødvendige som fyld) får bare lav vægt
    const recent = new Set(history.slice(-6).flatMap(h => h.words));
    const recent3 = new Set(history.slice(-3).flatMap(h => h.words));
    const banned = new Set(blacklist);
    const out = (a) => a.length >= 4 ? recent.has(a) : a.length === 3 && recent3.has(a);
    return words.filter(w => w.must || (!banned.has(G.normalize(w.answer)) && !out(G.normalize(w.answer))))
      .map(w => { const a = G.normalize(w.answer); if (w.must || !recent.has(a)) return w; return { ...w, weight: w.weight * (a.length === 2 && recent3.has(a) ? 0.05 : 0.2) }; })
      .map(w => ({ ...w, answer: spaced(w.answer) })); // "LA LA LAND" i stedet for LALALAND → streg mellem ordene
  }

  // Automatisk nummer: "Nr. 8 · oktober 2026" – næste nummer efter det sidst printede/eksporterede (nr. 7 var det seneste før denne funktion)
  function issueNo() { const m = $('issue').value.match(/Nr\.?\s*(\d+)/i); return m ? +m[1] : null; }
  function nextIssue() {
    const last = store.get('lastIssue', R.firstIssue), n = issueNo();
    if (n !== null && n > last) return;
    const d = new Date();
    $('issue').value = `Nr. ${last + 1} · ${months[d.getMonth()]} ${d.getFullYear()}`;
  }
  nextIssue();

  // ---------- Generér ----------
  $('go').onclick = () => {
    nextIssue();
    saveSettings();
    $('busy').classList.add('on');
    $('go').disabled = true;
    setTimeout(runGenerate, 30);
  };
  function runGenerate() {
    const W = +$('W').value, H = +$('H').value;
    const side = $('iside').value;
    const image = side === 'none' ? null : { w: +$('iw').value, h: +$('ih').value, side };
    if (image) { image.w = Math.min(image.w, W); image.h = Math.min(image.h, H - 4); }
    const words = buildWordList();
    let quota = null;
    // Interne jokes vægter dobbelt: kvote = 2 × det antal ord, en almindelig kategori i snit får i et kryds af denne størrelse
    {
      const on = new Set([...document.querySelectorAll('#cats input:checked')].map(i => i.value));
      const jokeCats = ['intern', 'sunelouise'].filter(c => on.has(c));
      if (jokeCats.length) {
        const nCats = [...on].filter(c => !['lyde', 'fyld', 'intern', 'sunelouise'].includes(c)).length || 1;
        // ca. 45 % af ordene er temaord, fordelt på højst ~12 kategorier pr. kryds (målt på rigtige kryds)
        const estWords = Math.round(W * H * 0.29), perCat = estWords * 0.45 / Math.min(nCats, 12);
        const target = Math.max(2, Math.min(8, Math.round(2 * perCat * jokeCats.length)));
        const maxLen = Math.max(W, H) - 2, recent6 = history.slice(-6).map(h => new Set(h.words));
        const banned = new Set(blacklist);
        const lastUsed = (a) => { for (let i = recent6.length - 1; i >= 0; i--) if (recent6[i].has(a)) return i; return -1; }; // -1 = ikke brugt for nylig
        const pool = own.filter(w => jokeCats.includes(w.category) && !isSound(w.clue) && w.clue && !banned.has(G.normalize(w.answer)) && G.normalize(w.answer).length <= maxLen)
          .map(w => ({ w, used: lastUsed(G.normalize(w.answer)), r: Math.random() }))
          .sort((a, b) => a.used - b.used || a.r - b.r)          // ubrugte først, så de længst siden brugte
          .map(x => x.w);
        const isJoke = (w) => jokeCats.includes(w.category) && !isSound(w.clue);
        // jokes gøres tilgængelige (også dem, der har hvilet længst), og generatoren belønnes for at ramme kvoten – uden at tvinge dem ind
        let longOnes = 0;
        for (const o of pool) {
          if (G.normalize(o.answer).length >= 9 && ++longOnes > 3) continue;
          if (!words.some(w => isJoke(w) && G.normalize(w.answer) === G.normalize(o.answer))) words.push({ ...o, own: true, weight: 40, must: false });
        }
        // nyligt brugte jokes hviler: ubrugt 40 · brugt for 4–6 kryds siden 20 · brugt i de sidste 3 kryds 4
        const restW = (a) => { const u = lastUsed(a); return u < 0 ? 40 : u >= recent6.length - 3 ? 4 : 20; };
        for (const w of words) if (isJoke(w) && !w.must) w.weight = restW(G.normalize(w.answer));
        // 1 (12×16) eller 3 (14×19) korte, friske jokes er "skal med" – resten af kvoten jagtes af generatoren
        const len = (w) => G.normalize(w.answer).length;
        let forced = words.filter(w => isJoke(w) && w.must).length;
        for (const o of pool) {
          if (forced >= (target >= 6 ? 3 : 1)) break; // store gitre bærer flere faste ord
          const u = lastUsed(G.normalize(o.answer));
          if (len(o) < 3 || len(o) > 6 || (u >= 0 && u >= recent6.length - 3)) continue; // ikke brugt i de sidste 3 kryds
          const w = words.find(x => isJoke(x) && G.normalize(x.answer) === G.normalize(o.answer));
          if (w && !w.must) { w.must = true; w.quota = true; forced++; }
        }
        quota = { cats: jokeCats, target, available: pool.length };
      }
    }
    // Julekryds (Y2K Jul): juleord får deres egen kvote, (vægt + kvote trækker dem ind; ingen tvungne) – generatoren jagter resten
    let julQuota = null;
    if ($('theme').value === 'y2kjul') {
      const isJul = (w) => w.category === 'jul' && w.clue && !isSound(w.clue);
      const julW = words.filter(w => isJul(w) && !w.must && G.normalize(w.answer) !== G.normalize($('imgAns').value || '-')).map(w => [Math.random(), w]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
      let forced = 0;
      for (const w of julW) { const n = G.normalize(w.answer).length; if (forced < 0 && n >= 3 && n <= 5) { w.must = true; w.quota = true; forced++; } }
      julQuota = { cats: ['jul'], target: Math.round(W * H / 16), available: julW.length };
    }
    // Lydklip: 2–3 pr. kryds. Egne klip med 📌 altid, så andre egne klip, resten fra de indbyggede lyde. Ikke svar fra de sidste 6 kryds.
    const lydOn = !!document.querySelector('#cats input[value="lyde"]:checked');
    const nSnd = !lydOn ? 0 : $('nSounds').value === '2-3' ? 2 + (Math.random() < 0.5 ? 1 : 0) : +$('nSounds').value;
    const shuffle = (a) => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
    const recentW = new Set(history.slice(-6).flatMap(h => h.words));
    const ownSnd = words.filter(w => isSound(w.clue));
    const pinned = ownSnd.filter(w => w.must);
    const sndWords = [...pinned, ...shuffle(ownSnd.filter(w => !w.must && !recentW.has(G.normalize(w.answer))))].slice(0, Math.max(nSnd, pinned.length));
    for (const w of ownSnd) if (!sndWords.includes(w)) words.splice(words.indexOf(w), 1);
    sndWords.forEach(w => { w.must = true; }); // 2–3 korte lydord er nemme at bygge omkring, så de er "skal med"
    const JULLYD = $('theme').value === 'y2kjul';
    const libOrder = shuffle(Object.entries(LYDE)).map(e => [e, (JULLYD && e[1].gruppe === 'jul' ? -1 : 0) + (e[1].fil ? Math.random() : 0.75 + Math.random())]).sort((p, q) => p[1] - q[1]).map(x => x[0]); // klip først, ofte
    const series = new Set(); // højst ét klip pr. film (fx Alene hjemme)
    for (const [id, L] of libOrder) {
      if (sndWords.length >= nSnd) break;
      if ((L.serie && series.has(L.serie)) || L.ikkeAuto) continue; // ikkeAuto: klip, der ikke er lyttet til endnu
      const ok = sndAnswers(id).map(a => [a]).filter(([a]) => !recentW.has(G.normalize(a)) && G.normalize(a) !== G.normalize($('imgAns').value || '-') && G.normalize(a).length <= (W * H <= 192 ? 8 : Math.max(W, H) - 2));
      if (!ok.length) continue;
      const [a] = ok[(Math.random() * ok.length) | 0];
      const w = { answer: a, clue: `lyd:${id}`, category: 'lyde', own: true, weight: 41, must: true };
      words.push(w); sndWords.push(w); if (L.serie) series.add(L.serie);
    }
    // Hemmelig besked: hvert bogstav skal findes i gitteret. Sjældne bogstaver får et ord, der med garanti kommer med.
    const need = {};
    for (const ch of G.normalize($('secret').value)) need[ch] = (need[ch] || 0) + 1;
    const RARE = 'JXQWZCÆØÅY';
    for (const ch of Object.keys(need).filter(ch => RARE.includes(ch))) {
      if (words.some(w => w.must && G.normalize(w.answer).includes(ch))) continue;
      const pool = words.filter(w => w.clue && !w.must && w.weight >= 1 && G.normalize(w.answer).includes(ch) &&
        G.normalize(w.answer).length >= 3 && G.normalize(w.answer).length <= 6);
      pool.sort((a, b) => b.weight - a.weight + (Math.random() - 0.5) * 8);
      if (pool[0]) pool[0].must = true;
    }
    const gen = () => G.generate({ W, H, image, words, level: $('level').value, avoidClues: history.slice(-12).flatMap(h => h.clues), needLetters: Object.keys(need).length ? need : null, quotas: [quota, julQuota].filter(Boolean), timeMs: +$('time').value * 1000 });
    let res = gen();
    // Uheldigt forsøg (løse regler og mange ☀-felter)? Prøv én gang til, og behold det bedste
    if (!res.failed && !res.strictUsed && res.stats.decor > 12) {
      const again = gen();
      if (!again.failed && (again.strictUsed || again.stats.decor < res.stats.decor)) res = again;
    }
    // kunne det ikke lade sig gøre? Slip de længste kvote-jokes én ad gangen og prøv igen (højst 3 gange)
    for (let tries = 0; res.failed && tries < 3; tries++) {
      const q = words.filter(w => w.quota && w.must).sort((a, b) => G.normalize(b.answer).length - G.normalize(a.answer).length);
      if (!q.length) break;
      q[0].must = false; q[0].weight = 40;
      res = gen();
    }
    $('busy').classList.remove('on');
    $('go').disabled = false;
    if (res.failed) {
      $('result').innerHTML = `<div class="stats warn">Kunne ikke bygge et kryds med de indstillinger. Prøv færre "skal med"-ord, et mindre billede eller længere søgetid.${res.tooLong.length ? '<br>For lange til gitteret: ' + res.tooLong.join(', ') : ''}</div>`;
      return;
    }
    current = res;
    current.quota = quota;
    current.image = image;
    assignSecret();
    saveLast();
    renderSheets();
    renderResult();
  }

  function renderResult() {
    if (!current) return;
    const ws = current.words;
    const ownIn = ws.filter(w => w.own);
    const theme = ws.filter(w => !w.own && w.category && !['fyld', 'fyldord'].includes(w.category));
    const missing = ws.filter(w => !w.clue);
    const mustMissing = current.fromArchive ? [] : own.filter(o => o.must && !ws.some(w => w.word === G.normalize(o.answer)));
    const ia = $('imgAns').value.trim();
    if (ia && current.image && !ws.some(w => w.word === G.normalize(ia))) mustMissing.push({ answer: ia + ' (billedet)' });
    const sec = current.secret;
    $('result').innerHTML = `<div class="stats">
      <b>${ws.length}</b> ord · <b>${theme.length}</b> temaord · <b>${ownIn.length}</b> egne ord<br>
      ${current.quota ? (() => { const n = ws.filter(w => current.quota.cats.includes(w.category)).length, q = current.quota;
        return `<b>${n}</b> interne jokes (mål ${q.target}, ${q.available} i banken)${q.available < q.target * 2 ? ' – <span style="color:#b45309">tilføj flere korte jokes, så kvoten kan rammes og rotere</span>' : ''}<br>`; })() : ''}
      ${ownIn.length ? 'Egne: ' + ownIn.map(w => w.answer).join(', ') + '<br>' : ''}
      ${theme.length ? '<span style="color:#666">Tema: ' + theme.map(w => w.word).join(', ') + '</span><br>' : ''}
      ${mustMissing.length ? `<span class="warn">Kom ikke med: ${mustMissing.map(o => o.answer).join(', ')}</span><br>` : ''}
      ${sec ? (sec.missing.length ? `<span class="warn">Hemmelig besked: bogstaverne ${[...new Set(sec.missing)].join(', ')} findes ikke i gitteret. Generér igen eller ret beskeden.</span><br>` : `✓ Hemmelig besked skjult i ${sec.words.flat().length} felter.<br>`) : ''}
      ${missing.length ? `<span class="warn"><b>${missing.length}</b> ord mangler ledetråd (gule felter).</span>` : '✓ Alle ord har ledetråde.'}
    </div>
    ${missing.length ? '<button class="big" id="fillClues">✨ Skriv manglende ledetråde med AI</button><p class="note">…eller klik på de gule felter og skriv selv. Dine ledetråde huskes til næste gang.</p>' : ''}
    <button class="big dark" id="checkClues" style="margin-top:8px">🔎 AI-gennemgang af krydset</button>
    <button class="big" id="harder" style="margin-top:8px">🧠 Gør ledetrådene sværere (AI)</button>
    <p class="note">Tjekker både ordene og ledetrådene for fejl og uheldige valg. Interne jokes springes over.</p>
    <div id="checkOut"></div>
    <button class="big dark" id="printBtn" style="margin-top:8px">🖨 Print / gem som PDF</button>
    <button class="big" id="digitalBtn" style="margin-top:8px">📱 Digital udgave</button>
    <button class="small-btn" id="archSave" style="margin-top:6px">💾 Gem i arkiv nu</button>
    <p class="note">Gemmer en fil (theas-kryds-….html) i Overførsler. Skriv "klar" til Claude, så kommer den op på det faste link.</p>
    <label class="chk" style="margin-top:6px"><input type="checkbox" id="withFacit" checked> Facit på side 2</label>
    <p class="note">I Safari: vælg A4, skala 100 % og slå <i>Udskriv sidehoveder og sidefødder</i> fra.</p>
    <button class="small-btn" id="regen" style="margin-top:6px">↻ Nyt kryds med samme indstillinger</button>`;
    if ($('fillClues')) $('fillClues').onclick = fillMissingClues;
    $('checkClues').onclick = checkClues;
    $('harder').onclick = makeHarder;
    $('printBtn').onclick = () => { $('facitSheet') && ($('facitSheet').style.display = $('withFacit').checked ? '' : 'none'); window.print(); };
    $('regen').onclick = () => $('go').click();
    $('archSave').onclick = async () => { await archiveCurrent(); $('archSave').textContent = '✓ Gemt i arkivet'; };
    $('digitalBtn').onclick = () => busyBtn($('digitalBtn'), 'Pakker …', async () => {
      const missing = current.words.filter(w => !String(w.clue || '').trim()).map(w => w.word);
      if (missing.length) { alert(`${missing.length} ord mangler ledetråd (${missing.slice(0, 8).join(', ')}${missing.length > 8 ? ' …' : ''}).\nTryk "✨ Skriv manglende ledetråde" eller klik i de gule felter, og eksportér igen.`); return; }
      const html = await buildDigital();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = (WHO === 'thea' ? 'theas-kryds-' : WHO + '-kryds-') + ($('issue').value.split('·')[0].trim() || 'nr').toLowerCase().replace(/[^a-z0-9æøå]+/g, '-').replace(/^-|-$/g, '') + '.html';
      a.click();
      remember(); // tæller som "brugt", ligesom et print
    });
  }

  // ---------- Hemmelig besked (løsningsord) ----------
  // Hvert bogstav i beskeden får et nummereret felt i gitteret; boksene nederst samler beskeden.
  function assignSecret() {
    if (!current) return;
    const text = $('secret').value.trim();
    if (!text) { current.secret = null; return; }
    const byCh = {};
    current.cells.forEach((c, i) => { if (c.type === 'letter') (byCh[c.ch] = byCh[c.ch] || []).push(i); });
    for (const k in byCh) byCh[k].sort(() => Math.random() - 0.5);
    let n = 0;
    const missing = [];
    const words = text.split(/\s+/).map(w => [...G.normalize(w)]).filter(w => w.length).map(w => w.map(ch => {
      const idx = (byCh[ch] || []).pop();
      if (idx === undefined) missing.push(ch);
      return { ch, idx: idx === undefined ? null : idx, n: ++n };
    }));
    current.secret = { text, words, missing };
  }
  $('secret').addEventListener('input', () => {
    if (!current) return;
    clearTimeout(assignSecret.t);
    assignSecret.t = setTimeout(() => { assignSecret(); saveLast(); renderSheets(); renderResult(); }, 400);
  });

  // Gemmer seneste kryds uden de cirkulære henvisninger
  function saveLast() {
    const cells = current.cells.map(c => ({ type: c.type, ch: c.ch }));
    store.set('last', { ...current, cells });
  }

  // ---------- Rendering ----------
  function renderSheets() {
    $('emptyState').style.display = 'none';
    const k = current;
    const usableW = 175, usableH = (k.secret ? 188 : 210) - ($('theme').value === 'cls' ? 20 : 0); // mm – plads til printerens marginer, Safaris sidehoved og beskeden
    const cellMM = Math.min(usableW / k.W, usableH / k.H, 17);
    const cellPx = cellMM * 96 / 25.4;
    $('sheets').innerHTML = '';
    $('sheets').appendChild(sheet(k, cellPx, false));
    const f = sheet(k, cellPx * 0.55, true);
    f.id = 'facitSheet';
    $('sheets').appendChild(f);
    fitAll();
  }

  // Club De Svedige-grafik: palme (egen tegning) og sportsfigurer (Font Awesome Free, CC BY 4.0)
  const CLS_ART = {"palm": "<svg viewBox=\"0 0 64 80\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M29.5 79c1.2-16 3-31 6.2-48.5l3.6.4c-2.6 17.3-3.8 32.4-4.4 48.1z\"/><path d=\"M37 29C29 19 17 16 5 22c11-3 22 0 32 8z\"/><path d=\"M37 28C31 13 21 6 9 6c11 4 20 11 27 24z\"/><path d=\"M38 28C41 13 49 4 60 3c-9 6-15 14-21 27z\"/><path d=\"M38 29c9-10 20-11 26-3-8-3-17-1-26 5z\"/><path d=\"M37 28c-2-13 1-22 6-28-3 8-4 18-5 29z\"/><path d=\"M37 30c-8 0-16 6-20 16 6-7 12-11 21-13z\"/><path d=\"M38 30c8 1 14 8 16 17-5-8-10-12-17-14z\"/><circle cx=\"35\" cy=\"32\" r=\"2.6\"/><circle cx=\"40\" cy=\"33\" r=\"2.4\"/></g></svg>", "padel": "<svg viewBox=\"0 0 640 512\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M480 288c-50.1 0-93.6 28.8-114.6 70.8L132.9 126.3l.6-.6 60.1-60.1c87.5-87.5 229.3-87.5 316.8 0c67.1 67.1 82.7 166.3 46.8 248.3C535.8 297.6 509 288 480 288zM113.3 151.9L354.1 392.7c-1.4 7.5-2.1 15.3-2.1 23.3c0 23.2 6.2 44.9 16.9 63.7c-3 .2-6.1 .3-9.2 .3H357c-33.9 0-66.5-13.5-90.5-37.5l-9.8-9.8c-13.1-13.1-34.6-12.4-46.8 1.7L152.2 501c-5.8 6.7-14.2 10.7-23 11s-17.5-3.1-23.8-9.4l-32-32c-6.3-6.3-9.7-14.9-9.4-23.8s4.3-17.2 11-23l66.6-57.7c14-12.2 14.8-33.7 1.7-46.8l-9.8-9.8c-24-24-37.5-56.6-37.5-90.5v-2.7c0-22.8 6.1-44.9 17.3-64.3zM480 320a96 96 0 1 1 0 192 96 96 0 1 1 0-192z\"/></svg>", "swim": "<svg viewBox=\"0 0 576 512\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M309.5 178.4L447.9 297.1c-1.6 .9-3.2 2-4.8 3c-18 12.4-40.1 20.3-59.2 20.3c-19.6 0-40.8-7.7-59.2-20.3c-22.1-15.5-51.6-15.5-73.7 0c-17.1 11.8-38 20.3-59.2 20.3c-10.1 0-21.1-2.2-31.9-6.2C163.1 193.2 262.2 96 384 96h64c17.7 0 32 14.3 32 32s-14.3 32-32 32H384c-26.9 0-52.3 6.6-74.5 18.4zM160 160A64 64 0 1 1 32 160a64 64 0 1 1 128 0zM306.5 325.9C329 341.4 356.5 352 384 352c26.9 0 55.4-10.8 77.4-26.1l0 0c11.9-8.5 28.1-7.8 39.2 1.7c14.4 11.9 32.5 21 50.6 25.2c17.2 4 27.9 21.2 23.9 38.4s-21.2 27.9-38.4 23.9c-24.5-5.7-44.9-16.5-58.2-25C449.5 405.7 417 416 384 416c-31.9 0-60.6-9.9-80.4-18.9c-5.8-2.7-11.1-5.3-15.6-7.7c-4.5 2.4-9.7 5.1-15.6 7.7c-19.8 9-48.5 18.9-80.4 18.9c-33 0-65.5-10.3-94.5-25.8c-13.4 8.4-33.7 19.3-58.2 25c-17.2 4-34.4-6.7-38.4-23.9s6.7-34.4 23.9-38.4c18.1-4.2 36.2-13.3 50.6-25.2c11.1-9.4 27.3-10.1 39.2-1.7l0 0C136.7 341.2 165.1 352 192 352c27.5 0 55-10.6 77.5-26.1c11.1-7.9 25.9-7.9 37 0z\"/></svg>", "run": "<svg viewBox=\"0 0 448 512\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M320 48a48 48 0 1 0 -96 0 48 48 0 1 0 96 0zM125.7 175.5c9.9-9.9 23.4-15.5 37.5-15.5c1.9 0 3.8 .1 5.6 .3L137.6 254c-9.3 28 1.7 58.8 26.8 74.5l86.2 53.9-25.4 88.8c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l28.7-100.4c5.9-20.6-2.6-42.6-20.7-53.9L238 299l30.9-82.4 5.1 12.3C289 264.7 323.9 288 362.7 288H384c17.7 0 32-14.3 32-32s-14.3-32-32-32H362.7c-12.9 0-24.6-7.8-29.5-19.7l-6.3-15c-14.6-35.1-44.1-61.9-80.5-73.1l-48.7-15c-11.1-3.4-22.7-5.2-34.4-5.2c-31 0-60.8 12.3-82.7 34.3L57.4 153.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l23.1-23.1zM91.2 352H32c-17.7 0-32 14.3-32 32s14.3 32 32 32h69.6c19 0 36.2-11.2 43.9-28.5L157 361.6l-9.5-6c-17.5-10.9-30.5-26.8-37.9-44.9L91.2 352z\"/></svg>", "sail": "<svg viewBox=\"0 0 576 512\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M256 16c0-7 4.5-13.2 11.2-15.3s13.9 .4 17.9 6.1l224 320c3.4 4.9 3.8 11.3 1.1 16.6s-8.2 8.6-14.2 8.6H272c-8.8 0-16-7.2-16-16V16zM212.1 96.5c7 1.9 11.9 8.2 11.9 15.5V336c0 8.8-7.2 16-16 16H80c-5.7 0-11-3-13.8-8s-2.9-11-.1-16l128-224c3.6-6.3 11-9.4 18-7.5zM5.7 404.3C2.8 394.1 10.5 384 21.1 384H554.9c10.6 0 18.3 10.1 15.4 20.3l-4 14.3C550.7 473.9 500.4 512 443 512H133C75.6 512 25.3 473.9 9.7 418.7l-4-14.3z\"/></svg>"};
  // Svar på flere ord ("Ikke frisk"): hvor i det sammenskrevne ord begynder et nyt ord?
  function wordBreaks(w) {
    const out = []; let k = 0, sep = false;
    for (const ch of String(w.answer || '')) {
      const n = G.normalize(ch);
      if (!n) { if (k > 0) sep = true; continue; }
      if (sep) { out.push(k); sep = false; }
      k += n.length;
    }
    return out.filter(i => i > 0 && i < w.word.length);
  }
  // celle-indeks → 'A' / 'D' / 'AD': tyk streg før dette bogstav (vandret / lodret)
  function breakMap(k) {
    const m = new Map();
    for (const w of k.words) for (const b of wordBreaks(w)) {
      const idx = (w.r + (w.dir === 'D' ? b : 0)) * k.W + w.c + (w.dir === 'A' ? b : 0);
      m.set(idx, (m.get(idx) || '') + w.dir);
    }
    return m;
  }
  function sheet(k, cellPx, facit) {
    const el = document.createElement('div');
    el.className = 'sheet ' + ($('theme').value === 'y2kjul' ? 'y2k y2kjul' : $('theme').value) + (facit ? ' facit' : '');
    el.innerHTML = $('theme').value === 'cls'
      ? `<div class="masthead clshead"><img class="clslogo" src="assets/club-de-svedige.png" alt="Club De Svedige"><div class="issue">${facit ? 'Facit' : esc($('issue').value)}</div></div>`
      : `<div class="masthead">
        <div class="logo">${esc($('title').value)}</div>
        <div class="issue">${facit ? 'Facit' : esc($('issue').value)}</div>
      </div>`;
    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.style.gridTemplateColumns = `repeat(${k.W}, ${cellPx}px)`;
    grid.style.gridAutoRows = cellPx + 'px';
    const fontPx = cellPx * 0.6;
    const brk = breakMap(k);
    let imgPlaced = false, invCounter = 0;
    const secretAt = new Map();
    if (k.secret) for (const s of k.secret.words.flat()) if (s.idx !== null) secretAt.set(s.idx, s.n);
    k.cells.forEach((cell, i) => {
      const r = Math.floor(i / k.W), c = i % k.W;
      if (cell.type === 'img') {
        if (imgPlaced) return;
        imgPlaced = true;
        const d = document.createElement('div');
        d.className = 'imgcell ' + $('ifilter').value;
        d.style.fontSize = cellPx * 0.6 + 'px';
        d.style.gridColumn = `${c + 1} / span ${k.image.w}`;
        d.style.gridRow = `${r + 1} / span ${k.image.h}`;
        d.innerHTML = imageURL ? `<img src="${imageURL}" alt="">${['f-y2k', 'f-jul'].includes($('ifilter').value) ? (fx => $('ifilter').value === 'f-jul' ? julFx(fx) : fx)($('imgAns').value.trim() ? Y2K_FX.replace('class="y2kfx"', 'class="y2kfx lite"') : Y2K_FX) : ''}` :
          `<div class="cover"><span>${esc($('issue').value.split('·')[0].trim() || 'Nr. 1')}</span><small>${esc($('title').value)}</small>${facit ? '' : '<em class="no-print">Klik for at vælge billede</em>'}</div>`;
        if (!facit) d.onclick = () => $('imgfile').click();
        grid.appendChild(d);
        return;
      }
      const d = document.createElement('div');
      if (cell.type === 'letter') {
        d.className = 'cell letter';
        const br = brk.get(i); if (br) { if (br.includes('A')) d.classList.add('ba'); if (br.includes('D')) d.classList.add('bd'); }
        d.style.fontSize = fontPx + 'px';
        if (facit) d.textContent = cell.ch;
        if (secretAt.has(i)) {
          d.classList.add('sec');
          d.insertAdjacentHTML('beforeend', `<span class="num" style="font-size:${Math.max(6, cellPx * 0.2)}px">${secretAt.get(i)}</span>`);
        }
      } else if (cell.across || cell.down) {
        invCounter++;
        // ca. hvert 7. ledetrådsfelt i sort, som i bladet
        const inv = (i * 7 + 3) % 11 === 0;
        d.className = 'cell clue' + (inv ? ' inv' : '');
        for (const w of [cell.across, cell.down]) {
          if (!w) continue;
          const t = document.createElement('div');
          t.className = 'c ' + (w === cell.across ? 'a' : 'd') + (w.clue ? '' : ' missing');
          showClue(t, w.clue);
          if (isIcon(w.clue)) t.classList.add('ico');
          t.dataset.fit = '1';
          t.title = w.word;
          if (!facit) {
            t.contentEditable = 'true';
            t.spellcheck = false;
            t.onfocus = () => { t.textContent = w.clue || ''; }; // rediger den rå tekst med ___
            t.onblur = () => {
              const v = t.textContent.trim();
              if (v === (w.clue || '')) { showClue(t, w.clue); fitAll(); return; }
              w.clue = v;
              showClue(t, v);
              t.classList.toggle('missing', !v);
              if (v && !w.own) { learned[w.word] = v; store.set('learned', learned); }
              saveLast();
              renderResult();
              fitAll();
            };
          }
          d.appendChild(t);
        }
      } else if (r === 0 || c === 0 || (r > 0 && k.cells[i - k.W].type === 'img') || (c > 0 && k.cells[i - 1].type === 'img')) {
        d.className = 'cell frame'; // ubrugte felter i rammen og langs billedet
      } else {
        d.className = 'cell deco';
        d.style.fontSize = cellPx * 0.4 + 'px';
        d.textContent = { y2k: '✦', y2kjul: '❄', cls: '' }[$('theme').value] ?? '★';
      }
      grid.appendChild(d);
    });
    el.appendChild(grid);
    if (k.secret && k.secret.words.length) {
      const box = ['cls', 'y2k', 'y2kjul'].includes($('theme').value) && !facit ? Math.min(cellPx * 0.82, 40) : Math.min(cellPx * (facit ? 1 : 0.62), 34);
      el.insertAdjacentHTML('beforeend', `<div class="secret">${facit ? '' : '<div class="slabel">Hemmelig besked</div>'}<div class="swords">${
        k.secret.words.map(w => `<div class="sword">${w.map(s => `<div class="sbox" style="width:${box}px;height:${box}px;font-size:${box * 0.55}px">${facit ? s.ch : ''}<span>${s.n}</span></div>`).join('')}</div>`).join('')
      }</div></div>`);
    }
    const gridW = k.W * cellPx + (k.W + 1);
    el.insertAdjacentHTML('beforeend', `<div class="footer"${['cls', 'y2k', 'y2kjul'].includes($('theme').value) ? ` style="width:${gridW}px"` : ''}><span>${esc($('title').value)}</span><span>${facit ? 'Ingen snyd, ' + esc(R.name) : ({ y2k: '♡ Løs med glitterpen ♡', y2kjul: '❄ Løs med gløgg i hånden ❄', cls: 'Løses bedst ved poolen' }[$('theme').value] || 'Løs med kuglepen ✎')}</span></div>`);
    return el;
  }

  // "___" tegnes som en rigtig streg, så det ser ens ud i alle browsere og på print
  function showClue(t, clue) {
    if (isSound(clue)) { t.innerHTML = '<i class="fa-solid fa-volume-high"></i>'; return; } // lyd: kun højttaler-ikon
    if (/^ikon:/.test(clue)) { t.innerHTML = `<i class="fa-solid fa-${esc(clue.slice(5))}"></i>`; return; }
    if (/^logo:/.test(clue)) { t.innerHTML = `<img class="brand" alt="" src="${LOGO_CDN}${esc(clue.slice(5))}.svg">`; return; }
    if (isIcon(clue)) { t.innerHTML = `<span class="icon">${esc(clue)}</span>`; return; } // filter på ikonet selv, ikke feltet (Safari-streg)
    const html = esc(clue || '').replace(/_{2,}/g, '<span class="blank"></span>').replace(/📷\uFE0F?\s*/g, '<i class="fa-solid fa-camera"></i> ');
    t.innerHTML = html.includes('blank') ? `<span>${html}</span>` : html; // ét inline-element, så stregen flyder med teksten
  }

  // En ledetråd, der kun er et ikon/emoji, tegnes stort som piktogram
  const julFx = (fx) => { let n = 0; return fx.replace('class="y2kfx', 'class="y2kfx jul').replace(/✦/g, () => n++ % 3 ? '✦' : '❄'); }; // hver tredje glimt bliver et snefnug
  const Y2K_FX = `<div class="y2kfx"><i class="tint"></i><i class="veil"></i><i class="haze"></i><i class="rhine"></i><span class="spk" style="left:9%;top:13%;font-size:1.1em">✦</span><span class="spk" style="left:86%;top:17%;font-size:.7em">✦</span><span class="spk" style="left:79%;top:74%;font-size:1.3em">✦</span><span class="spk" style="left:15%;top:82%;font-size:.75em">✦</span><span class="spk" style="left:55%;top:9%;font-size:.55em">✦</span><span class="spk" style="left:92%;top:91%;font-size:.6em">✦</span><span class="spk" style="left:33%;top:42%;font-size:.45em">✦</span></div>`; // lyserødt slør, rhinsten og glimt over billedet
  const LOGO_CDN = 'https://cdn.jsdelivr.net/npm/simple-icons@16.30.0/icons/';
  const isIcon = (c) => !!c && (/^(ikon|logo):[a-z0-9-]+$/.test(c) || /^lyd:/.test(c) || (/^\p{Extended_Pictographic}/u.test(c) && [...c.replace(/\uFE0F/g, '')].length <= 2));

  // Gør ledetrådsteksten så stor som muligt uden at flyde over
  function fitAll() {
    document.querySelectorAll('[data-fit]').forEach(t => {
      const cellPx = t.parentElement.clientWidth;
      const overflows = () => t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1;
      const shrink = (min) => {
        let size = cellPx * (t.classList.contains('ico') ? 0.42 : 0.22);
        t.style.fontSize = size + 'px';
        while (overflows() && size > min) { size -= 0.3; t.style.fontSize = size + 'px'; }
      };
      // 1) hele ord, 2) dansk orddeling med bindestreg, 3) brud hvor som helst – første der passer
      t.classList.remove('hy', 'brk');
      shrink(Math.max(7, cellPx * 0.15));
      if (overflows()) { t.classList.add('hy'); shrink(5.5); }
      if (overflows()) { t.classList.add('brk'); shrink(5); }
    });
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  // ---------- Lyd-ledetråde: "lyd:<id> valgfri tekst" – klippet ligger i IndexedDB ('lyde') ----------
  const isSound = (c) => /^lyd:[a-z0-9]+/.test(c || '');
  const soundId = (c) => c.slice(4).split(' ')[0];
  const soundHint = (c) => c.replace(/^lyd:[a-z0-9]+\s*/, '');
  const sndPut = (id, data) => archTx('readwrite', st => st.put({ id, data }), 'lyde');
  const LYDE = window.KrydsLyde ? KrydsLyde.LYDE : {};
  const builtinCache = {};
  const sndGet = async (id) => {
    if (LYDE[id]) {
      if (!builtinCache[id]) {
        if (LYDE[id].fil) { // popkultur-klip: filen hentes og indlejres som data-URL
          const b = await (await fetch(LYDE[id].fil)).blob();
          builtinCache[id] = await new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).replace(/^data:[^;]*;/, 'data:audio/wav;')); r.readAsDataURL(b); });
        } else { const r = await KrydsLyde.render(id); builtinCache[id] = toWav(r.data, r.rate); }
      }
      return builtinCache[id];
    }
    return archTx('readonly', st => st.get(id), 'lyde').then(r => r && r.data).catch(() => null);
  };
  // Bibliotek (indbyggede lyde) og ønskeliste (klip du selv optager) i Ordbank-fanen
  const WISH = [ // klip, der ikke findes på myinstants – optag dem selv
    ['FISK', '', 'Asterix "Den er ikke frisk" dansk tale'],
    ['EGON', '', 'Olsen-banden "Skide godt, Egon"'],
    ['BAMSE', '', 'Bamse og Kylling intro'],
  ];
  // Dine egne svar til bibliotekets lyde: { id: ['WILLSMITH', 'WILL'] } – tom liste = klippet bruges ikke
  const sndAns = store.get('sndAnswers', {});
  const sndDefault = (id) => LYDE[id].svar.map(x => x[0]);
  const sndRemoved = new Set(store.get('sndRemoved', []));   // lyde du har slettet (✕) – bruges aldrig
  const sndAnswers = (id) => sndRemoved.has(id) ? [] : (sndAns[id] || sndDefault(id));
  function renderSoundLib() {
    const gone = Object.keys(LYDE).filter(id => sndRemoved.has(id));
    $('sndLib').innerHTML = Object.entries(LYDE).filter(([id]) => !sndRemoved.has(id)).sort((a, b) => !!b[1].fil - !!a[1].fil).map(([id, L]) => {
      const ans = sndAnswers(id), changed = !!sndAns[id];
      return `<div class="w" style="grid-template-columns:1fr auto auto auto"><div><input type="text" data-ans="${id}" value="${esc(ans.join(', '))}" placeholder="slået fra" title="Svar – flere adskilt med komma. Tomt = bruges ikke" style="width:100%;font-weight:600;${ans.length ? '' : 'opacity:.55'}"></div>
        <button title="Afspil" data-lib="${id}">▶</button>${changed ? `<button title="Tilbage til ${esc(sndDefault(id).join(', '))}" data-reset="${id}">↺</button>` : '<span></span>'}<button title="Slet lyden – den bruges aldrig" data-rm="${id}">✕</button></div>`;
    }).join('') + (gone.length ? `<div class="w"><span class="c">${gone.length} slettet: ${gone.map(id => `<a href="#" data-undo="${id}" title="Fortryd">${esc(sndDefault(id)[0])} ↺</a>`).join(' · ')}</span></div>` : '');
    $('sndLib').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { sndRemoved.add(b.dataset.rm); store.set('sndRemoved', [...sndRemoved]); renderSoundLib(); });
    $('sndLib').querySelectorAll('[data-undo]').forEach(a => a.onclick = (e) => { e.preventDefault(); sndRemoved.delete(a.dataset.undo); store.set('sndRemoved', [...sndRemoved]); renderSoundLib(); });
    $('sndLib').querySelectorAll('[data-lib]').forEach(b => b.onclick = async () => playData(await sndGet(b.dataset.lib)));
    $('sndLib').querySelectorAll('[data-ans]').forEach(inp => inp.onchange = () => {
      const id = inp.dataset.ans;
      const list = inp.value.split(',').map(a => a.trim().toUpperCase()).filter(Boolean);
      const bad = list.filter(a => G.normalize(a).length < 2 || G.normalize(a).length > 22);
      if (bad.length) { alert('Svar skal have 2–22 bogstaver: ' + bad.join(', ')); inp.value = sndAnswers(id).join(', '); return; }
      if (list.join(',') === sndDefault(id).join(',')) delete sndAns[id]; else sndAns[id] = list;
      store.set('sndAnswers', sndAns); renderSoundLib();
    });
    $('sndLib').querySelectorAll('[data-reset]').forEach(b => b.onclick = () => { delete sndAns[b.dataset.reset]; store.set('sndAnswers', sndAns); renderSoundLib(); });
    $('sndWish').innerHTML = WISH.map(([a, h, q], i) => `<div class="w"><div><b>${esc(a)}</b> <span class="c">${esc(q)}</span></div>
      <a class="small-btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">Find ↗</a>
      <button title="Udfyld formularen" data-wish="${i}">Brug</button></div>`).join('');
    $('sndWish').querySelectorAll('[data-wish]').forEach(b => b.onclick = () => {
      $('nAns').value = WISH[+b.dataset.wish][0]; $('nCat').value = 'lyde'; $('nSnd').click();
    });
  }
  async function soundsFor(words) {
    const out = {};
    for (const w of words) if (isSound(w.clue)) { const id = soundId(w.clue); if (!out[id]) { const d = await sndGet(id); if (d) out[id] = d; } }
    return out;
  }
  // Klip et uddrag (start/længde i sek.), mono 22 kHz, blød ind/ud-toning, normaliseret → WAV som data-URL
  async function clipAudio(file, start, len) {
    const AC = window.AudioContext || window.webkitAudioContext, ctx = new AC();
    const src = await ctx.decodeAudioData(await file.arrayBuffer()); ctx.close();
    const rate = 22050;
    start = Math.max(0, Math.min(start || 0, src.duration - 0.5));
    len = Math.max(1, Math.min(len || 6, 15, src.duration - start));
    const off = new OfflineAudioContext(1, Math.ceil(len * rate), rate);
    const s = off.createBufferSource(); s.buffer = src;
    const g = off.createGain(), f = Math.min(0.25, len / 4);
    g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(1, f); g.gain.setValueAtTime(1, len - f); g.gain.linearRampToValueAtTime(0, len);
    s.connect(g).connect(off.destination); s.start(0, start, len);
    return toWav((await off.startRendering()).getChannelData(0), rate);
  }
  function toWav(d, rate) {
    let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v));
    const k = peak > 0 ? 0.95 / peak : 1, b = new DataView(new ArrayBuffer(44 + d.length * 2));
    const str = (o, t) => [...t].forEach((ch, i) => b.setUint8(o + i, ch.charCodeAt(0)));
    str(0, 'RIFF'); b.setUint32(4, 36 + d.length * 2, true); str(8, 'WAVE'); str(12, 'fmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); str(36, 'data'); b.setUint32(40, d.length * 2, true);
    for (let i = 0; i < d.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i] * k)) * 32767, true);
    const bytes = new Uint8Array(b.buffer); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return 'data:audio/wav;base64,' + btoa(bin);
  }
  let player = null;
  const playData = (d) => { if (player) player.pause(); if (d) { player = new Audio(d); player.play(); } };
  const pendingClip = () => clipAudio($('nSnd').files[0], +$('nSndStart').value, +$('nSndLen').value);
  $('nSndPlay').onclick = async () => {
    if (!$('nSnd').files[0]) { alert('Vælg først en lydfil (eller en video med lyd).'); return; }
    try { playData(await pendingClip()); $('nSndRow').dataset.ok = '1'; } catch (e) { alert('Kunne ikke læse lyden: ' + e.message); }
  };
  $('nSnd').onchange = () => {
    const f = !!$('nSnd').files[0];
    $('nSndRow').hidden = !f; $('nSndRow').dataset.ok = '';
    $('nClue').disabled = f; $('nClue').placeholder = f ? 'Ikke nødvendig – lyden er ledetråden 🔊' : 'fx Svindler i Thailand';
    if (f) { $('nClue').value = ''; $('nCat').value = 'lyde'; }
  };
  ['nSndStart', 'nSndLen'].forEach(id => $(id).addEventListener('input', () => { $('nSndRow').dataset.ok = ''; }));

  // ---------- Ordbank-fanen ----------
  function renderOwn() {
    $('ownCount').textContent = `(${own.length})`;
    $('ownList').innerHTML = own.length ? own.map((w, i) => `<div class="w">
      <div>${isSound(w.clue) ? `<input type="text" data-oans="${i}" value="${esc(w.answer)}" title="Ret svaret" style="width:9em;font-weight:600">` : `<b>${esc(w.answer)}</b>`} <span class="c">${isSound(w.clue) ? '🔊 lydklip' : esc(w.clue)} · ${CATS[w.category] || w.category}</span></div>
      ${isSound(w.clue) ? `<button title="Afspil lyden" data-play="${i}">▶</button>` : ''}
      <button title="Skal med i næste kryds" data-must="${i}">${w.must ? '📌' : '⚪'}</button>
      <button title="Slet" data-del="${i}">✕</button></div>`).join('') : '<div class="w"><span class="c">Ingen egne ord endnu.</span></div>';
    $('ownList').querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (!confirm(`Slet "${own[b.dataset.del].answer}"?`)) return;
      own.splice(+b.dataset.del, 1); store.set('own', own); renderOwn(); renderCats();
    });
    $('ownList').querySelectorAll('[data-oans]').forEach(inp => inp.onchange = () => {
      const v = inp.value.trim().toUpperCase();
      if (G.normalize(v).length < 2) { inp.value = own[+inp.dataset.oans].answer; return; }
      own[+inp.dataset.oans].answer = v; store.set('own', own); renderOwn();
    });
    $('ownList').querySelectorAll('[data-play]').forEach(b => b.onclick = async () => {
      const d = await sndGet(soundId(own[+b.dataset.play].clue));
      d ? playData(d) : alert('Lydklippet findes ikke i denne browser – tilføj det igen.');
    });
    $('ownList').querySelectorAll('[data-must]').forEach(b => b.onclick = () => {
      const w = own[+b.dataset.must]; w.must = !w.must; store.set('own', own); renderOwn();
    });
  }
  function addOwn(answer, clue, category, must) {
    const norm = G.normalize(answer);
    if (norm.length < 2) { alert('Svaret skal have mindst 2 bogstaver.'); return false; }
    const ex = own.find(w => G.normalize(w.answer) === norm);
    if (ex) Object.assign(ex, { clue, category, must: must || ex.must });
    else own.unshift({ answer, clue, category, must });
    store.set('own', own);
    return true;
  }
  $('addWord').onclick = async () => {
    const a = $('nAns').value.trim(), file = $('nSnd').files[0];
    let c = $('nClue').value.trim();
    if (!a || (!c && !file)) { alert('Skriv både svar og ledetråd (eller vælg en lyd).'); return; }
    if (file && $('nSndRow').dataset.ok !== '1') { alert('Tryk ▶ Hør klip først, så du er sikker på, at det er det rigtige uddrag.'); return; }
    if (file) {
      try {
        const id = Date.now().toString(36);
        await sndPut(id, await pendingClip());
        c = `lyd:${id}`;
      } catch (e) { alert('Kunne ikke gemme lyden: ' + e.message); return; }
    }
    if (addOwn(a, c, file ? 'lyde' : $('nCat').value, $('nMust').checked)) {
      if (!file) store.set('lastCat_' + WHO, $('nCat').value);
      $('nAns').value = ''; $('nClue').value = ''; $('nMust').checked = false;
      $('nSnd').value = ''; $('nSnd').onchange();
      renderOwn(); renderCats();
    }
  };
  $('search').oninput = () => {
    const q = $('search').value.trim().toLowerCase();
    if (q.length < 2) { $('searchList').innerHTML = ''; return; }
    const all = [...own.map(w => ({ ...w, own: true })), ...base];
    const hits = all.filter(w => w.answer.toLowerCase().includes(q) || w.clue.toLowerCase().includes(q)).slice(0, 60);
    $('searchList').innerHTML = hits.map(w => `<div class="w"><div><b>${esc(w.answer)}</b> <span class="c">${esc(w.clue)} · ${CATS[w.category] || w.category}${w.own ? ' · eget' : ''}</span></div></div>`).join('') || '<div class="w"><span class="c">Intet fundet.</span></div>';
  };
  $('bankInfo').textContent = `Startbanken har ${base.length} ord med ledetråd + ${fillWords.length} fyldord. Du kan også rette direkte i ordbank.js.`;
  $('exportBtn').onclick = async () => {
    const sounds = await soundsFor(own.map(w => ({ clue: w.clue })));
    const blob = new Blob([JSON.stringify({ own, learned, sounds, extra, badClues: [...badClues], blacklist, sndAnswers: sndAns, sndRemoved: [...sndRemoved] }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `kryds-ordbank-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  $('importFile').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      for (const [id, d] of Object.entries(data.sounds || {})) await sndPut(id, d);
      Object.assign(extra, data.extra || {}); saveExtra();
      for (const c of data.badClues || []) badClues.add(c); store.set('badClues', [...badClues]);
      if (data.blacklist) { blacklist = [...new Set([...blacklist, ...data.blacklist])]; store.set('blacklist', blacklist); }
      Object.assign(sndAns, data.sndAnswers || {}); store.set('sndAnswers', sndAns);
      for (const id of data.sndRemoved || []) sndRemoved.add(id); store.set('sndRemoved', [...sndRemoved]);
      for (const w of data.own || []) addOwn(w.answer, w.clue, w.category || 'intern', !!w.must);
      Object.assign(learned, data.learned || {}); store.set('learned', learned);
      renderOwn(); renderCats();
      alert(`Importeret: ${(data.own || []).length} ord.`);
    } catch (err) { alert('Kunne ikke læse filen: ' + err.message); }
  };

  // ---------- Arkiv (IndexedDB – rummer mange kryds med billeder) ----------
  const archDB = () => new Promise((res, rej) => {
    const r = indexedDB.open('theas-kryds', 2);
    r.onupgradeneeded = () => { for (const n of ['arkiv', 'lyde']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: 'id' }); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const archTx = async (mode, fn, store = 'arkiv') => {
    const db = await archDB();
    return new Promise((res, rej) => {
      const tx = db.transaction(store, mode); const st = tx.objectStore(store);
      const out = fn(st); tx.oncomplete = () => res(out && out.result !== undefined ? out.result : out); tx.onerror = () => rej(tx.error);
    });
  };
  const puzzleId = (k) => k.cells.map(c => c.ch || '.').join('').split('').reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36);
  async function archiveCurrent() {
    if (!current) return;
    try {
      const cells = current.cells.map(c => ({ type: c.type, ch: c.ch }));
      const entry = { id: puzzleId(current), savedAt: new Date().toISOString(),
        settings: { title: $('title').value, issue: $('issue').value, theme: $('theme').value, ifilter: $('ifilter').value, secret: $('secret').value, imgAns: $('imgAns').value },
        image: imageURL || null, crossword: { ...current, cells }, sounds: await soundsFor(current.words) };
      await archTx('readwrite', st => st.put(entry));
      renderArchive();
    } catch (e) { console.warn('Arkiv: kunne ikke gemme', e); }
  }
  function loadEntry(e) {
    const s = e.settings || {};
    for (const k of ['title', 'issue', 'theme', 'ifilter', 'secret', 'imgAns']) if (s[k] !== undefined) $(k).value = s[k];
    imageURL = e.image || null; store.set('image', imageURL);
    for (const [id, data] of Object.entries(e.sounds || {})) sndPut(id, data);
    current = JSON.parse(JSON.stringify(e.crossword));
    current.fromArchive = true;
    for (const c of current.cells) { c.across = null; c.down = null; }
    for (const w of current.words) current.cells[w.clueIdx][w.dir === 'A' ? 'across' : 'down'] = w;
    saveSettings(); saveLast(); renderSheets(); renderResult();
  }
  async function renderArchive() {
    let list = [];
    try { list = await archTx('readonly', st => st.getAll()); } catch { $('archList').innerHTML = '<div class="w"><span class="c">Arkivet kunne ikke åbnes i denne browser.</span></div>'; return; }
    list.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
    $('archList').innerHTML = list.length ? list.map(e => {
      const s = e.settings || {}, k = e.crossword, d = new Date(e.savedAt);
      const secret = k.secret ? k.secret.words.map(w => w.map(x => x.ch).join('')).join(' ') : '';
      return `<div class="w" style="grid-template-columns:${e.image ? '44px ' : ''}1fr auto auto auto">
        ${e.image ? `<img src="${e.image}" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:6px">` : ''}
        <div><b>${esc(s.issue || 'Uden nummer')}</b><br><span class="c">${d.toLocaleDateString('da-DK')} kl. ${d.toLocaleTimeString('da-DK', { hour: '2-digit', minute: '2-digit' })} · ${k.W}×${k.H} · ${k.words.length} ord${secret ? ' · ' + esc(secret) : ''}</span></div>
        <button title="Åbn i redigering" data-aopen="${e.id}">Åbn</button>
        <button title="Lav digital udgave igen" data-adig="${e.id}">📱</button>
        <button title="Slet fra arkivet" data-adel="${e.id}">✕</button></div>`;
    }).join('') : '<div class="w"><span class="c">Ingen gemte kryds endnu.</span></div>';
    const byId = (id) => list.find(e => e.id === id);
    $('archList').querySelectorAll('[data-aopen]').forEach(b => b.onclick = () => { loadEntry(byId(b.dataset.aopen)); document.querySelector('[data-tab=lav]').click(); });
    $('archList').querySelectorAll('[data-adig]').forEach(b => b.onclick = () => { loadEntry(byId(b.dataset.adig)); $('digitalBtn').click(); });
    $('archList').querySelectorAll('[data-adel]').forEach(b => b.onclick = async () => {
      if (!confirm('Slet dette kryds fra arkivet? Det kan ikke fortrydes.')) return;
      await archTx('readwrite', st => st.delete(b.dataset.adel)); renderArchive();
    });
  }
  // Importér en digital udgave (theas-kryds-….html) tilbage til et kryds i arkivet
  $('archImport').onchange = async (ev) => {
    let n = 0;
    for (const f of ev.target.files) {
      try {
        const html = await f.text();
        const m = html.match(/<script id="kryds-data" type="application\/json">([\s\S]*?)<\/script>/);
        if (!m) continue;
        const D = JSON.parse(m[1]);
        const sol = decodeURIComponent(escape(atob(D.sol)));
        const cells = D.cells.map((c, i) => ({ type: c.t === 'L' ? 'letter' : c.t === 'I' ? 'img' : 'block', ch: c.t === 'L' ? sol[i] : null }));
        const words = D.words.map(w => ({ word: w.cells.map(i => sol[i]).join(''), clue: w.clue, answer: w.cells.map(i => sol[i]).join(''), category: '', own: false,
          weight: 1, r: Math.floor(w.cells[0] / D.W), c: w.cells[0] % D.W, dir: w.dir, clueIdx: w.clueIdx }));
        const secret = D.secret ? { text: D.secret.map(w => w.map(x => x.ch).join('')).join(' '), words: D.secret, missing: [] } : null;
        const crossword = { W: D.W, H: D.H, cells, words, image: D.image ? { w: D.image.w, h: D.image.h, side: 'left' } : null, secret, stats: {} };
        const entry = { id: puzzleId(crossword), savedAt: new Date(f.lastModified || Date.now()).toISOString(),
          settings: { title: D.title, issue: D.issue, theme: D.look, ifilter: D.image ? D.image.filter : '', secret: secret ? secret.text : '', imgAns: '' },
          image: D.image ? D.image.src : null, crossword, sounds: D.sounds || {} };
        for (const [id, data] of Object.entries(D.sounds || {})) await sndPut(id, data);
        await archTx('readwrite', st => st.put(entry)); n++;
      } catch (e) { console.warn('Import fejlede for', f.name, e); }
    }
    ev.target.value = '';
    renderArchive();
    alert(`${n} kryds hentet ind i arkivet.`);
  };

  // ---------- Digital udgave (spiller-side med alt indbygget) ----------
  async function svgData(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error('Kunne ikke hente ikon: ' + url);
    const txt = await r.text();
    return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(txt)));
  }
  async function buildDigital() {
    const k = current, W = k.W;
    const brk = breakMap(k);
    const cells = k.cells.map((cell, i) => {
      const r = Math.floor(i / W), c = i % W;
      if (cell.type === 'img') return { t: 'I' };
      if (cell.type === 'letter') return brk.has(i) ? { t: 'L', b: brk.get(i) } : { t: 'L' };
      if (cell.across || cell.down) return { t: 'C', inv: (i * 7 + 3) % 11 === 0 };
      const frame = r === 0 || c === 0 || (r > 0 && k.cells[i - W].type === 'img') || (c > 0 && k.cells[i - 1].type === 'img');
      return { t: frame ? 'F' : 'S' };
    });
    const words = k.words.map(w => {
      const start = w.r * W + w.c, step = w.dir === 'A' ? 1 : W;
      return { dir: w.dir, clue: w.clue || '', clueIdx: w.clueIdx, cells: [...w.word].map((_, j) => start + j * step) };
    });
    words.forEach((w, i) => { const cc = cells[w.clueIdx]; if (cc.t === 'C') cc[w.dir === 'A' ? 'a' : 'd'] = i; });
    const icons = {};
    for (const w of words) {
      if (icons[w.clue]) continue;
      if (w.clue.startsWith('ikon:')) icons[w.clue] = await svgData(`https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/svgs/solid/${w.clue.slice(5)}.svg`);
      if (w.clue.startsWith('logo:')) icons[w.clue] = await svgData(`${LOGO_CDN}${w.clue.slice(5)}.svg`);
    }
    const sounds = await soundsFor(words);
    const lost = words.filter(w => isSound(w.clue) && !sounds[soundId(w.clue)]);
    if (lost.length) throw new Error('Lydklip mangler for: ' + lost.map(w => w.clue).join(', ') + ' – tilføj lyden igen under Ordbank.');
    const solStr = k.cells.map(c => c.type === 'letter' ? c.ch : '.').join('');
    const issue = $('issue').value;
    const data = {
      id: solStr.split('').reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36),
      title: $('title').value, issue, look: $('theme').value, W, H: k.H, cells, words,
      sol: btoa(unescape(encodeURIComponent(solStr))),
      secret: k.secret ? k.secret.words.map(w => w.map(s => ({ n: s.n, idx: s.idx, ch: s.ch }))) : null,
      image: k.image ? { w: k.image.w, h: k.image.h, src: imageURL || null, filter: $('ifilter').value, lite: !!$('imgAns').value.trim(), cover: issue.split('·')[0].trim() || 'Nr. 1' } : null,
      icons, sounds,
      logo: $('theme').value === 'cls' ? await fetch('assets/club-de-svedige.png').then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); })) : null,
    };
    const tpl = await (await fetch('spiller.html', { cache: 'no-store' })).text();
    const title = `${$('title').value} ${issue.split('·')[0].trim()}`.trim();
    return tpl.replace('{{TITLE}}', esc(title)).replace('{{DATA}}', () => JSON.stringify(data).replace(/</g, '\\u003c'));
  }

  // ---------- Overblik over ordforrådet (stort vindue) ----------
  const vocabState = { limit: 800 };
  async function openVocab() {
    $('vocab').hidden = false; document.body.style.overflow = 'hidden';
    // hvor er ordet brugt? arkivet har nummer + den ledetråd, der stod i krydset
    let arch = [];
    try { arch = await archTx('readonly', st => st.getAll()); } catch {}
    const used = new Map();
    arch.sort((a, b) => (a.savedAt || '').localeCompare(b.savedAt || ''));
    for (const e of arch) {
      const nr = ((e.settings && e.settings.issue) || '').split('·')[0].trim() || (e.savedAt || '').slice(0, 10);
      for (const w of (e.crossword && e.crossword.words) || []) {
        const k = w.word; if (!used.has(k)) used.set(k, []);
        if (!used.get(k).some(u => u.nr === nr)) used.get(k).push({ nr, clue: w.clue || '' });
      }
    }
    const hLabel = (h) => h.issue ? 'Nr. ' + h.issue : /^\d{1,3}$/.test(h.date || '') ? 'Nr. ' + (+h.date) : (h.date || '');
    for (const h of history) { const nr = hLabel(h); for (const k of h.words) { if (!used.has(k)) used.set(k, []); if (!used.get(k).some(u => u.nr === nr)) used.get(k).push({ nr, clue: '' }); } }
    vocabState.used = used;
    if (!$('vCat').options.length) $('vCat').innerHTML = '<option value="">Alle kategorier</option>' + Object.entries(CATS).filter(([k]) => k !== 'lyde').map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
    renderVocab();
  }
  function vocabRows() {
    const rows = new Map();
    const add = (word, data) => { const k = G.normalize(word); if (k.length < 2) return; const r = rows.get(k) || { word: k, clues: [], cats: new Set(), src: new Set() }; r.cats.add(data.cat); r.src.add(data.src); for (const c of data.clues) if (!r.clues.some(x => x.text === c.text)) r.clues.push(c); rows.set(k, r); };
    for (const w of base) add(w.answer, { cat: w.category, src: 'bank', clues: w.clues.map(c => ({ text: c.replace(/^!/, ''), hard: c.startsWith('!'), bank: true })) });
    for (const w of own) if (!isSound(w.clue)) add(w.answer, { cat: w.category, src: 'egen', clues: [{ text: w.clue }] });
    for (const [k, v] of Object.entries(learned)) add(k, { cat: 'fyld', src: 'husket', clues: [{ text: v, learned: true }] });
    for (const [k, e] of Object.entries(extra)) add(k, { cat: e.cat, src: rows.has(k) ? 'bank' : 'tilføjet', clues: e.clues.map(c => ({ text: c.replace(/^!/, ''), hard: c.startsWith('!'), extra: true })) });
    return [...rows.values()];
  }
  function renderVocab() {
    const q = $('vSearch').value.trim().toLowerCase(), cat = $('vCat').value, src = $('vSrc').value, len = $('vLen').value, st = $('vStatus').value;
    const used = vocabState.used || new Map(), banned = new Set(blacklist);
    const lenOk = (n) => !len || (len === '2' ? n === 2 : len === '3' ? n === 3 : len === '4' ? n >= 4 && n <= 5 : len === '6' ? n >= 6 && n <= 8 : n >= 9);
    let rows = vocabRows().filter(r =>
      (!cat || r.cats.has(cat)) && lenOk(r.word.length) &&
      (!src || (src === 'brugt' ? used.has(r.word) : r.src.has(src))) &&
      (st === 'alle' || (st === 'slettet') === banned.has(r.word)) &&
      (!q || r.word.toLowerCase().includes(q) || r.clues.some(c => c.text.toLowerCase().includes(q))));
    const lastNr = (r) => { const u = used.get(r.word); return u ? u[u.length - 1].nr : ''; };
    rows.sort(src === 'brugt' ? (a, b) => lastNr(b).localeCompare(lastNr(a), 'da', { numeric: true }) || a.word.localeCompare(b.word, 'da') : (a, b) => a.word.localeCompare(b.word, 'da'));
    $('vCount').textContent = `${rows.length} ord` + (rows.length > vocabState.limit ? ` – viser de første ${vocabState.limit}` : '');
    $('vBody').innerHTML = rows.slice(0, vocabState.limit).map(r => {
      const isBanned = banned.has(r.word), u = used.get(r.word) || [];
      const show = (t) => /^ikon:/.test(t) ? `<i class="fa-solid fa-${esc(t.slice(5))}" title="${esc(t)}"></i>` : /^logo:/.test(t) ? `<img src="${LOGO_CDN}${esc(t.slice(5))}.svg" alt="${esc(t)}" style="height:1.1em;vertical-align:-.15em">` : esc(t);
      const usedC = new Set(u.map(x => x.clue));
      const extra = [...usedC].filter(t => t && !/^lyd:/.test(t) && !r.clues.some(c => c.text === t)).map(t => ({ text: t }));
      const clues = [...r.clues, ...extra].map(c => { const bad = badClues.has(r.word + '|' + c.text); return `<span class="vclue${bad ? ' bad' : ''}${c.hard ? ' hard' : ''}${usedC.has(c.text) ? ' used' : ''}" title="${usedC.has(c.text) ? 'Stod i krydset' : c.hard ? 'Svær ledetråd' : ''}">${c.hard ? '⭐ ' : ''}<span class="vt" data-vedit="${esc(r.word)}" data-old="${esc(c.text)}" data-kind="${c.extra ? 'extra' : c.learned ? 'learned' : c.bank ? 'bank' : 'own'}" title="Klik for at rette">${show(c.text)}</span>${c.bank ? `<button data-vclue="${esc(r.word + '|' + c.text)}" title="${bad ? 'Gendan ledetråden' : 'Slet kun denne ledetråd'}">${bad ? '↺' : '✕'}</button>` : c.extra ? `<button data-vxdel="${esc(r.word + '|' + c.text)}" title="Slet din ledetråd">✕</button>` : ''}</span>`; }).join('') + `<button class="vadd" data-vadd="${esc(r.word)}" title="Tilføj ledetråd (start med ! for en svær)">＋</button>`;
      return `<tr class="${isBanned ? 'banned' : ''}"><td class="vw"><span data-vword="${esc(r.word)}" title="Klik for at rette ordet">${esc(r.word)}</span><small>${r.word.length}</small></td><td>${clues}</td>
        <td class="vc">${[...r.cats].map(c => esc((CATS[c] || c).replace(/ \(.*\)$/, ''))).join(', ')}${r.src.has('egen') ? ' · <b>eget</b>' : ''}${r.src.has('tilføjet') ? ' · <b>nyt</b>' : ''}${r.src.has('husket') && !r.src.has('bank') ? ' · husket' : ''}</td>
        <td class="vu">${u.map(x => `<span title="${esc(x.clue)}">${esc(x.nr)}</span>`).join('')}</td>
        <td class="va"><button data-vban="${r.word}" title="${isBanned ? 'Gendan ordet' : 'Slet ordet – bruges aldrig mere'}">${isBanned ? '↺' : '🚫'}</button></td></tr>`;
    }).join('') || '<tr><td colspan="5" class="vc" style="padding:20px">Ingen ord matcher.</td></tr>';
    $('vMore').hidden = rows.length <= vocabState.limit;
  }
  $('vocabOpen').onclick = openVocab;
  $('vocabClose').onclick = () => { $('vocab').hidden = true; document.body.style.overflow = ''; renderBankExtras(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('vocab').hidden && !e.target.closest('input')) $('vocabClose').click(); });
  ['vSearch', 'vCat', 'vSrc', 'vLen', 'vStatus'].forEach(id => $(id).addEventListener('input', () => { vocabState.limit = 800; renderVocab(); }));
  $('vNew').onclick = () => { $('vNewRow').hidden = !$('vNewRow').hidden; if (!$('vNewRow').hidden) { $('vnCat').innerHTML = Object.entries(CATS).filter(([k]) => k !== 'lyde').map(([k, l]) => `<option value="${k}">${l}</option>`).join(''); $('vnCat').value = 'pop'; $('vnWord').focus(); } };
  $('vnSave').onclick = () => {
    const w = $('vnWord').value.trim(), c = $('vnClue').value.trim();
    if (G.normalize(w).length < 2 || !c) { $('vnErr').textContent = 'Skriv både ord og ledetråd.'; return; }
    addExtra(w, c, $('vnCat').value); blacklist = blacklist.filter(x => x !== G.normalize(w)); store.set('blacklist', blacklist);
    $('vnErr').textContent = `✓ ${G.normalize(w)} er tilføjet`; $('vnWord').value = ''; $('vnClue').value = ''; $('vnWord').focus();
    $('vSrc').value = ''; $('vSearch').value = G.normalize(w); renderVocab();
  };
  ['vnWord', 'vnClue'].forEach(id => $(id).addEventListener('keydown', e => { if (e.key === 'Enter') $('vnSave').click(); }));
  $('vMore').onclick = () => { vocabState.limit += 800; renderVocab(); };
  // Lille tekstfelt på stedet: Enter gemmer, Esc fortryder
  function inlineEdit(el, value, onSave, wide) {
    const inp = document.createElement('input'); inp.value = value; inp.className = 'vinput'; if (wide) inp.style.width = wide;
    el.replaceWith(inp); inp.focus(); inp.select();
    let done = false;
    const finish = (save) => { if (done) return; done = true; const v = inp.value.trim(); if (save && v && v !== value) onSave(v); renderVocab(); };
    inp.onkeydown = (ev) => { if (ev.key === 'Enter') finish(true); if (ev.key === 'Escape') { ev.stopPropagation(); finish(false); } };
    inp.onblur = () => finish(true);
  }
  const addExtra = (word, clue, cat) => {
    const k = G.normalize(word); if (!extra[k]) extra[k] = { cat: cat || 'pop', clues: [] };
    if (/[\s-]/.test(word.trim())) extra[k].ans = word.trim().toUpperCase(); // flere ord: husk mellemrummet
    if (!extra[k].clues.includes(clue)) extra[k].clues.push(clue);
    badClues.delete(k + '|' + clue.replace(/^!/, '')); store.set('badClues', [...badClues]); saveExtra();
  };
  const catOf = (word) => { const r = vocabRows().find(x => x.word === word); return r ? [...r.cats][0] : 'pop'; };
  $('vBody').addEventListener('click', (e) => {
    const ed = e.target.closest('[data-vedit]');
    if (ed) { // ret en ledetråd
      const word = ed.dataset.vedit, old = ed.dataset.old, kind = ed.dataset.kind;
      return inlineEdit(ed, old, (v) => {
        if (kind === 'own') { const o = own.find(w => G.normalize(w.answer) === word && w.clue === old); if (o) { o.clue = v; store.set('own', own); renderOwn(); } }
        else if (kind === 'learned') { learned[word] = v; store.set('learned', learned); }
        else if (kind === 'extra') { const x = extra[word]; x.clues = x.clues.map(c => c.replace(/^!/, '') === old ? (c.startsWith('!') && !v.startsWith('!') ? '!' + v : v) : c); saveExtra(); }
        else { badClues.add(word + '|' + old); store.set('badClues', [...badClues]); addExtra(word, v, catOf(word)); } // bankens tekst skjules, din version tilføjes
      }, '22em');
    }
    const wd = e.target.closest('[data-vword]');
    if (wd) { // ret selve ordet (stavning)
      const old = wd.dataset.vword;
      return inlineEdit(wd, old, (v) => {
        const k = G.normalize(v); if (k.length < 2 || k === old) return;
        const r = vocabRows().find(x => x.word === old);
        const o = own.find(w => G.normalize(w.answer) === old);
        if (o) { o.answer = v.toUpperCase(); store.set('own', own); renderOwn(); return; }
        for (const c of r.clues) if (!badClues.has(old + '|' + c.text)) addExtra(k, (c.hard ? '!' : '') + c.text, [...r.cats][0]);
        if (!r.src.has('bank') && extra[old]) { delete extra[old]; saveExtra(); }          // dit eget ord: flyt det
        else if (!blacklist.includes(old)) { blacklist.push(old); store.set('blacklist', blacklist); } // bankens ord: det gamle bruges ikke mere
      }, '9em');
    }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.vadd) { // ny ledetråd
      const span = document.createElement('span'); b.replaceWith(span);
      return inlineEdit(span, '', (v) => addExtra(b.dataset.vadd, v, catOf(b.dataset.vadd)), '18em');
    }
    if (b.dataset.vxdel) {
      const [w, t] = b.dataset.vxdel.split('|'); extra[w].clues = extra[w].clues.filter(c => c.replace(/^!/, '') !== t);
      if (!extra[w].clues.length) delete extra[w]; saveExtra(); return renderVocab();
    }
    if (b.dataset.vban) {
      const w = b.dataset.vban;
      blacklist = blacklist.includes(w) ? blacklist.filter(x => x !== w) : [...blacklist, w];
      store.set('blacklist', blacklist);
    } else if (b.dataset.vclue) {
      const k = b.dataset.vclue; badClues.has(k) ? badClues.delete(k) : badClues.add(k);
      store.set('badClues', [...badClues]);
    }
    renderVocab();
  });

  // ---------- Huskede ledetråde, blacklist og historik ----------
  function renderBankExtras() {
    const q = ($('learnSearch').value || '').toLowerCase();
    const keys = Object.keys(learned).filter(k => !q || k.toLowerCase().includes(q) || learned[k].toLowerCase().includes(q)).sort();
    $('learnList').innerHTML = keys.length ? keys.slice(0, 150).map(k => `<div class="w">
      <div><b>${esc(k)}</b> <span class="c">${esc(learned[k])}</span></div>
      <button title="Ret" data-ledit="${esc(k)}">✎</button><button title="Slet" data-ldel="${esc(k)}">✕</button></div>`).join('')
      : '<div class="w"><span class="c">Ingen huskede ledetråde.</span></div>';
    $('learnList').querySelectorAll('[data-ldel]').forEach(b => b.onclick = () => { delete learned[b.dataset.ldel]; store.set('learned', learned); renderBankExtras(); });
    $('learnList').querySelectorAll('[data-ledit]').forEach(b => b.onclick = () => {
      const k = b.dataset.ledit, v = prompt(`Ny ledetråd til ${k}:`, learned[k]);
      if (v === null) return;
      if (v.trim()) learned[k] = v.trim(); else delete learned[k];
      store.set('learned', learned); renderBankExtras();
    });
    $('blackList').innerHTML = blacklist.length ? blacklist.map(w => `<div class="w"><div><b>${esc(w)}</b></div><span></span><button data-bdel="${esc(w)}">✕</button></div>`).join('')
      : '<div class="w"><span class="c">Tom.</span></div>';
    $('blackList').querySelectorAll('[data-bdel]').forEach(b => b.onclick = () => { blacklist = blacklist.filter(x => x !== b.dataset.bdel); store.set('blacklist', blacklist); renderBankExtras(); });
    $('histInfo').textContent = history.length ? `${history.length} printede kryds husket. Ord fra de sidste 6 og ledetråde fra de sidste 12 undgås.` : 'Ingen printede kryds endnu. Et kryds bliver husket, når du printer det.';
  }
  $('learnSearch').oninput = renderBankExtras;
  $('blackAdd').onclick = () => {
    const w = G.normalize($('blackIn').value);
    if (w.length < 2 || blacklist.includes(w)) return;
    blacklist.push(w); store.set('blacklist', blacklist); $('blackIn').value = ''; renderBankExtras();
  };
  $('histClear').onclick = () => { if (confirm('Nulstil historikken over printede kryds?')) { history = []; store.set('history', history); renderBankExtras(); } };

  // ---------- AI ----------
  const CAT_KEYS = Object.keys(CATS);
  // Godkendte ikoner/logoer (kontrolleret mod Font Awesome 6.5.2 og Simple Icons 16.30.0)
  const ICONS = 'cow ice-cream cloud snowflake sun moon star fire droplet water bolt umbrella tree leaf seedling mountain volcano rainbow cat dog fish horse dragon dove feather frog spider hippo otter worm shrimp egg apple-whole lemon carrot pepper-hot wine-glass mug-hot beer-mug-empty cake-candles bread-slice cheese pizza-slice burger car bus train plane ship sailboat bicycle motorcycle house key lock ring crown hat-wizard hat-cowboy guitar drum microphone headphones book anchor bell lightbulb heart hand scissors gift gem ghost skull rocket robot socks shirt glasses snowman tent pen palette camera phone baby bed chair couch clock hourglass trophy dice chess-king futbol basketball paw bone tooth eye ear-listen utensils mask cookie music film bath bridge envelope flag'.split(' ');
  const LOGOS = 'netflix spotify apple nike adidas puma starbucks mcdonalds instagram tiktok snapchat pinterest whatsapp youtube airbnb tesla audi ferrari shell redbull twitch discord reddit tinder duolingo google firefox googlechrome wikipedia paypal mastercard playstation strava ryanair lufthansa toyota honda hyundai skoda renault goodreads letterboxd audible threads facebook shazam soundcloud tidal deezer dropbox claude deliveroo tripadvisor reebok notion figma volkswagen newbalance'.split(' ');
  const iconOk = (c) => !/^(ikon|logo):/.test(c) || (c.startsWith('ikon:') ? ICONS : LOGOS).includes(c.slice(5));
  const STYLE = `Stil: som det danske kryds-blad POP KRYDS – moderne, kvikt, popkulturelt, rettet mod unge voksne i København. Ledetråde er MEGET korte (helst under 20 tegn, max 25) og skrevet på dansk.

REGLER (følg dem strengt – de bygger på Daniels feedback):
1. Faktuelt korrekt. Er du i tvivl om et faktum, så vælg en anden vinkel.
2. Substitutionstesten: svaret skal kunne stå i stedet for ledetråden i en sætning – samme ordklasse, tal og tid. ("Rose med pigge" → TORN er forkert; "Rosens pig" er rigtigt.)
3. Ordsprog, udtryk og citater gengives ORDRET ("Alt er godt, der ___ godt").
4. Én entydig vej til svaret. Ingen vage ledetråde ("Festens dresskode" → TEMA er forkert).
5. Svaret er dansk, medmindre ledetråden er et engelsk citat/titel eller har "(eng.)". Oversæt aldrig et citats manglende ord ("Get ___ or Die Tryin'" → RICH, ikke RIG). Engelsk slang højst sparsomt.
6. Ingen foræringer: svaret må ikke stå i ledetråden eller kunne aflæses direkte ("Tal i 'Tre små kinesere'" → TRE er forbudt). Ingen tomme synonymer for småord ("Dem derovre" → DE).
7. Det oplagte svar skal være det rigtige ("Dragens våben" giver ILD, ikke KLO).
8. Ingen obskure navne uden for modtagerens univers.
8b. "___"-ledetråde må KUN bygge på udtryk, ordsprog, titler og citater, der findes i forvejen og som en almindelig dansker kender. Opfind aldrig et "udtryk" for at få et ord til at passe ("___ er skarpere end nogensinde!" → DOLK er forbudt).
8d. Popkultur først: modtageren vil have mere popkultur. Giv gerne almindelige ord en popkultur-vinkel (film, serier, musik, kendisser, memes) – fx AND → "Anders ___", SKIB → "Titanic f.eks.". Sigt efter at mindst halvdelen af ledetrådene har en popkultur-vinkel.
8f. Citater (replikker fra film, serier, sange og bøger) står ALTID i anførselstegn, fx "May the ___ be with you". Evt. kilde efter i parentes: "Why so ___?" (Joker).
8e. Korte ord (2–3 bogstaver) skal have de mest kreative ledetråde – det er dem, der ellers bliver kedelige ("Dem derovre" → DE er forbudt; "___ tre musketerer" er godt).
8c. Balance: højst ca. hver tredje ledetråd må være på engelsk (citater/titler). Resten på dansk.
9. Foretrukne typer: kendte ordsprog/udtryk med et manglende nøgleord, citater fra modtagerens yndlingsfilm, kendisnavne der skal udfyldes ("___ Sheeran"), sjov etymologi ("Malajisk raseri" → AMOK), fremmedord med signal ("Æg på fransk" → OEUF).
10. Ikoner skrives som "ikon:<navn>" – KUN disse navne: ${ICONS.join(' ')}. Ingen emojis.
11. Logo-ledetråde skrives som "logo:<navn>" – KUN disse: ${LOGOS.join(' ')}. Svaret er firmanavnet.`;

  const LEVEL_TXT = {
    svaer: 'SVÆRHEDSGRAD: SVÆR. Modtageren synes krydsene er for nemme. Skriv udfordrende ledetråde: brug misledning og dobbeltbetydninger (markér ordspil med "?"), undgå det mest oplagte synonym, vælg vinkler der giver et "aha". Stadig fair: én entydig vej til svaret.',
    mellem: 'SVÆRHEDSGRAD: MELLEM. Bland lette indgange med en del kloge ledetråde.',
    let: 'SVÆRHEDSGRAD: LET. Klare, direkte ledetråde.',
  };
  async function claude(prompt, schema) {
    const key = $('apikey').value.trim();
    if (!key) { alert('Indsæt en Anthropic API-nøgle under fanen AI først.'); throw new Error('no key'); }
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-opus-5-5',
        max_tokens: 16000,
        fallbacks: 'default',
        output_config: { effort: 'low', format: { type: 'json_schema', schema } },
        system: `Du hjælper Daniel med at lave personlige krydsord til ${WHO === 'thea' ? 'sin kæreste Thea' : R.name + ' (gode venner af Daniel og Thea)'}.\n\nOm ${R.name}:\n${$('profile').value}\n\n${STYLE}\n\n${LEVEL_TXT[$('level').value] || ''}`,
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || res.statusText);
    if (data.stop_reason === 'refusal') throw new Error('Modellen afviste forespørgslen.');
    if (data.stop_reason === 'max_tokens') throw new Error('Svaret blev for langt – prøv færre ord.');
    const text = data.content.filter(b => b.type === 'text').map(b => b.text).join('');
    return JSON.parse(text);
  }
  const busyBtn = async (btn, label, fn) => {
    const old = btn.textContent; btn.disabled = true; btn.textContent = label;
    try { await fn(); } catch (e) { if (e.message !== 'no key') alert('AI-fejl: ' + e.message); }
    finally { btn.disabled = false; btn.textContent = old; }
  };

  $('aiGo').onclick = () => busyBtn($('aiGo'), 'Tænker …', async () => {
    const theme = $('aiTheme').value.trim();
    if (!theme) { alert('Skriv et tema eller en idé.'); return; }
    const n = Math.max(5, Math.min(50, +$('aiN').value || 20));
    const existing = [...own.map(w => w.answer), ...base.map(w => w.answer)].map(G.normalize);
    const schema = { type: 'object', additionalProperties: false, required: ['words'], properties: { words: { type: 'array', items: {
      type: 'object', additionalProperties: false, required: ['answer', 'clue', 'category'],
      properties: { answer: { type: 'string' }, clue: { type: 'string' }, category: { type: 'string', enum: CAT_KEYS } } } } } };
    const out = await claude(`Foreslå ${n} krydsord-svar med ledetråde til temaet: "${theme}".
Krav til svarene: 2–12 bogstaver (mellemrum fjernes i gitteret), helst en god blanding af korte (3–6) og længere ord, da korte ord lettere kommer med. Brug gerne navne, slang, steder og fænomener. Undgå disse ord, som allerede findes: ${existing.slice(0, 400).join(', ')}.
${$('aiCat').value !== 'auto' ? `Brug kategorien "${$('aiCat').value}" til alle.` : 'Vælg den bedst passende kategori.'}`, schema);
    const list = out.words.filter(w => G.normalize(w.answer).length >= 2);
    $('aiOut').innerHTML = `<div class="wordlist sugg" style="margin-top:10px">${list.map((w, i) => `<div class="w">
      <input type="checkbox" checked data-i="${i}">
      <div><input type="text" class="ans" value="${esc(w.answer)}" data-a="${i}"><input type="text" value="${esc(w.clue)}" data-c="${i}"><span class="c">${CATS[w.category] || w.category}</span></div></div>`).join('')}</div>
      <button class="big dark" id="aiAdd" style="margin-top:8px">Tilføj valgte til mine ord</button>`;
    $('aiAdd').onclick = () => {
      let n = 0;
      list.forEach((w, i) => {
        if (!$('aiOut').querySelector(`[data-i="${i}"]`).checked) return;
        const a = $('aiOut').querySelector(`[data-a="${i}"]`).value.trim();
        const c = $('aiOut').querySelector(`[data-c="${i}"]`).value.trim();
        if (a && c && addOwn(a, c, w.category, false)) n++;
      });
      renderOwn(); renderCats();
      $('aiOut').innerHTML = `<p class="note">✓ ${n} ord tilføjet til Mine ord.</p>`;
    };
  });

  $('aiClue').onclick = () => busyBtn($('aiClue'), 'Tænker …', async () => {
    const a = $('nAns').value.trim();
    if (!a) { alert('Skriv svaret først (og evt. en note i ledetråds-feltet).'); return; }
    const schema = { type: 'object', additionalProperties: false, required: ['options'], properties: { options: { type: 'array', items: { type: 'string' } } } };
    const out = await claude(`Skriv 4 forskellige korte ledetråde til svaret "${a}".${$('nClue').value ? ` Daniels note om ordet: "${$('nClue').value}".` : ''}`, schema);
    const pick = prompt('Vælg en ledetråd (ret gerne):\n\n' + out.options.map((o, i) => `${i + 1}. ${o}`).join('\n') + '\n\nSkriv nummer eller din egen tekst:', '1');
    if (!pick) return;
    $('nClue').value = /^\d$/.test(pick.trim()) ? out.options[+pick - 1] || '' : pick.trim();
  });

  // Lader Claude gennemgå alle ledetråde for fejl, sludder og for-lette/for-svære ledetråde
  async function checkClues() {
    // Egne ord (interne jokes m.m.) og billedordet tjekkes ikke – de giver kun mening for jer to
    const ownWords = new Set(own.map(o => G.normalize(o.answer)));
    const ws = current.words.filter(w => !w.own && !w.imageWord && !ownWords.has(w.word));
    await busyBtn($('checkClues'), 'Tjekker …', async () => {
      const schema = { type: 'object', additionalProperties: false, required: ['issues'], properties: { issues: { type: 'array', items: {
        type: 'object', additionalProperties: false, required: ['word', 'kind', 'problem', 'suggestion', 'full'],
        properties: { word: { type: 'string' }, kind: { type: 'string', enum: ['ord', 'ledetråd'] }, problem: { type: 'string' }, suggestion: { type: 'string' }, full: { type: 'string' } } } } } };
      const out = await claude(`Her er alle svar og ledetråde i et krydsord til ${R.name}. Gennemgå BÅDE ordene og ledetrådene.

ORD (kind "ord", suggestion = ""): find svar, der ikke er rigtige danske ord eller navne, er stavet/bøjet forkert, er ukendte for en ung dansker, er upassende/grove/kedelige på en måde der skader krydset, eller blander sprog uden grund. Kun ord der bør skiftes helt ud.

LEDETRÅDE (kind "ledetråd"): tjek hver ledetråd mod REGLERNE i systemprompten (korrekthed, substitutionstest, ordret citat, entydighed, dansk svar, ingen foræring, oplagt svar). Find også tørre ordbogs-ledetråde og to ledetråde der ligner hinanden for meget. For hver fejl: forklar kort hvilken regel og foreslå en bedre ledetråd (max 20 tegn) – gerne et kendt udtryk eller citat med "___". Tjek især at "___"-udtryk giver det rigtige udtryk ORDRET med svaret i præcis den bøjning. Spring dem over, der er fine.
${FULL_RULE.replace('ledetråden', 'forslaget')}
${ws.map(w => `${w.word}: ${w.clue || '(ingen ledetråd)'}`).join('\n')}`, schema);
      // forslag, der selv ikke passer ordret, sorteres fra
      const list = out.issues.filter(x => ws.some(w => w.word === G.normalize(x.word)) &&
        (x.kind === 'ord' || (x.suggestion && blankOk(x.suggestion, G.normalize(x.word), x.full) && iconOk(x.suggestion))))
        .sort((a, b) => (a.kind === 'ord' ? 0 : 1) - (b.kind === 'ord' ? 0 : 1));
      // forslaget står i et tekstfelt, så det kan rettes før det bruges (Enter = Brug)
      $('checkOut').innerHTML = list.length ? `<div class="wordlist" style="margin-top:6px">${list.map((x, i) => `<div class="w" style="grid-template-columns:1fr auto">
        <div><b>${esc(x.word)}</b> ${x.kind === 'ord' ? '<span class="c">(ordet)</span>' : `<span class="c">nu: ${esc(ws.find(w => w.word === G.normalize(x.word)).clue)}</span>`}<br><span class="c">${esc(x.problem)}</span>
        ${x.kind === 'ord' ? '' : `<input type="text" class="fixIn" data-fixin="${i}" value="${esc(x.suggestion)}" style="margin-top:4px;width:100%">`}</div>
        ${x.kind === 'ord' ? `<button class="small-btn" data-ban="${i}" title="Ordet bruges aldrig igen">🚫 Fjern ord</button>` : `<button class="small-btn" data-fix="${i}">Brug</button>`}</div>`).join('')}</div>
        ${list.some(x => x.kind === 'ord') ? '<p class="note">Fjernede ord kommer på listen "Brug aldrig disse ord". Tryk ↻ Nyt kryds for at få et kryds uden dem.</p>' : ''}`
        : '<p class="note">✓ Ingen problemer fundet.</p>';
      $('checkOut').querySelectorAll('[data-ban]').forEach(b => b.onclick = () => {
        const w = G.normalize(list[+b.dataset.ban].word);
        if (!blacklist.includes(w)) { blacklist.push(w); store.set('blacklist', blacklist); renderBankExtras(); }
        b.textContent = '✓ Fjernet'; b.disabled = true;
      });
      $('checkOut').querySelectorAll('[data-fix]').forEach(b => b.onclick = () => {
        const x = list[+b.dataset.fix], inp = $('checkOut').querySelector(`[data-fixin="${b.dataset.fix}"]`);
        const clue = inp.value.trim(); if (!clue) { inp.focus(); return; }
        for (const w of current.words) if (w.word === G.normalize(x.word)) {
          w.clue = clue;
          if (!w.own) { learned[w.word] = clue; store.set('learned', learned); }
        }
        saveLast(); renderSheets();
        b.textContent = '✓'; inp.oninput = () => { b.textContent = 'Brug'; };
      });
      $('checkOut').querySelectorAll('[data-fixin]').forEach(inp => inp.onkeydown = (e) => { if (e.key === 'Enter') $('checkOut').querySelector(`[data-fix="${inp.dataset.fixin}"]`).click(); });
    });
  }

  // "___"-ledetråde skal passe ORDRET: svaret sat ind i ledetråden skal give det fulde udtryk.
  // (Fanger fx "Bedre ___ end aldrig" → SEN, hvor udtrykket er "Bedre sent end aldrig".)
  const blankOk = (clue, word, full) => {
    if (!/_{2,}/.test(clue)) return true;
    return !!full && G.normalize(clue.replace(/_{2,}/g, word)) === G.normalize(full);
  };
  const CLUE_SCHEMA = { type: 'object', additionalProperties: false, required: ['clues'], properties: { clues: { type: 'array', items: {
    type: 'object', additionalProperties: false, required: ['word', 'clue', 'full'],
    properties: { word: { type: 'string' }, clue: { type: 'string' }, full: { type: 'string' } } } } } };
  const FULL_RULE = `- Feltet "full": hvis ledetråden har "___", så skriv HELE udtrykket præcis som ledetråden med "___" erstattet af svaret (samme ord, tegnsætning og parentes). Appen kontrollerer det – passer svaret ikke ordret i den rigtige bøjning, bliver ledetråden kasseret. Er der ingen "___", så skriv "".`;

  // Skriver alle ledetråde om, så de bliver sværere (egne ord, billedordet og logoer røres ikke)
  async function makeHarder() {
    const ownWords = new Set(own.map(o => G.normalize(o.answer)));
    const ws = current.words.filter(w => w.clue && !w.own && !w.imageWord && !ownWords.has(w.word) && !w.clue.startsWith('logo:'));
    let changed = 0;
    await busyBtn($('harder'), 'Skriver sværere ledetråde …', async () => {
      const out = await claude(`Gør ledetrådene i dette krydsord SVÆRERE, men stadig fair og entydige. For hvert svar: skriv en ny ledetråd (max 22 tegn), der kræver mere end et synonym – misledning, dobbeltbetydning (markér med "?"), et mindre oplagt citat/udtryk, en popkultur-vinkel eller etymologi. Erstat piktogrammer ("ikon:…") med tekst. Korte ord (2–3 bogstaver) skal have særligt kreative ledetråde. Behold en ledetråd uændret, hvis den allerede er svær og god (returnér den samme tekst).
Disse ledetråde har været brugt i de seneste kryds og må IKKE bruges igen: ${[...new Set(history.slice(-12).flatMap(h => h.clues))].filter(c => !/^(lyd|ikon|logo):/.test(c)).slice(-250).join(' | ')}
${FULL_RULE}
${ws.map(w => `${w.word}: ${w.clue}`).join('\n')}`, CLUE_SCHEMA);
      const map = new Map(out.clues.map(c => [G.normalize(c.word), c]));
      for (const w of ws) {
        const c = map.get(w.word);
        if (!c || !c.clue || c.clue === w.clue) continue;
        const recentC = new Set(history.slice(-12).flatMap(h => h.clues).map(x => String(x).toLowerCase()));
        if (blankOk(c.clue, w.word, c.full) && iconOk(c.clue) && !recentC.has(c.clue.toLowerCase())) { w.clue = c.clue; changed++; }
      }
      saveLast(); renderSheets(); renderResult();
    });
    if ($('checkOut')) $('checkOut').insertAdjacentHTML('beforebegin', `<p class="note">🧠 ${changed} ledetråde er gjort sværere. Klik på en ledetråd for at rette den, hvis du ikke kan lide den.</p>`);
  }

  async function fillMissingClues() {
    const missing = current.words.filter(w => !w.clue);
    if (!missing.length) return;
    let bad = [];
    await busyBtn($('fillClues'), 'Skriver ledetråde …', async () => {
      const avoid = [...current.words.filter(w => w.clue).map(w => w.clue), ...history.slice(-12).flatMap(h => h.clues)];
      const ask = (words, extra) => claude(`Skriv én kort ledetråd til hvert af disse danske krydsord-svar (de står uden mellemrum/accenter i gitteret).
- Undgå tør ordbogsstil som "Muh-dyr" eller "Kigge". Gå efter det kvikke: "___"-udfyldning af kendte udtryk, titler og citater, popkultur, København, eller et lille twist.
- Hvor det passer naturligt, må ledetråden nikke til modtagerens interesser, men korrekthed går forud.
- Følg REGLERNE i systemprompten. Foretræk kendte danske ordsprog, faste udtryk eller citater med "___" – men KUN hvis svaret står i præcis den form i udtrykket.
- Ikoner/logoer kun fra de godkendte lister ("ikon:…"/"logo:…"), og højst hver femte.
${FULL_RULE}
- Max 20 tegn. Ingen to ens ledetråde, og ingen der ligner disse (fra dette og tidligere kryds): ${avoid.join(' · ')}
${extra || ''}
Svar: ${words.map(w => w.word).join(', ')}`, CLUE_SCHEMA);
      const apply = (out, words) => {
        const map = new Map(out.clues.map(c => [G.normalize(c.word), c]));
        const failed = [];
        for (const w of words) {
          const c = map.get(w.word);
          if (!c || !c.clue) continue;
          if (blankOk(c.clue, w.word, c.full) && iconOk(c.clue)) { w.clue = c.clue; learned[w.word] = c.clue; }
          else failed.push({ w, c });
        }
        return failed;
      };
      bad = apply(await ask(missing), missing);
      if (bad.length) { // ét forsøg mere til dem, der ikke passede ordret
        bad = apply(await ask(bad.map(b => b.w), `Disse forsøg passede IKKE ordret og blev kasseret – skriv nye (gerne uden "___"):\n${bad.map(b => `${b.w.word}: "${b.c.clue}" (du skrev: "${b.c.full}")`).join('\n')}`), bad.map(b => b.w));
      }
      store.set('learned', learned);
      saveLast();
      renderSheets(); renderResult();
    });
    if (bad.length) $('checkOut').insertAdjacentHTML('beforebegin', `<p class="note warn">${bad.length} ledetråd(e) passede ikke ordret og er ladt tomme: ${bad.map(b => b.w.word).join(', ')}</p>`);
    // kvalitetstjekket kører af sig selv bagefter
    if ($('checkClues')) await checkClues();
  }

  // ---------- Start ----------
  renderCats(); renderOwn(); renderBankExtras(); renderArchive(); renderSoundLib();
  const last = store.get('last', null);
  if (last && last.cells) {
    current = last;
    // genskab forbindelsen mellem felter og ord efter JSON
    for (const c of current.cells) { c.across = null; c.down = null; }
    for (const w of current.words) current.cells[w.clueIdx][w.dir === 'A' ? 'across' : 'down'] = w;
    renderSheets(); renderResult();
  }
  window.addEventListener('beforeprint', () => { fitAll(); remember(); });
  function remember() {
    if (!current) return;
    archiveCurrent();
    const id = current.cells.map(c => c.ch || '.').join('');
    if (history.some(h => h.id === id)) return;
    history.push({ id, date: new Date().toISOString().slice(0, 10), issue: issueNo(), words: current.words.map(w => w.word), clues: current.words.map(w => w.clue).filter(Boolean) });
    history = history.slice(-20);
    store.set('lastIssue', Math.max(store.get('lastIssue', R.firstIssue), issueNo() || 0));
    store.set('history', history);
    // "Skal med" gælder kun næste kryds: når ordet har været printet, slipper det sin 📌
    const printed = new Set(current.words.map(w => w.word));
    let unpinned = false;
    for (const o of own) if (o.must && printed.has(G.normalize(o.answer))) { o.must = false; unpinned = true; }
    if (unpinned) { store.set('own', own); renderOwn(); }
    renderBankExtras();
  }
  if (location.search.includes('auto')) { // til test af print: ?auto&secret=…&imgAns=…
    const q = new URLSearchParams(location.search);
    for (const k of ['secret', 'imgAns', 'W', 'H']) if (q.has(k)) $(k).value = q.get(k);
    runGenerate();
    if (q.has('export')) buildDigital().then(html => { document.open(); document.write(html); document.close(); });
  }
})();

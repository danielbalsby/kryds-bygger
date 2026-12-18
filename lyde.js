// Indbyggede lyd-ledetråde. Alle lyde laves i browseren af noder/toner – melodierne er fri af ophavsret
// (Gran Vals 1902, Korobeiniki, Westminster-klokkerne, Wagner, Beethoven, Jingle Bells) eller er tekniske lyde.
// Hver lyd har et eller flere svar; der vælges ét pr. kryds. hint = den lille tekst ved højttaleren.
(function (global) {
  const LYDE = {
    nokia:   { inst: 'phone', bpm: 180, notes: 'E5:8 D5:8 F#4:4 G#4:4 C#5:8 B4:8 D4:4 E4:4 B4:8 A4:8 C#4:4 E4:4 A4:2.',
               svar: [['NOKIA', 'Hvilken telefon?'], ['RINGETONE', 'Hvad hører du?']] },
    tetris:  { inst: 'chip', bpm: 150, notes: 'E5:4 B4:8 C5:8 D5:4 C5:8 B4:8 A4:4 A4:8 C5:8 E5:4 D5:8 C5:8 B4:4. C5:8 D5:4 E5:4 C5:4 A4:4 A4:2',
               svar: [['TETRIS', 'Hvilket spil?'], ['GAMEBOY', 'Hvilken konsol?']] },
    bigben:  { inst: 'bell', bpm: 110, notes: 'G#4:4 F#4:4 E4:4 B3:2 E4:4 G#4:4 F#4:4 B3:2 R:4 E3:1',
               svar: [['BIGBEN', 'Hvilket ur?'], ['LONDON', 'Hvilken by?']] },
    bryllup: { inst: 'organ', bpm: 72, notes: 'C4:4 F4:8. F4:16 F4:2 C4:4 G4:8. E4:16 F4:2',
               svar: [['BRYLLUP', 'Hvilken dag?'], ['BRUD', 'Hvem kommer der?']] },
    elise:   { inst: 'piano', bpm: 66, notes: 'E5:16 D#5:16 E5:16 D#5:16 E5:16 B4:16 D5:16 C5:16 A4:8 R:16 C4:16 E4:16 A4:16 B4:8 R:16 E4:16 G#4:16 B4:16 C5:8 R:16 E4:16 E5:16 D#5:16 E5:16 D#5:16 E5:16 B4:16 D5:16 C5:16 A4:4',
               svar: [['BEETHOVEN', 'Hvem komponerede?'], ['ELISE', 'Für hvem?']] },
    bjaelder:{ gruppe: 'jul', inst: 'piano', bpm: 160, notes: 'E5:4 E5:4 E5:2 E5:4 E5:4 E5:2 E5:4 G5:4 C5:4. D5:8 E5:1',
               svar: [['BJÆLDER', 'Hvad klinger?'], ['JUL', 'Hvilken højtid?']] },
    sos:     { special: 'sos', svar: [['SOS', 'Hvad bliver der sendt?'], ['MORSE', 'Hvilken kode?']] },
    modem:   { special: 'modem', svar: [['MODEM', 'Sådan lød nettet i 1999'], ['OPKALD', 'Y2K: hvad sker der?']] },
    optaget: { special: 'optaget', svar: [['OPTAGET', 'Hvad betyder tonen?']] },
  };

  // Popkultur-klip (hentet fra myinstants.com, klippet og normaliseret) – ligger som filer i lyde/
  const KLIP = {
    willsmith: { fil: 'lyde/willsmith.wav', gruppe: 'gossip', svar: [['WILLSMITH']] },
    bear: { fil: 'lyde/bear.wav', gruppe: 'tv', svar: [['TIS']] },
    cynthia: { fil: 'lyde/cynthia.wav', gruppe: 'gossip', svar: [['CYNTHIA']] },
    pivot: { fil: 'lyde/pivot.wav', gruppe: 'tv', svar: [['PIVOT']] },
    paris: { fil: 'lyde/paris.wav', gruppe: 'gossip', svar: [['PARIS']] },
    msn: { fil: 'lyde/msn.wav', gruppe: 'y2k', svar: [['MSN']] },
    mean: { fil: 'lyde/mean.wav', gruppe: 'film', svar: [['MEAN']] },
    hagrid: { fil: 'lyde/hagrid.wav', gruppe: 'film', svar: [['HAGRID']] },
    hermione: { fil: 'lyde/hermione.wav', gruppe: 'film', svar: [['HERMIONE']] },
    sump: { fil: 'lyde/sump.wav', gruppe: 'film', svar: [['SUMP']] },
    joker: { fil: 'lyde/joker.wav', gruppe: 'film', svar: [['JOKER']] },
    gandalf: { fil: 'lyde/gandalf.wav', gruppe: 'film', svar: [['GANDALF']] },
    gollum: { fil: 'lyde/gollum.wav', gruppe: 'film', svar: [['GOLLUM']] },
    titanic: { fil: 'lyde/titanic.wav', gruppe: 'film', svar: [['TITANIC']] },
    addams: { fil: 'lyde/addams.wav', gruppe: 'film', svar: [['ADDAMS']] },
    inception: { fil: 'lyde/inception.wav', gruppe: 'film', svar: [['INCEPTION']] },
    buzz: { fil: 'lyde/buzz.wav', gruppe: 'film', svar: [['BUZZ']] },
    katniss: { fil: 'lyde/katniss.wav', gruppe: 'film', svar: [['KATNISS']] },
    mariah: { fil: 'lyde/mariah.wav', gruppe: 'gossip', svar: [['MARIAH']] },
    tyra: { fil: 'lyde/tyra.wav', gruppe: 'tv', svar: [['TYRA']] },
    joey: { fil: 'lyde/joey.wav', gruppe: 'tv', svar: [['JOEY']] },
    janice: { fil: 'lyde/janice.wav', gruppe: 'tv', svar: [['JANICE']] },
    ross: { fil: 'lyde/ross.wav', gruppe: 'tv', svar: [['ROSS']] },
    nej: { fil: 'lyde/nej.wav', gruppe: 'tv', svar: [['NEJ']] },
    windows: { fil: 'lyde/windows.wav', gruppe: 'y2k', svar: [['WINDOWS']] },
    trump: { fil: 'lyde/trump.wav', gruppe: 'gossip', svar: [['TRUMP']] },
    hobbit: { fil: 'lyde/hobbit.wav', gruppe: 'film', svar: [['HOBBIT']] },
    panter: { fil: 'lyde/panter.wav', gruppe: 'film', svar: [['PANTER']] },
    netflix: { fil: 'lyde/netflix.wav', gruppe: 'tv', svar: [['NETFLIX']] },
    seinfeld: { fil: 'lyde/seinfeld.wav', gruppe: 'tv', svar: [['SEINFELD']] },
    jeopardy: { fil: 'lyde/jeopardy.wav', gruppe: 'tv', svar: [['JEOPARDY']] },
    homer: { fil: 'lyde/homer.wav', gruppe: 'tv', svar: [['HOMER']] },
    austin: { fil: 'lyde/austin.wav', gruppe: 'film', svar: [['AUSTIN']] },
    wii: { fil: 'lyde/wii.wav', gruppe: 'y2k', svar: [['WII']] },
    skype: { fil: 'lyde/skype.wav', gruppe: 'y2k', svar: [['SKYPE']] },
    marimba: { fil: 'lyde/marimba.wav', gruppe: 'y2k', svar: [['MARIMBA']] },
    pornhub: { fil: 'lyde/pornhub.wav', gruppe: 'gossip', svar: [['PORNHUB']] },
    bonappetit: { fil: 'lyde/bonappetit.wav', gruppe: 'tv', svar: [['BAGEDYSTEN'], ['BONAPPETIT']] },
    kanye: { fil: 'lyde/kanye.wav', gruppe: 'gossip', svar: [['KANYE']] },
    cavill: { fil: 'lyde/cavill.wav', gruppe: 'tv', svar: [['CAVILL'], ['GERALT']] },
    rupaul: { fil: 'lyde/rupaul.wav', gruppe: 'tv', svar: [['RUPAUL']] },
    ramsay: { fil: 'lyde/ramsay.wav', gruppe: 'tv', svar: [['RAMSAY']] },
    phoebe: { fil: 'lyde/phoebe.wav', gruppe: 'tv', svar: [['PHOEBE']] },
    jackson: { fil: 'lyde/jackson.wav', gruppe: 'gossip', svar: [['JACKSON']] },
    arnold: { fil: 'lyde/arnold.wav', gruppe: 'film', svar: [['ARNOLD']] },
    elsa: { fil: 'lyde/elsa.wav', gruppe: 'film', svar: [['ELSA']] },
    rickroll: { fil: 'lyde/rickroll.wav', gruppe: 'y2k', svar: [['RICKROLL']] },
    filthy: { fil: 'lyde/filthy.wav', gruppe: 'jul', serie: 'alene', svar: [['KEVIN'], ['ALENE HJEMME']] },
    kevin: { fil: 'lyde/kevin.wav', gruppe: 'jul', serie: 'alene', svar: [['KEVIN']] },
    elf: { fil: 'lyde/elf.wav', gruppe: 'jul', svar: [['BUDDY'], ['ELF']] },
    grinch: { fil: 'lyde/grinch.wav', gruppe: 'jul', svar: [['GRINCH']] },
    hohoho: { fil: 'lyde/hohoho.wav', gruppe: 'jul', svar: [['JULEMAND']] },
    wham: { fil: 'lyde/wham.wav', gruppe: 'jul', svar: [['WHAM']] },
    julekalender: { fil: 'lyde/julekalender.wav', gruppe: 'jul', ikkeAuto: true, svar: [['JULEKALENDER']] },
    britney: { fil: 'lyde/britney.wav', gruppe: 'gossip', svar: [['BRITNEY']] },
    asif: { fil: 'lyde/asif.wav', gruppe: 'film', svar: [['CHER']] },
    michael: { fil: 'lyde/michael.wav', gruppe: 'tv', svar: [['MICHAEL']] },
    shrek: { fil: 'lyde/shrek.wav', gruppe: 'film', svar: [['SHREK']] },
    vader: { fil: 'lyde/vader.wav', gruppe: 'film', svar: [['VADER']] },
    houston: { fil: 'lyde/houston.wav', gruppe: 'film', svar: [['HOUSTON']] },
    forrest: { fil: 'lyde/forrest.wav', gruppe: 'film', svar: [['FORREST']] },
    jaws: { fil: 'lyde/jaws.wav', gruppe: 'film', svar: [['HAJ'], ['JAWS']] },
    johnny: { fil: 'lyde/johnny.wav', gruppe: 'film', svar: [['SHINING'], ['JOHNNY']] },
    mario: { fil: 'lyde/mario.wav', gruppe: 'y2k', svar: [['MARIO']] },
    playstation: { fil: 'lyde/playstation.wav', gruppe: 'y2k', svar: [['PLAYSTATION']] },
    pikachu: { fil: 'lyde/pikachu.wav', gruppe: 'y2k', svar: [['PIKACHU']] },
    aqua: { fil: 'lyde/aqua.wav', gruppe: 'y2k', svar: [['AQUA'], ['BARBIE']] },
    spice: { fil: 'lyde/spice.wav', gruppe: 'y2k', svar: [['SPICE GIRLS'], ['WANNABE']] },
    adele: { fil: 'lyde/adele.wav', gruppe: 'gossip', svar: [['ADELE']] },
    sax: { fil: 'lyde/sax.wav', gruppe: 'gossip', svar: [['SAX'], ['GEORGE']] },
  };
  if (!global.KRYDS_UDEN_KLIP) for (const [id, k] of Object.entries(KLIP)) LYDE[id] = k; // den offentlige kopi har ikke filmklippene (se deploy-pages.sh)

  const SEMI = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
  const freq = (n) => { const m = n.match(/^([A-G])(#|b)?(\d)$/); const s = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] - 4) * 12; return 440 * Math.pow(2, s / 12); };
  const parse = (txt, bpm) => {
    const q = 60 / bpm; let t = 0; const out = [];
    for (const tok of txt.trim().split(/\s+/)) {
      const [n, d] = tok.split(':'); let len = q * 4 / parseInt(d); if (d.endsWith('.')) len *= 1.5;
      if (n !== 'R') out.push({ f: freq(n), t, len }); t += len;
    }
    return { notes: out, total: t };
  };

  function voice(ctx, inst, f, t, len, out) {
    const g = ctx.createGain(); g.connect(out);
    const osc = (type, mult, vol) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f * mult; const v = ctx.createGain(); v.gain.value = vol; o.connect(v).connect(g); o.start(t); o.stop(t + len + 3); };
    const env = (a, peak, sustainTo, rel) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(sustainTo, 0.0001), t + len); g.gain.exponentialRampToValueAtTime(0.0001, t + len + rel); };
    if (inst === 'phone') { osc('square', 1, 0.5); osc('sine', 1, 0.6); env(0.005, 0.35, 0.18, 0.04); }
    else if (inst === 'chip') { osc('square', 1, 0.5); env(0.005, 0.3, 0.22, 0.03); }
    else if (inst === 'piano') { osc('triangle', 1, 0.8); osc('sine', 2, 0.25); osc('sine', 3, 0.08); env(0.004, 0.6, 0.12, 0.35); }
    else if (inst === 'organ') { osc('sine', 1, 0.6); osc('sine', 2, 0.35); osc('sine', 3, 0.2); osc('sine', 4, 0.12); osc('sine', 0.5, 0.25); env(0.04, 0.35, 0.3, 0.12); }
    else if (inst === 'bell') { // klokke: uharmoniske partialer, der klinger ud
      [[0.5, 0.5, 4], [1, 0.8, 3], [1.19, 0.35, 2], [1.5, 0.3, 2], [2, 0.35, 1.5], [2.51, 0.18, 1], [3.01, 0.12, 0.8]].forEach(([m, v, dec]) => {
        const o = ctx.createOscillator(); o.frequency.value = f * m; const vg = ctx.createGain();
        vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(v * 0.3, t + 0.01); vg.gain.exponentialRampToValueAtTime(0.0001, t + dec * (f < 200 ? 1.6 : 1));
        o.connect(vg).connect(out); o.start(t); o.stop(t + dec * 1.7);
      });
    }
  }
  const tone = (ctx, out, freqs, t, len, vol = 0.25, type = 'sine') => {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.005); g.gain.setValueAtTime(vol, t + len - 0.01); g.gain.linearRampToValueAtTime(0, t + len); g.connect(out);
    for (const f of freqs) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + len); }
  };
  const noise = (ctx, out, t, len, vol, f0, f1, q = 1) => {
    const b = ctx.createBuffer(1, Math.ceil(len * ctx.sampleRate), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = b; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f0, t); bp.frequency.linearRampToValueAtTime(f1, t + len);
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + len - 0.02); g.gain.linearRampToValueAtTime(0, t + len);
    s.connect(bp).connect(g).connect(out); s.start(t);
  };

  async function render(id) {
    const L = LYDE[id]; if (!L || L.fil) return null;
    const rate = 22050;
    let total, build;
    if (L.special === 'sos') {
      const u = 0.09, seq = '... --- ...'; total = 0; const parts = [];
      for (const ch of seq) { if (ch === ' ') { total += u * 2; continue; } const len = ch === '.' ? u : u * 3; parts.push([total, len]); total += len + u; }
      total += 0.3;
      build = (ctx, out) => { for (const [t, len] of parts) tone(ctx, out, [700], t, len, 0.4); for (const [t, len] of parts) tone(ctx, out, [700], t + total, len, 0.4); };
      total *= 2;
    } else if (L.special === 'optaget') {
      total = 3; build = (ctx, out) => { for (let i = 0; i < 6; i++) tone(ctx, out, [425], i * 0.5, 0.25, 0.35); };
    } else if (L.special === 'modem') {
      total = 7.2;
      build = (ctx, out) => {
        tone(ctx, out, [350, 440], 0, 0.6, 0.18);
        const DTMF = [[697, 1209], [770, 1336], [852, 1477], [697, 1336], [941, 1336], [770, 1209], [852, 1336]];
        DTMF.forEach((p, i) => tone(ctx, out, p, 0.75 + i * 0.13, 0.09, 0.18));
        tone(ctx, out, [2100], 2.0, 1.0, 0.18);                       // svartone
        for (let i = 0; i < 6; i++) tone(ctx, out, [i % 2 ? 1200 : 2400], 3.05 + i * 0.07, 0.07, 0.15, 'square'); // "bong-bong"
        noise(ctx, out, 3.5, 0.7, 0.9, 900, 2600, 6);                 // hvæs-svirp
        tone(ctx, out, [1650, 1850], 4.25, 0.35, 0.14, 'sawtooth');   // "ding"
        noise(ctx, out, 4.65, 0.4, 0.8, 2400, 700, 4);
        noise(ctx, out, 5.1, 2.0, 1.4, 1700, 1800, 0.6);               // det lange skrat
      };
    } else {
      const p = parse(L.notes, L.bpm); total = p.total + (L.inst === 'bell' ? 3.2 : 0.5);
      build = (ctx, out) => { for (const n of p.notes) voice(ctx, L.inst, n.f, n.t, n.len * (L.inst === 'chip' ? 0.9 : 1), out); };
    }
    total = Math.min(total, 15);
    const ctx = new OfflineAudioContext(1, Math.ceil(total * rate), rate);
    const master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination);
    build(ctx, master);
    const buf = await ctx.startRendering();
    return { data: buf.getChannelData(0), rate };
  }

  global.KrydsLyde = { LYDE, KLIP, render };
})(typeof window !== 'undefined' ? window : globalThis);

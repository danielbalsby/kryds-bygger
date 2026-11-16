// Generator til kryds med ledetrådene i felterne.
// Gitteret fyldes celle for celle (række for række). Hver celle bliver enten et bogstav eller et
// ledetrådsfelt; alle vandrette og lodrette ord skal findes i ordbanken. Temaord/egne ord vægtes højt,
// og "skal med"-ord placeres først som frø.
(function (global) {
  const IMG = 1, BLOCK = 2, LETTER = 3;

  const ACCENTS = { 'É': 'E', 'È': 'E', 'Ê': 'E', 'Ë': 'E', 'Á': 'A', 'À': 'A', 'Â': 'A', 'Ä': 'Æ', 'Ö': 'Ø',
    'Ü': 'Y', 'Ç': 'C', 'Ñ': 'N', 'Í': 'I', 'Ì': 'I', 'Î': 'I', 'Ï': 'I', 'Ó': 'O', 'Ò': 'O', 'Ô': 'O',
    'Ú': 'U', 'Ù': 'U', 'Û': 'U' };

  function normalize(s) {
    let out = '';
    for (const ch of String(s).toUpperCase()) {
      const c = ACCENTS[ch] || ch;
      if (/[A-ZÆØÅ]/.test(c)) out += c;
    }
    return out;
  }

  function parseBank(text) {
    const out = [];
    let cat = 'fyld';
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('##')) { cat = line.slice(2).trim(); continue; }
      const [svar, ...rest] = line.split('|');
      const clues = rest.map(c => c.trim()).filter(Boolean);
      if (!svar || !clues.length) continue;
      out.push({ answer: svar.trim(), clue: (clues.find(c => !c.startsWith('!')) || clues[0]).replace(/^!/, ''), clues, category: cat });
    }
    return out;
  }

  // entries: [{answer, clue, weight}] – samme svar dedupliceres (højeste vægt vinder)
  function buildTrie(entries) {
    const root = { c: Object.create(null), w: 0, end: -1 };
    entries.forEach((e, i) => {
      let n = root;
      n.w += e.weight;
      for (const ch of e.word) {
        n = n.c[ch] || (n.c[ch] = { c: Object.create(null), w: 0, end: -1 });
        n.w += e.weight;
      }
      n.end = i;
    });
    // minRem = færreste ekstra bogstaver før et ord kan slutte herfra
    (function mark(n) {
      let m = n.end >= 0 ? 0 : Infinity;
      for (const k in n.c) m = Math.min(m, mark(n.c[k]) + 1);
      n.minRem = m;
      return m;
    })(root);
    return root;
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareEntries(words, W, H) {
    const byWord = new Map();
    for (let w of words) {
      const word = normalize(w.answer);
      if (word.length < 2 || word.length > Math.max(W, H) - 1) continue;
      // korte ord bruges kun når det er nødvendigt
      if (word.length === 2 && !w.must) w = { ...w, weight: w.weight * 0.05 };
      else if (word.length === 3 && !w.must) w = { ...w, weight: w.weight * 0.6 };
      const prev = byWord.get(word);
      if (!prev || w.imageWord || (!prev.imageWord && (prev.weight < w.weight || (w.must && !prev.must)))) byWord.set(word, { ...w, word });
    }
    return [...byWord.values()];
  }

  function makeTemplate(W, H, image) {
    const fixed = new Uint8Array(W * H); // 0 = fri, IMG, BLOCK
    if (image && image.w > 0 && image.h > 0) {
      const x0 = image.side === 'right' ? W - image.w : 0;
      for (let r = 0; r < image.h; r++) for (let c = x0; c < x0 + image.w; c++) fixed[r * W + c] = IMG;
    }
    for (let c = 0; c < W; c++) if (!fixed[c]) fixed[c] = BLOCK;
    for (let r = 0; r < H; r++) if (!fixed[r * W]) fixed[r * W] = BLOCK;
    // Felter til højre for / under billedet skal kunne bære ledetråde
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
      if (fixed[r * W + c] !== IMG) continue;
      if (c + 1 < W && !fixed[r * W + c + 1]) fixed[r * W + c + 1] = BLOCK;
      if (r + 1 < H && !fixed[(r + 1) * W + c]) fixed[(r + 1) * W + c] = BLOCK;
    }
    return fixed;
  }

  // Forsøger at placere et frø-ord. Returnerer true ved succes (og skriver i fixed/fixedCh).
  function placeSeed(word, W, H, fixed, fixedCh, nearImage) {
    const L = word.length;
    const options = [];
    for (const dir of ['A', 'D']) {
      const dr = dir === 'D' ? 1 : 0, dc = dir === 'A' ? 1 : 0;
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
        const br = r - dr, bc = c - dc; // ledetrådsfeltet
        const er = r + dr * L, ec = c + dc * L; // efter ordet
        if (br < 0 || bc < 0) continue;
        if (er > H || ec > W) continue;
        const bi = br * W + bc;
        if (fixed[bi] === IMG || fixed[bi] === LETTER) continue;
        if (nearImage) { // ledetrådsfeltet skal røre billedet
          const touches = [bi - W, bi + W, bc > 0 ? bi - 1 : -1, bc < W - 1 ? bi + 1 : -1]
            .some(n => n >= 0 && n < W * H && fixed[n] === IMG);
          if (!touches) continue;
        }
        let ok = true;
        for (let k = 0; k < L && ok; k++) {
          const i = (r + dr * k) * W + (c + dc * k);
          if (fixed[i]) ok = false;
          // undgå at ligge direkte op ad andre frø
          const nr = r + dr * k + dc, nc = c + dc * k + dr;
          const pr = r + dr * k - dc, pc = c + dc * k - dr;
          if (nr < H && nc < W && fixed[nr * W + nc] === LETTER) ok = false;
          if (pr >= 0 && pc >= 0 && fixed[pr * W + pc] === LETTER) ok = false;
        }
        if (!ok) continue;
        if (er < H && ec < W) {
          const ai = er * W + ec;
          if (fixed[ai] === LETTER) continue;
        }
        // Godt sted = bogstaverne ligger lige op ad rammen/billedet, så krydsordene starter der
        let edge = 0;
        for (let k = 0; k < L; k++) {
          const pr = r + dr * k - dc, pc = c + dc * k - dr;
          if (pr >= 0 && pc >= 0 && fixed[pr * W + pc] === BLOCK) edge++;
        }
        options.push({ r, c, dr, dc, bi, ai: er < H && ec < W ? er * W + ec : -1, edge: edge / L });
      }
    }
    if (!options.length) return false;
    const top = Math.max(...options.map(o => o.edge));
    const pool = Math.random() < 0.85 ? options.filter(o => o.edge >= top - 0.01) : options;
    const o = pool[(Math.random() * pool.length) | 0];
    fixed[o.bi] = BLOCK;
    if (o.ai >= 0 && !fixed[o.ai]) fixed[o.ai] = BLOCK;
    for (let k = 0; k < L; k++) {
      const i = (o.r + o.dr * k) * W + (o.c + o.dc * k);
      fixed[i] = LETTER;
      fixedCh[i] = word[k];
    }
    return true;
  }

  // Hvor mange af de nødvendige bogstaver (til den hemmelige besked) mangler i gitteret?
  function missingLetters(cells, need) {
    const have = {};
    for (const c of cells) if (c.type === 'letter') have[c.ch] = (have[c.ch] || 0) + 1;
    let miss = 0;
    for (const ch in need) miss += Math.max(0, need[ch] - (have[ch] || 0));
    return miss;
  }

  function attempt(ctx) {
    const { W, H, entries, trie, template, mustWords, seedPool, nodeLimit, blockRate } = ctx;
    const N = W * H;
    const fixed = Uint8Array.from(template);
    const fixedCh = new Array(N).fill(null);

    for (const m of mustWords) if (!placeSeed(m.word, W, H, fixed, fixedCh, m.near)) return null;
    // Kvote for interne jokes: hvert forsøg starter med ½–1 × kvoten af dem (friske jokes oftest). Frivilligt – passer de ikke, taber forsøget bare på point.
    const seedQuotas = Math.random() < (ctx.haveStrict ? 0.75 : 0.25); // først et tæt gitter (få startord), derefter jagt på kvoterne // ca. hvert 3. forsøg uden kvote-startord, så der altid findes et tæt gitter at sammenligne med
    for (const g of ctx.quotas) { // kvoter (interne jokes, lydklip …): frivillige startord – passer de ikke, taber forsøget på point
      if (!seedQuotas || !g.pool.length) continue;
      const t = g.target, k = Math.random() < 0.5 ? t : 1 + ((Math.random() * t) | 0);
      const order = g.pool.map(j => [Math.random() * j.weight, j.word]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
      let n = 0;
      for (const w of order) { if (n >= k) break; if (placeSeed(w, W, H, fixed, fixedCh)) n++; }
    }
    let extra = Math.random() < 0.7 ? 1 + ((Math.random() * ctx.extraSeeds) | 0) : 0;
    for (const w of shuffle(seedPool.slice())) {
      if (extra <= 0) break;
      if (mustWords.some(m => m.word === w)) continue;
      if (placeSeed(w, W, H, fixed, fixedCh)) extra--;
    }

    // Plads til højre/nedad før kant eller fast felt (bruges til fremadkig)
    const roomR = new Int32Array(N), roomD = new Int32Array(N);
    const stops = (i) => fixed[i] === BLOCK || fixed[i] === IMG;
    for (let r = 0; r < H; r++) for (let c = W - 1; c >= 0; c--) {
      const i = r * W + c;
      roomR[i] = c === W - 1 || stops(i + 1) ? 0 : roomR[i + 1] + 1;
    }
    for (let c = 0; c < W; c++) for (let r = H - 1; r >= 0; r--) {
      const i = r * W + c;
      roomD[i] = r === H - 1 || stops(i + W) ? 0 : roomD[i + W] + 1;
    }

    const type = new Uint8Array(N);
    const ch = new Array(N).fill(null);
    const dNode = new Array(W).fill(null), dLen = new Int32Array(W), dStart = new Int32Array(W);
    const singleA = new Uint8Array(N);
    const hasAcross = new Uint8Array(N); // ledetrådsfelt har et vandret ord
    const dyn = new Uint8Array(N);       // felt sat af søgningen (ikke ramme/frø) – må ikke stå tomt
    // Kan et felt overhovedet bære et lodret/vandret ord (≥2 bogstaver)?
    const canDown = (i) => i + W < N && !stops(i + W) && roomD[i + W] >= 1;
    const canAcross = (i) => i % W < W - 1 && !stops(i + 1) && roomR[i + 1] >= 1;
    const needAcross = (i) => dyn[i] && !canDown(i);
    const leftNeedsRaw = (i) => i % W > 0 && type[i - 1] === BLOCK && needAcross(i - 1);
    const leftNeeds = (i) => ctx.strict && leftNeedsRaw(i);
    const aboveNeedsRaw = (i) => i >= W && type[i - W] === BLOCK && dyn[i - W] && !hasAcross[i - W];
    const aboveNeeds = (i) => ctx.strict && aboveNeedsRaw(i);
    const used = new Uint8Array(entries.length);
    const usedAt = new Array(entries.length); // hvor et brugt ord står (til konflikter)
    const placed = [];
    let nodes = 0;
    // Loft over 2-bogstavsord (de føles som fyld); stiger lidt i forsøg hvor det er svært
    let shortCount = 0;
    const shortCap = Math.random() < 0.5 ? ctx.shortCap : Infinity;

    // Konflikt-mængder til backjumping: hvilke tidligere felter forårsagede en fejl?
    const ABORT = { abort: true };
    const addAcrossRun = (cf, startIdx, len, pos) => {
      if (len > 0) for (let i = startIdx - 1; i < startIdx + len; i++) cf.s.add(i);
      else cf.s.add(pos - 1);
    };
    const addDownRun = (cf, c, r) => {
      if (dLen[c] > 0) for (let rr = dStart[c] - 1; rr < dStart[c] + dLen[c]; rr++) cf.s.add(rr * W + c);
      else if (r > 0) cf.s.add((r - 1) * W + c);
    };
    const addUsed = (cf, e) => {
      const u = usedAt[e], step = u.dir === 'A' ? 1 : W;
      for (let k = -1; k < u.len; k++) cf.s.add(u.idx + k * step);
    };
    const addAboveBlock = (cf, i) => { // blokken over i og det der afgør om den har et vandret ord
      const b = i - W, rowEnd = (((b / W) | 0) + 1) * W;
      for (let k = b; k < rowEnd; k++) cf.s.add(k);
    };

    function closeAcross(node, len, startIdx, cf) {
      if (len === 0) return { undo: null };
      if (len === 1) {
        if (leftNeeds(startIdx)) { cf.s.add(startIdx - 1); cf.s.add(startIdx); return null; }
        singleA[startIdx] = 1; return { undo: () => { singleA[startIdx] = 0; } };
      }
      const e = node.end;
      if (e < 0) { addAcrossRun(cf, startIdx, len); return null; }
      if (len === 2 && shortCount >= shortCap && !entries[e].must) { addAcrossRun(cf, startIdx, len); return null; }
      if (used[e]) { addAcrossRun(cf, startIdx, len); addUsed(cf, e); return null; }
      used[e] = 1; hasAcross[startIdx - 1] = 1; usedAt[e] = { idx: startIdx, dir: 'A', len };
      if (len === 2) shortCount++;
      placed.push({ e, idx: startIdx, dir: 'A' });
      return { undo: () => { used[e] = 0; hasAcross[startIdx - 1] = 0; if (len === 2) shortCount--; placed.pop(); } };
    }
    function closeDown(c, r, cf) {
      const len = dLen[c];
      if (len === 0) return { undo: null };
      const startIdx = dStart[c] * W + c;
      if (len === 1) {
        if (singleA[startIdx]) { cf.s.add(startIdx - 1); cf.s.add(startIdx); cf.s.add(startIdx + 1); cf.s.add(startIdx - W); return null; }
        if (aboveNeeds(startIdx)) { addAboveBlock(cf, startIdx); cf.s.add(startIdx); return null; }
        return { undo: null };
      }
      const e = dNode[c].end;
      if (e < 0) { addDownRun(cf, c, r); return null; }
      if (len === 2 && shortCount >= shortCap && !entries[e].must) { addDownRun(cf, c, r); return null; }
      if (used[e]) { addDownRun(cf, c, r); addUsed(cf, e); return null; }
      used[e] = 1; usedAt[e] = { idx: startIdx, dir: 'D', len };
      if (len === 2) shortCount++;
      placed.push({ e, idx: startIdx, dir: 'D' });
      return { undo: () => { used[e] = 0; if (len === 2) shortCount--; placed.pop(); } };
    }

    // Returnerer true (løst), ABORT (budget brugt) eller en konfliktmængde {s, all}.
    // aNode/aLen/aStart føres som argumenter for den vandrette løbende sekvens.
    function step(pos, aNode, aLen, aStart) {
      if (++nodes > nodeLimit) return ABORT;
      if (pos === N) return true;
      const r = (pos / W) | 0, c = pos % W;
      if (c === 0) { aNode = null; aLen = 0; }
      const f = fixed[pos];
      const my = { s: new Set(), all: false };
      // Optag barnets konflikt; returnér den videre hvis dette felt ikke er medskyldigt (backjump)
      const absorb = (res) => {
        if (res === true || res === ABORT) return res;
        if (!res.all && !res.s.has(pos)) return res;
        for (const x of res.s) if (x !== pos) my.s.add(x);
        if (res.all) my.all = true;
        return null;
      };

      const tryBlock = (t) => {
        const ca = closeAcross(aNode, aLen, aStart, my);
        if (!ca) return null;
        const cd = closeDown(c, r, my);
        if (!cd) { if (ca.undo) ca.undo(); return null; }
        const sN = dNode[c], sL = dLen[c], sS = dStart[c];
        dNode[c] = null; dLen[c] = 0;
        type[pos] = t;
        const res = step(pos + 1, null, 0, 0);
        if (res === true) return true;
        type[pos] = 0;
        dNode[c] = sN; dLen[c] = sL; dStart[c] = sS;
        if (cd.undo) cd.undo();
        if (ca.undo) ca.undo();
        return absorb(res);
      };
      const blockRules = () => {
        let ok = true;
        if (leftNeeds(pos)) { my.s.add(pos - 1); ok = false; }
        if (aboveNeeds(pos)) { addAboveBlock(my, pos); ok = false; }
        return ok;
      };

      if (f === IMG) return tryBlock(IMG) || my;
      if (f === BLOCK) return (blockRules() && tryBlock(BLOCK)) || my;
      const blockAllowed = f !== LETTER && blockRules() && (!ctx.strict || canDown(pos) || canAcross(pos)) &&
        !(r === H - 1 && c === W - 1) && !(r === H - 1 && fixed[pos + 1] === BLOCK);
      const tryDyn = () => {
        dyn[pos] = 1;
        const res = tryBlock(BLOCK);
        if (res !== true) dyn[pos] = 0;
        return res;
      };

      const aParent = aLen ? aNode : trie;
      const dParent = dLen[c] ? dNode[c] : trie;
      // Bogstaver der udelukkes af den vandrette/lodrette sekvens skyldes de felter
      addAcrossRun(my, aStart, aLen, pos);
      addDownRun(my, c, r);
      let cands;
      if (f === LETTER) {
        const L = fixedCh[pos];
        cands = (aParent.c[L] && dParent.c[L]) ? [L] : [];
        if (cands.length && ((aLen && aParent.c[L].minRem > roomR[pos]) || (dLen[c] && dParent.c[L].minRem > roomD[pos]))) cands = [];
      } else {
        cands = [];
        for (const L in aParent.c) {
          const dn = dParent.c[L];
          if (!dn) continue;
          // fremadkig: kan ordene nå at slutte inden kanten/næste faste felt?
          if (aLen && aParent.c[L].minRem > roomR[pos]) continue;
          if (dLen[c] && dn.minRem > roomD[pos]) continue;
          const w = (aParent.c[L].w / aParent.w) * (dn.w / dParent.w);
          cands.push({ L, k: Math.pow(Math.random(), 1 / (w + 1e-9)) });
        }
        cands.sort((x, y) => y.k - x.k);
        cands = cands.slice(0, 6).map(x => x.L);
      }

      const tryLetter = (L) => {
        const an = aParent.c[L], dn = dParent.c[L];
        const nAStart = aLen ? aStart : pos;
        const sN = dNode[c], sL = dLen[c], sS = dStart[c];
        dNode[c] = dn; dLen[c] = sL + 1; if (!sL) dStart[c] = r;
        type[pos] = LETTER; ch[pos] = L;
        let ok = true, undoA = null, undoD = null, res = null;
        if (c === W - 1) {
          const ca = closeAcross(an, aLen + 1, nAStart, my);
          ok = !!ca; undoA = ca && ca.undo;
        }
        if (ok && r === H - 1) {
          const cd = closeDown(c, r, my);
          ok = !!cd; undoD = cd && cd.undo;
        }
        if (ok) {
          res = step(pos + 1, an, aLen + 1, nAStart);
          if (res === true) return true;
        }
        if (undoD) undoD();
        if (undoA) undoA();
        type[pos] = 0; ch[pos] = null;
        dNode[c] = sN; dLen[c] = sL; dStart[c] = sS;
        return res ? absorb(res) : null;
      };

      // Hvor sandsynligt er et ledetrådsfelt her?
      let pB = 0;
      if (f !== LETTER) {
        const aEnd = aLen >= 2 && aNode.end >= 0;
        const dEnd = dLen[c] >= 2 && dNode[c].end >= 0;
        if (aLen === 0 && dLen[c] === 0) pB = 0.02;
        else if (aLen === 0 || dLen[c] === 0) pB = 0.06;
        else pB = blockRate;
        if (aEnd) pB += aLen === 2 ? 0.06 : 0.25; // luk helst ikke efter kun 2 bogstaver
        if (dEnd) pB += dLen[c] === 2 ? 0.06 : 0.25;
        if (aLen >= 2 && !aEnd) pB = 0; // ville efterlade et ufærdigt ord
        if (dLen[c] >= 2 && !dEnd) pB = 0;
        if (r === H - 1 && c === W - 1) pB = 0.01;
      }
      // Løs tilstand: et felt, der ville stå tomt, prøves først når intet bogstav passer
      const softBad = !ctx.strict && (leftNeedsRaw(pos) || aboveNeedsRaw(pos));
      const blockFirst = blockAllowed && !softBad && Math.random() < pB;
      if (blockFirst) { const o = tryDyn(); if (o) return o; }
      for (const L of cands) { const o = tryLetter(L); if (o) return o; }
      if (blockAllowed && !blockFirst) { const o = tryDyn(); if (o) return o; }
      return my;
    }

    if (step(0, null, 0, 0) !== true) return null;

    // Byg resultat
    const cells = [];
    for (let i = 0; i < N; i++) {
      cells.push({ type: type[i] === LETTER ? 'letter' : type[i] === IMG ? 'img' : 'block', ch: ch[i], across: null, down: null });
    }
    const usedClues = new Set();
    // To ledetråde er "samme vits", hvis de deler et langt ord (8+) eller 2 betydningsbærende ord (fx "Slå op med ekskæresten")
    const keyWords = (c) => new Set(c.toLowerCase().split(/[^a-zæøåé]+/).filter(t => t.length >= 4));
    const usedKeys = [...ctx.avoidClues].map(keyWords);
    const similar = (c) => { const k = keyWords(c); return usedKeys.some(u => { const sh = [...k].filter(t => u.has(t)); return sh.length >= 2 || sh.some(t => t.length >= 8); }); };
    // "!" foran en ledetråd = svær variant. Engelske ledetråde: højst 5 pr. kryds.
    const plain = (c) => c.replace(/^!/, '');
    const ENG = new Set('the you your my me i\'m it\'s are we of and love baby don\'t oh what who this that just like girl boy can\'t never got not with'.split(' ')); // ikke ord, der også er danske (for, i, is, to, be …)
    const isEnglish = (c) => /\(eng\.?\)/i.test(c) || new Set(c.toLowerCase().split(/[^a-z']+/).filter(t => ENG.has(t))).size >= 2;
    let english = 0;
    const ENG_CAP = 5, SHORT = 18;
    const pickClue = (e, shared) => {
      const all = (e.clues && e.clues.length ? e.clues : [e.clue]).filter(Boolean);
      const key = (c) => plain(c).toLowerCase();
      let fresh = all.filter(c => !usedClues.has(key(c)) && !ctx.avoidClues.has(key(c)) && !similar(plain(c)));
      const narrow = (f) => { const n = fresh.filter(f); if (n.length) fresh = n; };
      // Delt felt (to ledetråde i samme rude): korte ledetråde går forud, så teksten ikke bliver klemt
      const fits = (c) => c.startsWith('ikon:') || c.startsWith('logo:') || plain(c).length <= SHORT;
      if (shared) narrow(fits);
      // Svær: piktogrammer for almindelige ord er lette – brug dem kun, hvis der ikke er andet (logoer beholdes)
      if (ctx.level === 'svaer') { narrow(c => !c.startsWith('ikon:')); narrow(c => c.startsWith('!')); }
      if (ctx.level === 'let') { narrow(c => c.startsWith('ikon:')); narrow(c => !c.startsWith('!')); }
      if (ctx.level === 'mellem') narrow(c => !c.startsWith('!')); // svære varianter kun på Svær
      if (english >= ENG_CAP) narrow(c => !isEnglish(c));
      const free = fresh.length ? fresh : all.filter(c => !usedClues.has(key(c)));
      let c = free.length ? free[(Math.random() * free.length) | 0] : (all[0] || '');
      if (shared && free.length && !fits(c)) c = free.reduce((a, b) => plain(b).length < plain(a).length ? b : a);
      c = plain(c);
      if (c) { usedClues.add(c.toLowerCase()); usedKeys.push(keyWords(c)); if (isEnglish(c)) english++; }
      return c;
    };
    // egne ord og billedord vælger først
    const order = placed.map((p, i) => i).sort((a, b) => entries[placed[b].e].weight - entries[placed[a].e].weight);
    const clueAt = (p) => p.dir === 'A' ? p.idx - 1 : p.idx - W;
    const cellUse = {};
    for (const p of placed) cellUse[clueAt(p)] = (cellUse[clueAt(p)] || 0) + 1;
    const chosen = [];
    for (const i of order) chosen[i] = pickClue(entries[placed[i].e], cellUse[clueAt(placed[i])] > 1);
    const words = placed.map((p, pi) => {
      const e = entries[p.e];
      const r = (p.idx / W) | 0, c = p.idx % W;
      const clueIdx = p.dir === 'A' ? p.idx - 1 : p.idx - W;
      const w = { word: e.word, clue: chosen[pi], imageWord: !!e.imageWord, answer: e.answer, category: e.category, own: !!e.own, weight: e.weight, r, c, dir: p.dir, clueIdx };
      if (p.dir === 'A') cells[clueIdx].across = w; else cells[clueIdx].down = w;
      return w;
    });
    let letters = 0, decor = 0, unchecked = 0;
    for (let i = 0; i < N; i++) {
      if (cells[i].type === 'letter') {
        letters++;
        const r = (i / W) | 0, c = i % W;
        const h = (c > 0 && cells[i - 1].type === 'letter') || (c < W - 1 && cells[i + 1].type === 'letter');
        const v = (r > 0 && cells[i - W].type === 'letter') || (r < H - 1 && cells[i + W].type === 'letter');
        if (!h || !v) unchecked++;
      } else if (cells[i].type === 'block' && !cells[i].across && !cells[i].down && i >= W && i % W) decor++;
    }
    const themeScore = words.reduce((s, w) => s + w.weight, 0);
    const missing = words.filter(w => !w.clue).length;
    const short = words.filter(w => w.word.length === 2).length;
    // Kvote for interne jokes: belønning op til målet, straf for at gå over (styrer forholdet uden at tvinge ord ind)
    const counts = ctx.quotas.map(g => words.filter(w => g.cats.includes(w.category)).length);
    const quotaScore = ctx.quotas.reduce((sum, g, i) => sum + Math.min(counts[i], g.target) * 16 - Math.max(0, counts[i] - g.target) * 16, 0); // 1 ord ≈ 4 ☀-felter
    const jokes = counts[0] || 0, okQuota = ctx.quotas.every((g, i) => counts[i] >= Math.ceil(g.target * 0.75));
    const score = quotaScore + themeScore + letters * 1.5 - decor * 4 - unchecked * 2 - missing - short * 8 - (ctx.needLetters ? missingLetters(cells, ctx.needLetters) * 60 : 0);
    const fulfil = ctx.quotas.reduce((sum, g, i) => sum + Math.min(1, counts[i] / g.target), 0); // 0 … antal kvoter
    return { W, H, cells, words, score, jokes, okQuota, fulfil, stats: { letters, decor, unchecked, words: words.length, short } };
  }

  // opts: {W, H, image:{w,h,side}, words:[{answer,clue,weight,must,own,category}], timeMs, extraSeeds}
  function generate(opts) {
    const { W, H } = opts;
    const entries = prepareEntries(opts.words, W, H);
    const trie = buildTrie(entries);
    const template = makeTemplate(W, H, opts.image);
    const mustWords = entries.filter(e => e.must).map(e => ({ word: e.word, near: !!e.imageWord && !!opts.image }))
      .sort((a, b) => (b.near - a.near) || (b.word.length - a.word.length));
    const maxW = Math.max(W, H) - 2;
    const tooLong = opts.words.filter(w => w.must && normalize(w.answer).length > maxW).map(w => w.answer);
    // frø: helst ordsprog, citater og kendisnavne (de giver de bedste 'aha'-ledetråde)
    const seedPool = entries.filter(e => e.weight >= 15 && !e.must && e.word.length >= 3 && e.word.length <= 8).map(e => e.word);
    // Store gitre (fx 14×19) søger længere og bliver længere i den strenge tilstand → færre stjernefelter
    const scale = Math.max(1, Math.pow(W * H / 192, 1.5));
    // opts.quotas: [{cats, target}] – fx interne jokes og lydklip. (opts.quota = én gruppe, ældre form)
    const quotas = (opts.quotas || (opts.quota ? [opts.quota] : [])).filter(g => g && g.target > 0).map(g => ({ cats: g.cats, target: g.target,
      pool: entries.filter(e => g.cats.includes(e.category) && !e.must && e.word.length <= Math.max(W, H) - 2).map(e => ({ word: e.word, weight: e.weight })) }));
    const ctx = { W, H, entries, trie, template, mustWords, seedPool, quotas,
      nodeLimit: opts.nodeLimit || Math.round(40000 * scale), blockRate: opts.blockRate ?? 0.12, extraSeeds: opts.extraSeeds ?? 3,
      needLetters: opts.needLetters || null, level: opts.level || 'mellem', avoidClues: new Set((opts.avoidClues || []).map(c => c.toLowerCase())), shortCap: Math.round(W * H / 18) };
    const t0 = Date.now();
    const timeMs = (opts.timeMs || 4000) * (opts.noScale ? 1 : scale);
    let best = null, attempts = 0; const top = [];
    while (Date.now() - t0 < timeMs) {
      attempts++;
      // Først strenge regler (ingen tomme sorte felter); hvis det ikke lykkes, løsere regler
      ctx.strict = !(Date.now() - t0 > timeMs * (scale > 1 ? 0.8 : 0.5) && !best);
      const res = attempt(ctx);
      if (res) { res.strict = ctx.strict; if (ctx.strict) ctx.haveStrict = true; }
      if (res && (!best || res.score > best.score)) best = res;
      // bedste forsøg, der rammer (mindst ¾ af) kvoten for interne jokes
      if (res && ctx.quotas.length) { top.push(res); if (top.length > 60) { top.sort((a, b) => (b.fulfil - a.fulfil) || (b.score - a.score)); top.length = 40; } }
    }
    // Kvoterne (jokes, lyde) vinder, så længe gitteret ikke bliver meget dårligere: blandt forsøg med højst 6 flere ☀-felter
    // end det bedste vælges det, der opfylder kvoterne mest – derefter flest point
    if (best && top.length) {
      const ok = top.filter(r => r.stats.decor <= best.stats.decor + 6);
      ok.sort((a, b) => (b.fulfil - a.fulfil) || (b.score - a.score));
      if (ok[0] && ok[0].fulfil > best.fulfil) best = ok[0];
    }
    if (best) { best.missingLetters = ctx.needLetters ? missingLetters(best.cells, ctx.needLetters) : 0; best.strictUsed = best.strict; best.attempts = attempts; best.timeUsed = Date.now() - t0; best.tooLong = tooLong; }
    return best || { failed: true, attempts, tooLong };
  }

  const api = { generate, normalize, parseBank };
  if (typeof module !== 'undefined') module.exports = api;
  global.KrydsGenerator = api;
})(typeof window !== 'undefined' ? window : globalThis);

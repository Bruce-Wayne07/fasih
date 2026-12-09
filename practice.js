/* Fasih — practice modules: reviews, flashcards, grammar, listening, reading, writing, pronunciation, alphabet, word bank */
'use strict';

/* ---------- flashcards ---------- */
RENDER.flash = (s, ctx) => {
  const w = V[s.wid]; if (!w) return ctx.next();
  ctx.sh.body.innerHTML = `<div class="step">${courseTag(w.id)}<div class="flash"><div class="fl-front"><div class="w-ar ar">${esc(w.ar)}</div>${sayBtn(w.ar, 'lg')}</div><div class="fl-back" hidden>${showTr() ? `<div class="w-tr">${esc(w.tr || romanize(w.ar))}</div>` : ''}<div class="w-en">${esc(w.en)}</div>${w.ex ? `<div class="w-ex"><div class="w-ex-t"><div class="ar">${esc(w.ex)}</div><div class="mute">${esc(w.exEn)}</div></div>${sayBtn(w.ex, 'sm')}</div>` : ''}</div></div></div>`;
  footBtn(ctx, 'Show answer', () => {
    $('.fl-back', ctx.sh.body).hidden = false;
    ctx.sh.setFoot(`<div class="grade4"><button data-q="0"><b>Again</b><small>Forgot</small></button><button data-q="1"><b>Hard</b><small>Struggled</small></button><button data-q="2"><b>Good</b><small>Got it</small></button><button data-q="3"><b>Easy</b><small>Instantly</small></button></div>`);
    ctx.sh.foot.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
      const q = +b.dataset.q; SRS.grade(w.id, q); skill(w.topic, q > 0);
      if (q > 0) addXP(1); else logMistake({ k: w.topic, q: w.ar, a: 'forgot', c: w.en });
      ctx.next();
    });
  });
};

/* ---------- reviews ---------- */
function reviewStep(w, pool) {
  const c = SRS.card(w.id) || {}; const r = c.r || 0;
  const kinds = ['aren', 'enar']; if (Voice.available()) kinds.push('listen'); if (r >= 2 && typeable(w)) kinds.push('type');
  const k = r < 1 ? 'aren' : pick(kinds);
  if (k === 'aren') return mcqArEn(w, pool);
  if (k === 'enar') return mcqEnAr(w, pool);
  if (k === 'listen') return listenWord(w, pool);
  return { type: 'type', wid: w.id, skill: 'writing', skippable: 1 };
}
function nextDueText() {
  const t = dnum(); const ds = Object.values(S.srs.c).filter(c => c.n && c.d > t).map(c => c.d);
  if (!ds.length) return 'nothing scheduled yet';
  const n = Math.min(...ds) - t; return n === 1 ? 'tomorrow' : 'in ' + n + ' days';
}
function openReview(ids, title) {
  let list = ids || SRS.due();
  if (!list.length) {
    const sh = sheet({ title: 'Review' });
    const recent = Object.entries(S.srs.c).filter(([id, c]) => V[id] && c.n).sort((a, b) => (b[1].l || 0) - (a[1].l || 0)).slice(0, 12).map(([id]) => id);
    sh.body.innerHTML = `<div class="empty">${ic('check', 'big')}<h2>All caught up</h2><p class="mute">${recent.length ? 'No words are due right now. Your next review is ' + esc(nextDueText()) + '.' : 'Words you learn in lessons will appear here for review.'}</p></div>`;
    if (recent.length) { sh.setFoot(`<div class="frow"><button class="btn ghost fl">Flashcards</button><button class="btn pri go">Practise recent words</button></div>`); $('.go', sh.foot).onclick = () => { sh.close(); openReview(recent, 'Extra practice'); }; $('.fl', sh.foot).onclick = () => { sh.close(); openFlashcards(recent); }; }
    return;
  }
  list = list.slice(0, 20); const pool = list.map(id => V[id]);
  const steps = list.map(id => reviewStep(V[id], pool));
  runSession({
    title: title || 'Review', sub: plural(list.length, 'word'), steps, cat: 'review',
    onFinish: (st, sh) => { const d = day(); d.rs++; d.rv += list.length; addXP(5); sessionSummary(st, sh, { title: 'Review complete', extra: `<p class="mute">Next review ${esc(nextDueText())}.</p>` }); }
  });
}
function openFlashcards(ids) {
  const list = (ids && ids.length ? ids : SRS.due().concat(Object.keys(S.srs.c).filter(id => V[id] && S.srs.c[id].n))).filter((v, i, a) => a.indexOf(v) === i).slice(0, 20);
  if (!list.length) return toast('Learn some words in a lesson first');
  runSession({ title: 'Flashcards', sub: 'Grade yourself honestly', steps: list.map(id => ({ type: 'flash', wid: id })), cat: 'review', requeue: false,
    onFinish: (st, sh) => { const d = day(); d.rs++; d.rv += list.length; sh.close(); toast('Flashcards done — ' + plural(list.length, 'card'), 'check'); } });
}
function openSmartReview() {
  if (!Prem.on()) return paywall('review');
  const weak = weakAreas().filter(w => w.acc < 0.75).slice(0, 4).map(w => w.k);
  const steps = [];
  S.prog.mistakes.filter(m => m.st && m.st.opts && (!weak.length || weak.includes(m.k))).slice(0, 6).forEach(m => { const o = mkOpts(m.st.opts[m.st.a], m.st.opts.filter((_, i) => i !== m.st.a)); steps.push(Object.assign({}, m.st, o)); });
  weak.filter(k => GRAM[k]).forEach(k => shuffle(GRAM[k].q).slice(0, 2).forEach(q => steps.push(gq(q, k))));
  const due = SRS.due().slice(0, 6); const pool = due.map(id => V[id]);
  due.forEach(id => steps.push(reviewStep(V[id], pool)));
  const weakL = Object.entries(S.prog.letters).filter(([k, s]) => s.n >= 3 && s.c / s.n < 0.7).map(([k]) => String.fromCharCode(+k.slice(1)));
  PAIRS.filter(p => weakL.includes(p[4])).slice(0, 2).forEach(p => steps.push(pairStep(p)));
  if (!steps.length) {
    const sh = sheet({ title: 'Smart review' });
    sh.body.innerHTML = `<div class="empty">${ic('spark', 'big')}<h2>Nothing to target yet</h2><p class="mute">Smart review builds a session from your mistakes, weak grammar, due words and tricky sounds. Do a few lessons and it will have plenty to work with.</p></div>`;
    return;
  }
  runSession({ title: 'Smart review', sub: weak.length ? 'Focus: ' + weak.map(k => TAGS[k]).join(', ') : 'Your mistakes and due words', steps: shuffle(steps).slice(0, 15), cat: 'review',
    onFinish: (st, sh) => { day().rs++; addXP(5); sessionSummary(st, sh, { title: 'Smart review complete' }); } });
}

/* ---------- grammar ---------- */
const GROUP_NAMES = { b: 'Beginner', i: 'Intermediate', a: 'Advanced' };
function openGrammarList() {
  const sh = sheet({ title: 'Grammar', sub: 'Explanation, examples, practice, speaking, mini test' });
  const row = id => { const G = GRAM[id]; const a = accOf(id); const lock = G.lv === 'a' && !Prem.on();
    return `<button class="row" data-g="${id}"><div class="row-t"><b>${esc(G.t)}</b><small>${a === null ? 'Not practised yet' : Math.round(a * 100) + '% accuracy'}</small></div>${lock ? `<span class="pill prem">${ic('lock')}Premium</span>` : a !== null ? `<span class="pill ${a >= 0.85 ? 'good' : a < 0.7 ? 'warn' : ''}">${a >= 0.85 ? 'Strong' : a < 0.7 ? 'Practise' : 'OK'}</span>` : ''}${ic('chev')}</button>`; };
  sh.body.innerHTML = ['b', 'i', 'a'].map(g => `<div class="sect"><h3>${GROUP_NAMES[g]}</h3><div class="list">${GRAM_ORDER.filter(id => GRAM[id].lv === g).map(row).join('')}</div></div>`).join('');
  sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => openGrammar(b.dataset.g));
}
function openGrammar(id) {
  const G = GRAM[id]; if (!G) return;
  if (G.lv === 'a' && !Prem.on()) return paywall('grammar');
  const sh = sheet({ title: G.t, sub: GROUP_NAMES[G.lv] + ' grammar' });
  const a = accOf(id);
  sh.body.innerHTML = gramCard(G, { label: 'Explanation' }) + `<div class="sect"><p class="mute">${a === null ? 'You haven’t practised this yet.' : 'Your accuracy: ' + Math.round(a * 100) + '%.'}</p></div>`;
  sh.setFoot(`<div class="frow"><button class="btn ghost ai-more">${ic('spark')} More with AI</button><button class="btn pri go">Practise</button></div>`);
  $('.go', sh.foot).onclick = () => grammarSession(id);
  $('.ai-more', sh.foot).onclick = () => aiGrammar(id);
}
function grammarSession(id, extra) {
  const G = GRAM[id]; const qs = [...(G.q || []), ...(extra || [])];
  const steps = [{ type: 'info', html: gramCard(G, { label: 'Explanation' }), btn: 'Practise' }];
  qs.forEach(q => steps.push(gq(q, id)));
  const ex = (G.ex || []).find(e => hasAr(e[0]) && e[0].split(' ').length > 1) || (G.ex || [])[0];
  if (ex) steps.push({ type: 'speak', ar: ex[0], en: ex[1], prompt: 'Say an example', noScore: 1 });
  steps.push({ type: 'info', html: `<div class="eyebrow">Mini test</div><h2>${esc(G.t)}</h2><p class="mute">Three questions, no hints.</p>`, btn: 'Start test' });
  shuffle(qs).slice(0, 3).forEach(q => { const s = gq(q, id); s.test = 1; steps.push(s); });
  runSession({ title: G.t, sub: 'Grammar practice', steps, cat: 'study', onFinish: (st, sh) => { addXP(5); sessionSummary(st, sh, { title: 'Grammar practice done', onAgain: () => grammarSession(id, extra) }); } });
}
async function aiGrammar(id) {
  if (!Prem.on()) return paywall('grammar');
  const G = GRAM[id];
  const sh = sheet({ title: G.t, sub: 'AI practice', back: false });
  sh.body.innerHTML = loadingHtml('Writing new questions…', 'Based on the checked explanation for this topic.');
  try {
    const r = await AI.json(`Write 5 new multiple-choice questions for English-speaking learners of Modern Standard Arabic practising this grammar point.
Topic: ${G.t}. Reference (checked — follow it exactly): ${G.body.join(' ')}
Learner level: ${LEVELS[currentLevel()]}.
Return JSON {"questions":[{"q":"question in English, may quote Arabic with full harakat","o":["4 options"],"a":index of the only correct option,"why":"one-line explanation"}]}.
All Arabic must have full harakat and be correct. Exactly one option may be correct. No markdown.`);
    const qs = ((r && r.questions) || []).filter(q => q && q.q && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(+q.a) && +q.a >= 0 && +q.a < q.o.length).map(q => ({ q: String(q.q), o: q.o.map(String), a: +q.a, why: String(q.why || '') + ' (AI-written question)' }));
    if (qs.length < 2) throw { code: 'invalid' };
    sh.close();
    runSession({ title: G.t, sub: 'AI practice', steps: [{ type: 'info', html: `<div class="eyebrow">AI practice</div><h2>${esc(G.t)}</h2><p class="mute">These questions were written by AI from the checked explanation. If one looks wrong, trust the explanation.</p>`, btn: 'Start' }, ...qs.map(q => gq(q, id))], cat: 'study', onFinish: (st, h) => { addXP(5); sessionSummary(st, h, { title: 'AI practice done' }); } });
  } catch (e) { sh.body.innerHTML = `<div class="loading"><p class="err">${esc(AI.err(e))}</p></div>`; }
}

/* ---------- listening ---------- */
function accessibleLessons() {
  const lv = currentLevel(); const tracks = (S.profile && S.profile.tracks) || ['fusha'];
  return LESSONS.filter(L => (L.course === 'fusha' || tracks.includes(L.course)) && (isDone(L.id) || isTested(L.id) || (L.course === 'fusha' && L.level <= lv && !L.ai)) && sentsOf(L).length);
}
function listenPool() {
  let ls = accessibleLessons().filter(L => L.course === 'fusha'); if (ls.length < 2) ls = LESSONS.filter(L => L.course === 'fusha' && L.level === 1 && L.s);
  const sents = []; ls.forEach(L => sentsOf(L).forEach(s => sents.push({ ar: s[0], en: s[1], lv: L.level })));
  let words = Object.keys(S.srs.c).filter(id => V[id] && S.srs.c[id].n && V[id].course === 'fusha').map(id => V[id]);
  if (words.length < 6) words = ls.flatMap(L => wordsOf(L).map(id => V[id]));
  return { sents, words };
}
function openListening() {
  if (document.body.classList.contains('no-tts')) { ask({ title: 'Audio isn’t available', body: 'Listening practice needs audio, which this view can’t play. Try opening the app in the Claude app or a browser.', ok: 'OK', cancel: '' }); return; }
  const a = accOf('listening'); const lvl = a === null ? 0.6 : a;
  const rate = lvl < 0.6 ? 0.75 : lvl < 0.85 ? 0.9 : 1;
  const { sents, words } = listenPool();
  const S2 = sents.map(s => [s.ar, s.en]);
  const steps = [];
  const kinds = lvl < 0.6 ? ['word', 'word', 'heard', 'trans'] : lvl < 0.85 ? ['word', 'heard', 'trans', 'blank', 'tf'] : ['heard', 'trans', 'blank', 'tf', 'dict', 'dict'];
  for (let n = 0; n < 10; n++) {
    const k = pick(kinds); let s = null;
    if (k === 'word' && words.length >= 3) { const w = pick(words); s = listenWord(w, words); }
    else if (k === 'heard') s = listenSent(pick(S2), S2);
    else if (k === 'trans') s = transSent(pick(S2), S2);
    else if (k === 'blank') { const x = pick(S2); const tk = tokens(x[0]); if (tk.length >= 3) { const bi = Math.floor(Math.random() * tk.length); const ans = tk[bi]; const shown = x[0].split(/\s+/).map(t => norm(t) === norm(ans) ? '____' : t).join(' '); const others = shuffle(S2.flatMap(y => tokens(y[0])).filter(t => norm(t) !== norm(ans))).filter((t, i, arr) => arr.findIndex(z => norm(z) === norm(t)) === i).slice(0, 3); const o = mkOpts(ans, others); s = { type: 'mcq', prompt: 'Listen and choose the missing word', big: shown, play: x[0], opts: o.opts, a: o.a, optAr: 1, skill: 'listening' }; } }
    else if (k === 'tf') { const x = pick(S2); const truth = Math.random() < 0.5; const other = pick(S2.filter(y => y[1] !== x[1])) || x; s = { type: 'tf', play: x[0], stmt: 'It means: ' + (truth ? x[1] : other[1]), truth: truth || other[1] === x[1], en: x[1], skill: 'listening' }; }
    else if (k === 'dict') { const w = pick(words.filter(typeable)); if (w) s = { type: 'type', prompt: 'Type what you hear', play: w.ar, answer: w.ar, wid: w.id, skill: 'listening', skippable: 1 }; }
    if (!s) s = listenSent(pick(S2), S2) || (words.length >= 3 ? listenWord(pick(words), words) : null);
    if (s) { s.rate = rate; steps.push(s); }
  }
  runSession({ title: 'Listening', sub: rate < 0.9 ? 'Slower audio · building up' : rate < 1 ? 'Everyday speed' : 'Natural speed', steps, cat: 'listen', onFinish: (st, sh) => { addXP(5); sessionSummary(st, sh, { title: 'Listening practice done', onAgain: openListening }); } });
}

/* ---------- reading ---------- */
function readingItems() {
  const items = [];
  const tracks = (S.profile && S.profile.tracks) || ['fusha'];
  LESSONS.filter(L => L.r && (L.course === 'fusha' || tracks.includes(L.course))).forEach(L => items.push({ id: 'r:' + L.id, t: L.t, grp: L.course === 'fusha' ? 'Short texts · Level ' + L.level : courseById(L.course).name, lv: L.level, ar: L.r.ar, en: L.r.en, q: L.r.q, course: L.course }));
  STORIES.forEach(s => items.push({ id: s.id, t: s.t, tAr: s.ar, grp: 'Stories · Intermediate', lv: s.lv, ar: s.text, en: s.en, q: s.q }));
  (S.custom.articles || []).forEach(a => items.push({ id: a.id, t: a.t, tAr: a.tAr, grp: 'Articles · Advanced (AI)', lv: 6, ar: a.ar, en: a.en, q: a.q, gl: a.gl, ai: 1 }));
  return items;
}
function openReadingList() {
  const sh = sheet({ title: 'Reading', sub: 'Tap any word to see its meaning' });
  const render = () => {
    const items = readingItems(); const groups = {};
    items.forEach(it => (groups[it.grp] = groups[it.grp] || []).push(it));
    const order = Object.keys(groups).sort((a, b) => (a.startsWith('Short') ? 0 : a.startsWith('Stories') ? 2 : a.startsWith('Articles') ? 3 : 1) - (b.startsWith('Short') ? 0 : b.startsWith('Stories') ? 2 : b.startsWith('Articles') ? 3 : 1) || a.localeCompare(b));
    sh.body.innerHTML = `<div class="sect"><div class="aibox"><div><b>${ic('spark')} Advanced article</b><p class="mute">The AI writes a fresh text at advanced level on a topic you choose, with a glossary and questions.</p></div><div class="chips topics">${['Culture', 'History', 'Science', 'Travel', 'Food', 'Technology', 'Sport', 'Islamic heritage'].map(t => `<button class="chip" data-t="${t}">${t}</button>`).join('')}</div></div></div>` +
      order.map(g => `<div class="sect"><h3>${esc(g)}</h3><div class="list">${groups[g].map(it => `<button class="row" data-r="${esc(it.id)}"><div class="row-t"><b>${esc(it.t)}</b>${it.tAr ? `<small class="ar">${esc(it.tAr)}</small>` : `<small>${plural(tokens(it.ar).length, 'word')}</small>`}</div>${S.prog.reads[it.id] ? `<span class="pill good">${ic('check')}Read</span>` : ''}${ic('chev')}</button>`).join('')}</div></div>`).join('');
    sh.body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const it = readingItems().find(x => x.id === b.dataset.r); if (it) openReader(it); });
    sh.body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => genArticle(b.dataset.t, render));
  };
  render();
}
function openReader(it) {
  const sh = sheet({ title: it.t, sub: it.grp });
  Act.set('read');
  sh.onClose = () => { Act.stop(); Store.save('prog'); checkAch(); };
  const qs = it.q || [];
  sh.body.innerHTML = `${it.ai ? '<p class="note aip">Written by AI for practice. If something looks off, flag it in your Content studio.</p>' : ''}${it.course === 'saudi' ? '<p class="note dial">Saudi dialect text.</p>' : ''}
   <div class="rcard">${it.tAr ? `<h2 class="ar rt">${esc(it.tAr)}</h2>` : ''}${tapText(it.ar)}<div class="rbar">${sayBtn(it.ar.slice(0, 1900))}<button class="lnk tgl-tr">Transliteration</button><button class="lnk tgl-en">Translation</button></div><p class="r-tr mute" hidden>${esc(romanize(it.ar))} <span class="fine">auto</span></p><p class="r-en mute" hidden>${esc(it.en || '')}</p></div>
   ${it.gl && it.gl.length ? `<div class="sect"><h3>Glossary</h3><div class="gl">${it.gl.map(g => `<div class="glr"><span class="ar">${esc(g.ar)}</span><span>${esc(g.en)}</span>${sayBtn(g.ar, 'sm')}</div>`).join('')}</div></div>` : ''}
   ${qs.length ? `<div class="sect"><h3>Check your understanding</h3><div class="tfl">${qs.map((q, i) => `<div class="tfq" data-i="${i}"><p>${esc(q[0])}</p><div class="seg2 sm"><button data-v="1">True</button><button data-v="0">False</button></div></div>`).join('')}</div></div>` : ''}`;
  $('.tgl-tr', sh.body).onclick = () => { const p = $('.r-tr', sh.body); p.hidden = !p.hidden; };
  $('.tgl-en', sh.body).onclick = () => { const p = $('.r-en', sh.body); p.hidden = !p.hidden; };
  let left = qs.length, right = 0;
  const done = () => {
    const first = !S.prog.reads[it.id];
    S.prog.reads[it.id] = Date.now(); day().rd++; if (first) addXP(qs.length ? 3 + right * 2 : 5);
    Store.save('prog');
    sh.setFoot(`<div class="okline">${ic('check')} ${qs.length ? right + ' of ' + qs.length + ' correct' : 'Marked as read'}${first ? '' : ' · already counted'}</div><button class="btn pri wide go">Done</button>`);
    $('.go', sh.foot).onclick = () => sh.close();
  };
  sh.body.querySelectorAll('.tfq').forEach(el => el.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (el.classList.contains('ans')) return; el.classList.add('ans');
    const q = qs[+el.dataset.i]; const ok = (b.dataset.v === '1') === q[1];
    b.classList.add(ok ? 'good' : 'bad'); if (!ok) el.querySelector(`[data-v="${q[1] ? 1 : 0}"]`).classList.add('good');
    skill('reading', ok); if (ok) right++; if (--left === 0) done();
  }));
  if (!qs.length) { sh.setFoot(`<button class="btn pri wide go">Mark as read</button>`); $('.go', sh.foot).onclick = done; }
}
async function genArticle(topic, after) {
  if (!Prem.on()) return paywall('reading');
  const sh = sheet({ title: topic, sub: 'Advanced article', back: false });
  sh.body.innerHTML = loadingHtml('Writing your article…', 'About 20–40 seconds.');
  try {
    const r = await AI.json(`Write an original short article in Modern Standard Arabic for an advanced learner (CEFR B2–C1) about: ${topic}${topic === 'Islamic heritage' ? ' (history, architecture, scholarship or culture — do not quote Qur’an verses)' : ''}.
Return JSON {"t":"English title","tAr":"Arabic title with harakat","ar":"the article, 150–220 words, with full harakat","en":"faithful English translation","q":[["true/false statement in English about the article", true or false] — 4 items],"gl":[{"ar":"a harder word from the article with harakat","en":"meaning","tr":"transliteration"} — 8 items]}.
The Arabic must be correct, formal and natural. Facts must be accurate and uncontroversial. No markdown.`, { modelTier: 'complex' });
    if (!r || !hasAr(r.ar) || !r.en) throw { code: 'invalid' };
    const a = { id: 'a_' + uid(), t: String(r.t || topic), tAr: hasAr(r.tAr) ? String(r.tAr) : '', ar: String(r.ar), en: String(r.en), q: (r.q || []).filter(q => Array.isArray(q) && q[0] && typeof q[1] === 'boolean').map(q => [String(q[0]), q[1]]).slice(0, 5), gl: (r.gl || []).filter(g => g && hasAr(g.ar) && g.en).map(g => ({ ar: String(g.ar), en: String(g.en), tr: String(g.tr || '') })).slice(0, 10), at: Date.now(), status: 'new', topic };
    S.custom.articles.unshift(a); S.custom.articles = S.custom.articles.slice(0, 20); Store.save('custom');
    sh.close(); after && after();
    openReader({ id: a.id, t: a.t, tAr: a.tAr, grp: 'Articles · Advanced (AI)', lv: 6, ar: a.ar, en: a.en, q: a.q, gl: a.gl, ai: 1 });
  } catch (e) { sh.body.innerHTML = `<div class="loading"><p class="err">${esc(AI.err(e))}</p></div>`; }
}

/* ---------- writing ---------- */
const PROMPTS = {
 1: ['Introduce yourself: your name, where you’re from and what you do.', 'Describe your family in two or three sentences.', 'Write what you eat and drink for breakfast.', 'Describe your room.', 'Write three sentences about your city.'],
 3: ['Write about what you did last weekend.', 'Describe your city to a visitor.', 'Write about your plans for next week.', 'Describe your best friend.', 'Write a short message to a hotel asking about a room.'],
 5: ['Give your opinion: is it better to live in a big city or a small town?', 'Write a short news report about an event in your city.', 'Explain why you are learning Arabic and what you hope to achieve.', 'Write a formal email asking for a meeting.', 'Describe an important lesson you have learned in life.']
};
function openWriting() {
  const sh = sheet({ title: 'Writing', sub: 'Vowel marks are optional when you type' });
  const left = quota('write');
  const card = (k, t, d, icn, ai) => `<button class="tile2" data-k="${k}">${ic(icn)}<b>${t}</b><small>${d}</small>${ai ? `<span class="pill aip">AI check</span>` : ''}</button>`;
  sh.body.innerHTML = `<div class="grid2">${card('copy', 'Copy', 'Type a sentence you can see', 'pen')}${card('fill', 'Fill the blank', 'Complete the sentence', 'grammar')}${card('trans', 'Translate', 'English into Arabic', 'read')}${card('build', 'Build a sentence', 'Put the words in order', 'cards')}${card('prompt', 'Write from a prompt', 'A short guided task', 'target', 1)}${card('free', 'Free writing', 'Write anything', 'spark', 1)}</div>
   <p class="fine c">${left === Infinity ? 'Unlimited AI checks with Premium.' : left + ' AI writing checks left today.'}</p>`;
  sh.body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; if (k === 'prompt' || k === 'free') openFreeWriting(k); else writeSession(k); });
}
function writePool() {
  const ls = accessibleLessons().filter(L => L.course === 'fusha'); const src = ls.length >= 2 ? ls : LESSONS.filter(L => L.course === 'fusha' && L.level === 1 && L.s);
  return src.flatMap(L => sentsOf(L).map(s => ({ s, L })));
}
function writeSession(kind) {
  const pool = shuffle(writePool()); const steps = [];
  for (const { s, L } of pool) {
    if (steps.length >= 5) break;
    const tk = tokens(s[0]); if (tk.length < 2) continue;
    if (kind === 'copy') steps.push({ type: 'type', prompt: 'Copy this sentence', show: s[0], answer: s[0], en: s[1], skill: 'writing' });
    else if (kind === 'fill' && tk.length >= 3) { const bi = Math.floor(Math.random() * tk.length); const ans = tk[bi]; let used = false; const shown = s[0].split(/\s+/).map(t => (!used && norm(t) === norm(ans)) ? (used = true, '____') : t).join(' '); steps.push({ type: 'type', prompt: 'Type the missing word', show: shown, answer: ans, en: s[1], skill: 'writing' }); }
    else if (kind === 'trans' && tk.length <= 6) steps.push({ type: 'type', prompt: 'Translate into Arabic', en: s[1], answer: s[0], aiCheck: 1, skill: 'writing', skippable: 1, course: L.course });
    else if (kind === 'build') { const b = buildStep(s, wordsOf(L).map(id => V[id]), 'writing'); if (b) steps.push(b); }
  }
  if (!steps.length) return toast('Finish a lesson first to unlock writing practice');
  runSession({ title: { copy: 'Copy', fill: 'Fill the blank', trans: 'Translate', build: 'Build a sentence' }[kind], sub: 'Writing practice', steps, cat: 'write', onFinish: (st, sh) => { addXP(5); sessionSummary(st, sh, { title: 'Writing practice done', onAgain: () => writeSession(kind) }); } });
}
/* Let translation answers be checked by AI when they differ from the model answer */
const _renderType = RENDER.type;
RENDER.type = (s, ctx) => {
  if (s.play) {
    _renderType(Object.assign({}, s, { prompt: s.prompt || 'Type what you hear' }), ctx);
    const p = document.createElement('div'); p.className = 'q-play'; p.innerHTML = `<button class="playbig" data-say="${esc(s.play)}">${ic('play')}</button><button class="say slowb" data-say="${esc(s.play)}" data-slow="1">Slower</button>`;
    $('.q-p', ctx.sh.body).after(p);
    setTimeout(() => { if (!ctx.sh.closed) Voice.say(s.play, $('.playbig', ctx.sh.body), { rate: s.rate }); }, 300);
    return;
  }
  if (!s.aiCheck) return _renderType(s, ctx);
  const origDone = ctx.done;
  const c2 = Object.assign({}, ctx, { done: r => { origDone(r); if (r.ok === false) setTimeout(() => offerAiCheck(s, ctx, r.given), 0); } });
  _renderType(s, c2);
};
function offerAiCheck(s, ctx, given) {
  const d = $('.fb-d', ctx.sh.foot); if (!d) return;
  const left = quota('write');
  d.insertAdjacentHTML('beforeend', `<div class="aiq"><button class="lnk aichk">${ic('spark')} Is my answer also right? Ask the AI</button>${left !== Infinity ? `<span class="fine"> · ${left} left today</span>` : ''}</div>`);
  $('.aichk', d).onclick = async () => {
    if (quota('write') <= 0) return paywall('write');
    const box = $('.aiq', d); box.innerHTML = '<span class="mute">Checking…</span>';
    try {
      const r = await AI.json(`An English-speaking learner was asked to translate "${s.en}" into ${s.course === 'saudi' ? 'Saudi dialect Arabic' : 'Modern Standard Arabic'}. A model answer is "${s.answer}". The learner wrote "${given}".
Is the learner's version a correct, natural translation (other wordings are fine)? Ignore missing vowel marks, ة/ه, ى/ي and hamza seats.
Return JSON {"ok":true or false,"why":"one short, simple sentence","better":"the learner's version corrected with harakat, or empty if it was fine"}`);
      useQuota('write');
      if (r && r.ok === true) {
        const last = ctx.st.res[ctx.st.res.length - 1]; if (last && last.s === s) last.ok = true;
        skill('writing', true); addXP(2);
        ctx.sh.footer.className = 'sh-f fb ok'; $('.fb-tx b', ctx.sh.foot).textContent = 'Your answer works too'; $('.fb-ic', ctx.sh.foot).innerHTML = ic('check');
      }
      box.innerHTML = `<div>${mixed(String((r && r.why) || ''))}</div>${r && r.better && hasAr(r.better) ? `<div class="ar fb-ar">${esc(r.better)}</div>` : ''}`;
    } catch (e) { box.innerHTML = `<span class="err">${esc(AI.err(e))}</span>`; }
  };
}
function openFreeWriting(kind) {
  const lv = currentLevel(); const band = lv >= 5 ? 5 : lv >= 3 ? 3 : 1;
  let prompt = kind === 'prompt' ? pick(PROMPTS[band]) : '';
  const sh = sheet({ title: kind === 'prompt' ? 'Write from a prompt' : 'Free writing', sub: 'Checked by AI' });
  Act.set('write'); sh.onClose = () => { Act.stop(); Store.save('prog'); };
  const render = () => {
    sh.body.innerHTML = `${kind === 'prompt' ? `<div class="pcard"><div class="eyebrow">Your task</div><p class="lead">${esc(prompt)}</p><button class="lnk newp">${ic('refresh')} Different prompt</button></div>` : `<p class="mute">Write anything you like in Arabic — a few sentences about your day, a message, a story. The AI will correct it kindly.</p>`}
     <div class="tin ta"><textarea class="ar-in" dir="rtl" lang="ar" rows="6" placeholder="اُكْتُبْ هُنَا"></textarea><button class="ib kbd-t" aria-label="Arabic keyboard">${ic('kbd')}</button></div>${kbdHtml()}<div class="wres"></div>`;
    const ta = $('textarea', sh.body); bindKbd(sh.body, ta);
    const np = $('.newp', sh.body); if (np) np.onclick = () => { prompt = pick(PROMPTS[band].filter(p => p !== prompt)); render(); };
    const left = quota('write');
    sh.setFoot(`<div class="fine c">${left === Infinity ? '' : left + ' AI checks left today'}</div><button class="btn pri wide go">${ic('spark')} Check my writing</button>`);
    $('.go', sh.foot).onclick = () => checkWriting(ta.value, prompt, sh, ta);
  };
  render();
}
async function checkWriting(text, task, sh, ta) {
  if (!hasAr(text)) { toast('Write something in Arabic first'); return; }
  if (quota('write') <= 0) return paywall('write');
  const res = $('.wres', sh.body); res.innerHTML = loadingHtml('Checking…'); $('.go', sh.foot).disabled = true;
  try {
    const r = await AI.json(`You are a kind, precise Arabic teacher checking a learner's writing. Learner level: ${LEVELS[currentLevel()]}. ${task ? 'Task: ' + task : 'Free writing.'}
The learner wrote: """${text.slice(0, 1500)}"""
Return JSON {"ok":true or false (true if it is acceptable Arabic that does the task),"score":0-100,"corrected":"the whole text corrected and natural, with full harakat","issues":[{"type":"grammar|vocabulary|spelling|word order","wrong":"the wrong part","fix":"the fix","why":"one short, simple explanation in English"}],"praise":"one short, specific encouraging sentence","skill":"one of: ${AI_SKILLS.join(', ')}"}
Ignore missing vowel marks, ة/ه, ى/ي and hamza-seat differences. Don't invent errors: if it's correct, "issues" is []. At most 5 issues. Keep explanations at the learner's level.`);
    useQuota('write');
    if (!r || typeof r !== 'object') throw { code: 'parse' };
    const issues = Array.isArray(r.issues) ? r.issues.slice(0, 5) : [];
    const score = clamp(+r.score || 0, 0, 100);
    skill('writing', score >= 70); if (r.skill && TAGS[r.skill] && issues.length) skill(r.skill, false);
    issues.forEach(i => logMistake({ k: r.skill || 'writing', q: 'Writing', a: String(i.wrong || ''), c: String(i.fix || '') }));
    addXP(8); day().sec.write = (day().sec.write || 0); Store.save('prog');
    res.innerHTML = `<div class="wcheck"><div class="sres-h"><b>${r.ok ? 'Well done' : 'Good effort — a few fixes'}</b><span>${score}%</span></div>${r.praise ? `<p>${mixed(String(r.praise))}</p>` : ''}
      ${hasAr(r.corrected) ? `<div class="sect"><h3>Corrected</h3><div class="corr"><p class="ar">${esc(r.corrected)}</p>${sayBtn(String(r.corrected).slice(0, 1900), 'sm')}</div></div>` : ''}
      ${issues.length ? `<div class="sect"><h3>What to fix</h3>${issues.map(i => `<div class="iss"><span class="pill">${esc(i.type || 'note')}</span><div><span class="ar strike">${esc(i.wrong || '')}</span> → <span class="ar">${esc(i.fix || '')}</span><p class="mute">${mixed(String(i.why || ''))}</p></div></div>`).join('')}</div>` : '<p class="okmsg">No mistakes found.</p>'}
      <p class="fine">Checked by AI — it can occasionally be wrong.</p></div>`;
    setTimeout(() => { try { res.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 60);
  } catch (e) { res.innerHTML = `<p class="err">${esc(AI.err(e))}</p>`; }
  const go = $('.go', sh.foot); if (go) go.disabled = false;
}

/* ---------- pronunciation ---------- */
function pairStep(p) {
  const pickA = Math.random() < 0.5; const said = pickA ? p[0] : p[2];
  const o = mkOpts(said, [pickA ? p[2] : p[0]]);
  return { type: 'mcq', prompt: 'Which word did you hear?', play: said, opts: o.opts, a: o.a, optAr: 1, why: `${p[0]} = ${p[1]} · ${p[2]} = ${p[3]}`, skill: 'listening', letter: p[4] };
}
function letterAcc(ch) { const s = S.prog.letters['L' + ch.charCodeAt(0)]; return s && s.n ? s.c / s.n : null; }
function openPron() {
  const sh = sheet({ title: 'Pronunciation', sub: 'Sounds English doesn’t have' });
  sh.body.innerHTML = `<p class="mute">${Mic.ok() ? 'Listen, then say each word. The app compares what the microphone heard with the target — a guide, not a speech therapist.' : 'Listen carefully, repeat out loud and train your ear with sound pairs. On a computer with Chrome, the microphone can check you too.'}</p>
   <button class="btn pri wide pairs">${ic('ear')} Hear the difference — sound pairs</button>
   <div class="sect"><h3>Tricky letters</h3><div class="lgrid">${HARD.map(ch => { const a = letterAcc(ch); return `<button class="lcell" data-l="${ch}"><span class="ar">${ch}</span><small>${a === null ? '—' : Math.round(a * 100) + '%'}</small></button>`; }).join('')}</div></div>`;
  $('.pairs', sh.body).onclick = () => runSession({ title: 'Sound pairs', steps: shuffle(PAIRS).concat(shuffle(PAIRS)).slice(0, 10).map(pairStep), cat: 'listen', onFinish: (st, h) => { addXP(4); sessionSummary(st, h, { title: 'Sound pairs done' }); } });
  sh.body.querySelectorAll('[data-l]').forEach(b => b.onclick = () => openLetterDrill(b.dataset.l));
}
function openLetterDrill(ch) {
  const L = LETTERS.find(x => x[0] === ch);
  const sh = sheet({ title: L ? 'The letter ' + L[1] : 'Hamza', sub: 'Pronunciation' });
  const bare = w => w.ar.replace(HAR_RE, '');
  const has = ch === 'ء' ? (w => /[ءأإؤئ]/.test(bare(w))) : (w => bare(w).includes(ch));
  const words = Object.values(V).filter(w => w.course === 'fusha' && !w.ar.includes(' ') && has(w)).slice(0, 6);
  const pairs = PAIRS.filter(p => p[4] === ch);
  sh.body.innerHTML = `<div class="lcard"><div class="l-big ar">${ch}</div>${L ? `<div class="l-name"><span class="ar">${L[2]}</span> · ${esc(L[1])} ${sayBtn(L[2])}</div>` : ''}<p class="tip">${esc(TIPS[ch] || '')}</p></div>
   ${pairs.length ? `<div class="sect"><h3>Sound pairs</h3>${pairs.map(p => `<div class="pairrow"><div>${sayBtn(p[0], 'sm')}<span class="ar">${p[0]}</span><small>${esc(p[1])}</small></div><div>${sayBtn(p[2], 'sm')}<span class="ar">${p[2]}</span><small>${esc(p[3])}</small></div></div>`).join('')}</div>` : ''}
   <div class="sect"><h3>Say these words</h3><div class="saylist">${words.map((w, i) => `<div class="sayitem"><button class="sw${i === 0 ? ' on' : ''}" data-i="${i}"><span class="ar">${esc(w.ar)}</span><small>${esc(w.en)}</small></button></div>`).join('')}</div><div class="dmic"></div></div>`;
  let cur = 0;
  const mount = () => { const w = words[cur]; if (!w) return; micWidget($('.dmic', sh.body), { ar: w.ar, tr: w.tr, onResult: speakDone }); };
  sh.body.querySelectorAll('.sw').forEach(b => b.onclick = () => { cur = +b.dataset.i; sh.body.querySelectorAll('.sw').forEach(x => x.classList.toggle('on', x === b)); Voice.say(words[cur].ar); mount(); });
  mount();
}

/* ---------- alphabet reference ---------- */
function openAlphabet() {
  const sh = sheet({ title: 'The alphabet', sub: '28 letters · tap one to hear it' });
  sh.body.innerHTML = `<div class="abc" dir="rtl">${LETTERS.map(l => `<button class="acell" data-l="${l[0]}"><span class="ar">${l[0]}</span><small>${esc(l[1])}</small></button>`).join('')}</div><button class="btn pri wide quiz">${ic('target')} Quiz me on the letters</button>`;
  sh.body.querySelectorAll('[data-l]').forEach(b => b.onclick = () => openLetter(b.dataset.l));
  $('.quiz', sh.body).onclick = () => {
    const group = LETTERS.map(l => l[0]);
    const steps = shuffle(LETTERS).slice(0, 10).map(l => { const { opts, a } = letterOpts(l[0], group); return { type: 'mcq', prompt: 'Which letter is this?', big: l[0], opts, a, skill: 'script' }; });
    runSession({ title: 'Letter quiz', steps, cat: 'study', onFinish: (st, h) => { addXP(4); sessionSummary(st, h, { title: 'Letter quiz done' }); } });
  };
}
function openLetter(ch) {
  const L = LETTERS.find(x => x[0] === ch); const nj = NONJOIN.includes(ch);
  const sh = sheet({ title: L[1], sub: 'Letter' });
  const forms = [['Alone', ch], ['Start', nj ? ch : ch + 'ـ'], ['Middle', 'ـ' + ch + (nj ? '' : 'ـ')], ['End', 'ـ' + ch]];
  sh.body.innerHTML = `<div class="lcard"><div class="l-big ar">${ch}</div><div class="l-name"><span class="ar">${L[2]}</span> · ${esc(L[1])} ${sayBtn(L[2])}</div><div class="l-sound"><b>${esc(L[3])}</b> — ${esc(L[4])}</div><div class="forms">${forms.map(([t, f]) => `<div><span class="ar">${f}</span><small>${t}</small></div>`).join('')}</div><div class="w-ex"><div class="w-ex-t"><div class="ar">${L[5]}</div><div class="mute">${esc(L[6])} — ${esc(L[7])}</div></div>${sayBtn(L[5], 'sm')}</div>${TIPS[ch] ? `<p class="tip"><b>Tip</b> ${esc(TIPS[ch])}</p>` : ''}</div>`;
  if (HARD.includes(ch)) { sh.setFoot(`<button class="btn ghost wide go">Practise this sound</button>`); $('.go', sh.foot).onclick = () => openLetterDrill(ch); }
}

/* ---------- word bank ---------- */
function openVocab(filter = 'all') {
  const sh = sheet({ title: 'Your words', sub: plural(SRS.learned(), 'word') + ' learned' });
  let q = '', f = filter;
  const ids = () => {
    const all = [...new Set([...Object.keys(S.srs.c).filter(id => V[id] && S.srs.c[id].n), ...S.custom.words.map(w => w.id)])].filter(id => V[id]);
    return all.filter(id => {
      const st = SRS.status(id), c = S.srs.c[id] || {};
      if (f === 'saved' && !c.sv) return false;
      if (f === 'mine' && V[id].course !== 'mine') return false;
      if (['due', 'learning', 'familiar', 'mastered'].includes(f) && st !== f) return false;
      if (q) { const w = V[id]; const n = norm(q); if (!(w.en.toLowerCase().includes(q.toLowerCase()) || (n && norm(w.ar).includes(n)) || (w.tr || '').toLowerCase().includes(q.toLowerCase()))) return false; }
      return true;
    }).sort((a, b) => ((S.srs.c[b] || {}).l || 0) - ((S.srs.c[a] || {}).l || 0));
  };
  const counts = SRS.counts();
  const render = () => {
    const list = ids();
    $('.vlist', sh.body).innerHTML = list.length ? list.slice(0, 300).map(id => { const w = V[id]; const st = SRS.status(id); return `<button class="row vrow" data-w="${esc(id)}"><span class="ar v-ar">${esc(w.ar)}</span><div class="row-t"><b>${esc(w.en)}</b><small>${esc(w.tr || '')}</small></div><span class="pill st-${st}">${STATUS_LABEL[st]}</span></button>`; }).join('') + (list.length > 300 ? `<p class="fine c">Showing 300 of ${list.length}. Search to narrow it down.</p>` : '') : `<div class="empty sm"><p class="mute">${f === 'mine' ? 'Words you add, or save from the AI, appear here.' : 'No words here yet.'}</p></div>`;
    $$('.vlist [data-w]', sh.body).forEach(b => b.onclick = () => openWord(b.dataset.w));
  };
  const fl = [['all', 'All'], ['due', 'Needs review'], ['saved', 'Saved'], ['learning', 'Learning'], ['familiar', 'Familiar'], ['mastered', 'Mastered'], ['mine', 'My words']];
  sh.body.innerHTML = `<div class="vstats"><div><b>${counts.learning}</b><small>Learning</small></div><div><b>${counts.familiar}</b><small>Familiar</small></div><div><b>${counts.mastered}</b><small>Mastered</small></div><div><b>${counts.due}</b><small>Due</small></div></div>
   <div class="searchb">${ic('search')}<input class="inp vs" placeholder="Search Arabic or English"></div><div class="chips scroll fl">${fl.map(([k, t]) => `<button class="chip${f === k ? ' on' : ''}" data-f="${k}">${t}</button>`).join('')}</div><div class="list vlist"></div>`;
  $('.vs', sh.body).oninput = e => { q = e.target.value.trim(); render(); };
  sh.body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { f = b.dataset.f; sh.body.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); render(); });
  sh.setFoot(`<div class="frow"><button class="btn ghost fc">Flashcards</button><button class="btn pri rv">Review due (${counts.due})</button></div>`);
  $('.fc', sh.foot).onclick = () => openFlashcards(ids().slice(0, 20));
  $('.rv', sh.foot).onclick = () => openReview();
  render();
}

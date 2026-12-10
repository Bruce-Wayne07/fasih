/* Fasih — exercise engine: step renderers, sessions, lessons, word cards, placement test, onboarding */
'use strict';

/* ---------- rendering helpers ---------- */
const AR_RUN = /([؀-ۿ][؀-ۿً-ْٰ\s،؟]*[؀-ۿً-ْٰ]|[؀-ۿ])/g;
function mixed(t) { return esc(t).replace(AR_RUN, '<span class="arx">$1</span>'); }
const praise = () => pick(['Correct!', 'Nice!', 'Exactly.', 'Well done.', 'That’s right.', 'Spot on.']);
const showTr = () => !S.profile || S.profile.settings.translit !== false;
function optHtml(o, i, isAr) { return `<button class="opt${isAr ? ' aro' : ''}" data-i="${i}"><span class="k">${i + 1}</span><span class="ot${isAr ? ' ar' : ''}">${esc(o)}</span></button>`; }
function loadingHtml(t, sub) { return `<div class="loading"><div class="spin"></div><h3>${esc(t)}</h3>${sub ? `<p class="mute">${esc(sub)}</p>` : ''}</div>`; }
function exRows(ex) { return `<div class="exl">${(ex || []).map(([a, e]) => `<div class="exr">${hasAr(a) ? sayBtn(a.replace(/[—–←]/g, ' '), 'sm') : ''}<div class="exa ar">${esc(a)}</div><div class="exe">${esc(e)}</div></div>`).join('')}</div>`; }
function gramCard(G, opts = {}) {
  if (!G) return '';
  return `<div class="gcard"><div class="eyebrow">${opts.label || 'Grammar'}</div><h2>${esc(G.t)}</h2>${(G.body || []).map(p => `<p>${mixed(p)}</p>`).join('')}${G.ex && G.ex.length ? exRows(G.ex) : ''}</div>`;
}
function speakDone(r) { if (!r) return; day().sp++; if (!r.self) skill('speaking', !!r.ok); Store.save('prog'); }
function feedback(ctx, { ok, title, detail = '', then, btn = 'Continue' }) {
  const f = ctx.sh.footer; f.hidden = false;
  f.className = 'sh-f fb ' + (ok === true ? 'ok' : ok === false ? 'no' : 'neutral');
  ctx.sh.foot.innerHTML = `<div class="fb-row"><span class="fb-ic">${ic(ok === false ? 'x' : 'check')}</span><div class="fb-tx"><b></b>${detail ? `<div class="fb-d">${detail}</div>` : ''}</div></div><button class="btn wide go">${esc(btn)}</button>`;
  $('.fb-tx b', f).textContent = title;
  const b = $('.go', f); b.onclick = () => (then || ctx.next)();
  setTimeout(() => { try { b.focus({ preventScroll: true }); } catch (e) {} }, 60);
}
function footBtn(ctx, label, fn, extra = '') {
  ctx.sh.setFoot(`${extra}<button class="btn pri wide go">${esc(label)}</button>`);
  $('.go', ctx.sh.foot).onclick = fn;
}

/* ---------- Arabic on-screen keyboard ---------- */
const KROWS = ['ض ص ث ق ف غ ع ه خ ح ج د', 'ش س ي ب ل ا ت ن م ك ط ذ', 'ئ ء ؤ ر ى ة و ز ظ أ إ آ'];
function kbdHtml() { return `<div class="kbd" hidden>${KROWS.map(r => `<div class="krow">${r.split(' ').map(k => `<button class="kk" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}<div class="krow"><button class="kk wide" data-k=" ">space</button><button class="kk" data-k="،">،</button><button class="kk" data-k="؟">؟</button><button class="kk wide" data-k="⌫">⌫</button></div></div>`; }
function bindKbd(root, input) {
  const kb = $('.kbd', root), tg = $('.kbd-t', root);
  if (tg) tg.onclick = () => { kb.hidden = !kb.hidden; tg.classList.toggle('on', !kb.hidden); };
  kb.addEventListener('click', e => {
    const b = e.target.closest('.kk'); if (!b) return; e.preventDefault();
    const k = b.dataset.k; const s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? input.value.length;
    if (k === '⌫') { if (s === en && s > 0) { input.value = input.value.slice(0, s - 1) + input.value.slice(en); input.setSelectionRange(s - 1, s - 1); } else { input.value = input.value.slice(0, s) + input.value.slice(en); input.setSelectionRange(s, s); } }
    else { input.value = input.value.slice(0, s) + k + input.value.slice(en); input.setSelectionRange(s + k.length, s + k.length); }
    input.dispatchEvent(new Event('input'));
  });
}

/* ---------- microphone widget (speaking practice) ---------- */
function micWidget(host, { ar, tr, onResult, compact }) {
  const premium = Prem.on();
  if (!Mic.ok()) {
    host.innerHTML = `<div class="selfchk"><p class="mute">Say it out loud, then check yourself:</p><div class="seg3"><button data-v="good">Nailed it</button><button data-v="close">Close</button><button data-v="no">Not yet</button></div></div>`;
    host.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
      host.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b));
      onResult && onResult({ self: b.dataset.v });
    });
    return;
  }
  host.innerHTML = `<div class="micw${compact ? ' cmp' : ''}"><button class="micb" aria-label="Start speaking">${ic('mic')}</button><div class="mic-tx"><div class="mic-st">Tap the mic and say it</div><div class="mic-h ar" dir="rtl"></div></div></div><div class="mic-res"></div>`;
  const btn = $('.micb', host), stEl = $('.mic-st', host), hEl = $('.mic-h', host), resEl = $('.mic-res', host);
  let finals = '', partial = '', listening = false, evaluated = false;
  const evaluate = () => {
    if (evaluated) return; evaluated = true;
    const heard = (finals + ' ' + partial).trim();
    if (!heard) { stEl.textContent = 'Didn’t catch that — tap to try again'; return; }
    const r = evalSpeech(ar, tr, heard); const [cls, label] = speechLabel(r.score);
    let html = `<div class="sres ${cls}"><div class="sres-h"><b>${label}</b><span>${r.score}%</span></div>`;
    if (r.units && premium) {
      html += `<div class="letters" dir="rtl">${r.units.map(u => u.sp ? '<span class="lsp"></span>' : `<span class="lt ${u.st}"><span class="ar">${esc(u.d)}</span><i>${u.st === 'ok' ? '✓' : u.st === 'sub' ? '!' : '×'}</i></span>`).join('')}</div>`;
      const tips = speechTips(r.units);
      if (tips.length) html += tips.map(t => `<p class="tip"><b class="ar">${esc(t.c)}</b> ${esc(t.t)}</p>`).join('');
      if (!(typeof Gem !== 'undefined' && Gem.on())) html += `<p class="fine">Vowel marks can’t be checked from the microphone text — listen and compare.</p>`;
    } else if (r.units) html += `<p class="fine">Letter-by-letter feedback is part of Premium.</p>`;
    if (r.latin) html += `<p class="fine">The microphone wrote Latin letters, so this score compares the sounds roughly.</p>`;
    if (typeof Gem !== 'undefined' && Gem.on() && Gem.last) html += `<button class="btn ghost gfb">${ic('spark')} Detailed feedback</button><div class="gfo"></div>`;
    html += `</div>`;
    resEl.innerHTML = html;
    const gb = $('.gfb', resEl);
    if (gb) gb.onclick = async () => {
      gb.disabled = true; gb.textContent = 'Listening to your recording…';
      try {
        const a = await Gem.assess(ar);
        $('.gfo', resEl).innerHTML = `<div class="sres-h"><b>Teacher’s score</b><span>${+a.score || 0}%</span></div>${a.heard ? `<p class="fine">Heard: <span class="ar">${esc(a.heard)}</span></p>` : ''}<p>${esc(a.summary || '')}</p>${(a.tips || []).map(t => `<p class="tip"><b class="ar">${esc(t.ar || '')}</b> ${esc(t.t || '')}</p>`).join('')}`;
        gb.remove();
      } catch (e) { gb.disabled = false; gb.textContent = 'Try detailed feedback again'; toast(AI.err(e)); }
    };
    if (r.units) recordLetters(r.units);
    stEl.textContent = 'Tap the mic to try again';
    onResult && onResult({ score: r.score, ok: r.score >= 60 });
  };
  btn.onclick = () => {
    if (listening) { Mic.stop(); return; }
    finals = ''; partial = ''; evaluated = false; hEl.textContent = ''; resEl.innerHTML = '';
    Voice.stop();
    Mic.start({
      partial: t => { partial = t; hEl.textContent = (finals + ' ' + partial).trim(); },
      final: t => { finals = (finals + ' ' + t).trim(); partial = ''; hEl.textContent = finals; },
      state: (s, reason) => {
        if (s === 'busy') { listening = false; btn.classList.remove('on'); stEl.textContent = 'Checking what you said…'; return; }
        listening = s === 'listening'; btn.classList.toggle('on', listening);
        stEl.textContent = listening ? 'Listening… tap to stop' : stEl.textContent;
        if (!listening && reason !== 'error' && reason !== 'not_granted') setTimeout(evaluate, 250);
        if (!listening && (reason === 'error' || reason === 'not_granted')) { stEl.textContent = 'The microphone didn’t start'; if (!Mic.ok()) micWidget(host, { ar, tr, onResult, compact }); }
      }
    });
  };
}

/* ---------- word card and word sheet ---------- */
function wordCard(w, { big = true } = {}) {
  const c = SRS.card(w.id); const saved = c && c.sv;
  return `<div class="wcard"><div class="w-top"><span class="pill">${esc(w.pos || 'word')}</span>${w.course === 'saudi' ? '<span class="pill dial">Saudi dialect</span>' : w.course === 'quran' ? '<span class="pill">Qur’anic</span>' : ''}${w.ai ? '<span class="pill aip">AI</span>' : ''}<button class="ib w-save${saved ? ' on' : ''}" data-save="${esc(w.id)}" aria-label="Save word">${ic('bookmark')}</button></div>
  <div class="w-main"><div class="w-ar ar${big ? '' : ' sm'}">${esc(w.ar)}</div>${sayBtn(w.ar, 'lg')}</div>
  ${showTr() ? `<div class="w-tr">${esc(w.tr || romanize(w.ar))}</div>` : ''}<div class="w-en">${esc(w.en)}</div>
  ${w.pl || w.root ? `<div class="w-meta">${w.pl ? `<span>Plural <b class="ar">${esc(w.pl)}</b></span>` : ''}${w.root ? `<span>Root <b class="ar">${esc(w.root)}</b></span>` : ''}</div>` : ''}
  ${w.ex ? `<div class="w-ex"><div class="w-ex-t"><div class="ar">${esc(w.ex)}</div><div class="mute">${esc(w.exEn)}</div></div>${sayBtn(w.ex, 'sm')}</div>` : ''}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-save]'); if (!b) return;
  const id = b.dataset.save; const c = SRS.card(id); const on = !(c && c.sv);
  SRS.save(id, on); Store.save('srs'); b.classList.toggle('on', on); toast(on ? 'Saved to your words' : 'Removed from saved words', 'bookmark');
});
function openWord(id) {
  const w = V[id]; if (!w) return;
  const sh = sheet({ title: 'Word', sub: STATUS_LABEL[SRS.status(id)] });
  sh.body.innerHTML = wordCard(w) + `<div class="sect"><h3>Practise saying it</h3><div class="wmic"></div></div>
   ${w.course === 'fusha' || w.course === 'mine' ? '' : ''}<div class="btnrow"><button class="btn pri" data-a="prac">${ic('target')} Practise this word</button></div>`;
  micWidget($('.wmic', sh.body), { ar: w.ar, tr: w.tr, onResult: speakDone });
  sh.body.querySelector('[data-a="prac"]').onclick = () => practiseWords([id], 'Practise: ' + w.en);
}
function practiseWords(ids, title) {
  const pool = ids.map(id => V[id]).filter(Boolean); if (!pool.length) return;
  const steps = [];
  pool.forEach(w => { steps.push(mcqArEn(w, pool)); steps.push(mcqEnAr(w, pool)); if (Voice.available()) steps.push(listenWord(w, pool)); if (typeable(w)) steps.push({ type: 'type', wid: w.id, skill: 'writing', skippable: 1 }); steps.push({ type: 'speak', ar: w.ar, tr: w.tr, en: w.en, noScore: 1 }); });
  runSession({ title: title || 'Practice', steps: steps.slice(0, 12), cat: 'review', onFinish: (st, sh) => sessionSummary(st, sh, { title: 'Practice complete' }) });
}

/* ---------- word pop-up (tap a word in a text) ---------- */
function wordPop(token, context) {
  document.querySelectorAll('.pop').forEach(p => p.remove());
  const w = lookup(token);
  const el = document.createElement('div'); el.className = 'pop';
  const clean = token.replace(/[،.؟!?,:؛«»"“”()\-—–۝]/g, '');
  el.innerHTML = `<div class="pop-b"><button class="ib pop-x" aria-label="Close">${ic('x')}</button><div class="pop-c"></div></div>`;
  document.body.appendChild(el);
  const body = $('.pop-c', el);
  const close = () => el.remove();
  $('.pop-x', el).onclick = close; el.addEventListener('click', e => { if (e.target === el) close(); });
  if (w) {
    body.innerHTML = `<div class="pop-w"><span class="ar pop-ar">${esc(clean)}</span>${sayBtn(clean)}</div>
     ${w.related || norm(clean) !== norm(w.ar) ? `<div class="mute sm">Base form in your list: <span class="ar">${esc(w.ar)}</span></div>` : ''}
     ${showTr() ? `<div class="w-tr">${esc(w.tr || romanize(w.ar))}</div>` : ''}<div class="pop-en">${esc(w.en)}</div>
     <div class="w-meta">${w.pos ? `<span>${esc(w.pos)}</span>` : ''}${w.root ? `<span>Root <b class="ar">${esc(w.root)}</b></span>` : ''}${w.pl ? `<span>Plural <b class="ar">${esc(w.pl)}</b></span>` : ''}</div>
     ${w.ex ? `<div class="w-ex"><div class="w-ex-t"><div class="ar">${esc(w.ex)}</div><div class="mute">${esc(w.exEn)}</div></div>${sayBtn(w.ex, 'sm')}</div>` : ''}
     <div class="btnrow"><button class="btn ghost sm" data-save="${esc(w.id)}">${ic('bookmark')} Save</button><button class="btn ghost sm pop-open">More</button></div>`;
    $('.pop-open', el).onclick = () => { close(); openWord(w.id); };
  } else {
    body.innerHTML = `<div class="pop-w"><span class="ar pop-ar">${esc(clean)}</span>${sayBtn(clean)}</div>${showTr() ? `<div class="w-tr">${esc(romanize(clean))} <span class="fine">auto</span></div>` : ''}
     <p class="mute">This word isn’t in your word list yet.</p><button class="btn pri sm pop-ai">${ic('spark')} Explain with AI</button><p class="fine q-left"></p>`;
    const left = quota('explain'); $('.q-left', el).textContent = left === Infinity ? '' : left + ' AI explanations left today';
    $('.pop-ai', el).onclick = () => explainWord(clean, context, body);
  }
}
async function explainWord(tok, context, body) {
  if (quota('explain') <= 0) return paywall('explain');
  body.innerHTML = loadingHtml('Asking the AI…');
  try {
    const r = await AI.json(`Explain the Arabic word "${tok}" as it is used in this sentence: "${context}". The learner speaks English.
Return JSON: {"ar":"the word with full harakat","tr":"transliteration","en":"meaning in this sentence","base":"dictionary form with harakat","root":"root letters separated by spaces, or empty","pos":"part of speech","note":"one short line about its form (for example a possessive ending or past tense), or empty","ex":"a short, simple example sentence with harakat","exEn":"its translation","sure":true}
Set "sure" to false if you are not confident.`);
    useQuota('explain');
    if (!r || !hasAr(r.ar) || !r.en) throw { code: 'parse' };
    const w = { id: 'm_' + uid(), ar: String(r.base && hasAr(r.base) ? r.base : r.ar), tr: String(r.tr || ''), en: String(r.en), pos: String(r.pos || ''), root: String(r.root || ''), pl: '', ex: hasAr(r.ex) ? String(r.ex) : '', exEn: String(r.exEn || ''), topic: 'mine', ai: 1 };
    body.innerHTML = `<div class="pop-w"><span class="ar pop-ar">${esc(r.ar)}</span>${sayBtn(r.ar)}</div><div class="w-tr">${esc(r.tr || '')}</div><div class="pop-en">${esc(r.en)}</div>
      ${r.note ? `<p class="mute">${esc(r.note)}</p>` : ''}<div class="w-meta">${r.pos ? `<span>${esc(r.pos)}</span>` : ''}${r.root ? `<span>Root <b class="ar">${esc(r.root)}</b></span>` : ''}${w.ar !== r.ar ? `<span>Base <b class="ar">${esc(w.ar)}</b></span>` : ''}</div>
      ${w.ex ? `<div class="w-ex"><div class="w-ex-t"><div class="ar">${esc(w.ex)}</div><div class="mute">${esc(w.exEn)}</div></div>${sayBtn(w.ex, 'sm')}</div>` : ''}
      <p class="fine">${r.sure === false ? 'The AI isn’t fully sure about this one — double-check it.' : 'Explained by AI.'}</p><button class="btn pri sm add-w">${ic('plus')} Add to my words</button>`;
    $('.add-w', body).onclick = e => { addCustomWord(w); e.target.closest('button').disabled = true; toast('Added to My words', 'bookmark'); };
  } catch (e) { body.innerHTML = `<p class="err">${esc(AI.err(e))}</p>`; }
}
function addCustomWord(w) {
  const word = Object.assign({ id: 'm_' + uid(), pos: '', pl: '', root: '', ex: '', exEn: '', tr: '' }, w);
  if (S.custom.words.some(x => norm(x.ar) === norm(word.ar))) return;
  S.custom.words.push(word); registerCustom(); SRS.save(word.id, true);
  Store.save('custom'); Store.save('srs');
}
function tapText(ar) {
  return `<p class="ar ptext" dir="rtl">${String(ar).split(/(\s+)/).map(t => /^\s+$/.test(t) ? ' ' : /[\u0621-\u064A]/.test(t) ? `<span class="w" data-tok="${esc(t)}">${esc(t)}</span>` : esc(t)).join('')}</p>`;
}
document.addEventListener('click', e => {
  const t = e.target.closest('.w[data-tok]'); if (!t) return;
  const p = t.closest('.ptext'); wordPop(t.dataset.tok, p ? p.textContent.slice(0, 300) : t.dataset.tok);
});

/* ---------- exercise builders ---------- */
function distract(w, pool, key, n = 3) {
  const syn = new Set(SYN.find(g => g.includes(w.id)) || []);
  const enK = x => String(x.en || '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  const same = x => x.course === w.course || (w.course === 'mine' && x.course === 'fusha');
  const seen = new Set([norm(w[key]) + '|' + w[key]]);
  const out = [];
  const add = x => {
    if (!x || x.id === w.id || !x[key] || !same(x) || syn.has(x.id) || enK(x) === enK(w) || norm(x.ar) === norm(w.ar)) return;
    const k = norm(x[key]) + '|' + x[key]; if (seen.has(k)) return;
    seen.add(k); out.push(x[key]);
  };
  shuffle(pool).forEach(x => out.length < n && add(x));
  if (out.length < n) shuffle(Object.values(V).filter(x => x.topic === w.topic)).forEach(x => out.length < n && add(x));
  if (out.length < n) shuffle(Object.values(V)).slice(0, 120).forEach(x => out.length < n && add(x));
  return out;
}
function courseTag(wid) {
  const w = wid && V[wid]; if (!w) return '';
  if (w.course === 'saudi') return '<span class="pill dial tagc">Saudi dialect</span>';
  if (w.course === 'quran') return '<span class="pill tagc">Qur’anic</span>';
  return '';
}
function mkOpts(correct, others) { const all = shuffle([correct, ...others]); return { opts: all, a: all.indexOf(correct) }; }
function mcqArEn(w, pool) { const { opts, a } = mkOpts(w.en, distract(w, pool, 'en')); return { type: 'mcq', prompt: 'What does this mean?', big: w.ar, bigSay: 1, bigTr: w.tr, opts, a, wid: w.id }; }
function mcqEnAr(w, pool) { const { opts, a } = mkOpts(w.ar, distract(w, pool, 'ar')); return { type: 'mcq', prompt: `How do you say “${w.en}”?`, opts, a, optAr: 1, wid: w.id }; }
function listenWord(w, pool) { const { opts, a } = mkOpts(w.ar, distract(w, pool, 'ar', 2)); return { type: 'mcq', prompt: 'What did you hear?', play: w.ar, opts, a, optAr: 1, wid: w.id, skill: 'listening' }; }
function listenSent(s, sents) { const others = shuffle(sents.filter(x => x[0] !== s[0])).slice(0, 2).map(x => x[0]); if (!others.length) return null; const { opts, a } = mkOpts(s[0], others); return { type: 'mcq', prompt: 'What did you hear?', play: s[0], opts, a, optAr: 1, skill: 'listening' }; }
function transSent(s, sents) { const others = shuffle(sents.filter(x => x[1] !== s[1])).slice(0, 2).map(x => x[1]); if (!others.length) return null; const { opts, a } = mkOpts(s[1], others); return { type: 'mcq', prompt: 'What does it mean?', play: s[0], opts, a, skill: 'listening' }; }
function gq(q, skillTag) { const isAr = q.o.filter(hasAr).length >= q.o.length / 2; const { opts, a } = mkOpts(q.o[q.a], q.o.filter((_, i) => i !== q.a)); return { type: 'mcq', prompt: q.q, opts, a, optAr: isAr, why: q.why, skill: skillTag }; }
function buildStep(s, W, skillTag) {
  const toks = tokens(s[0]); if (toks.length < 3 || toks.length > 9) return null;
  const extra = shuffle((W || []).map(w => w.ar).filter(a => !a.includes(' ') && !toks.some(t => norm(t) === norm(a)))).slice(0, 1);
  return { type: 'build', ar: s[0], en: s[1], extra, skill: skillTag || 'word_order' };
}
const typeable = w => w && !/\s/.test(w.ar.trim()) && norm(w.ar).length >= 2 && norm(w.ar).length <= 9;

/* ---------- step renderers ---------- */
const RENDER = {};
RENDER.info = (s, ctx) => {
  ctx.sh.body.innerHTML = `<div class="step">${s.html}</div>`;
  footBtn(ctx, s.btn || 'Continue', () => ctx.next());
};
RENDER.learn = (s, ctx) => {
  const w = V[s.wid]; if (!w) return ctx.next();
  SRS.see(w.id);
  ctx.sh.body.innerHTML = `<div class="step"><div class="eyebrow">New word</div>${wordCard(w)}<div class="sect"><h3>Repeat after me</h3><div class="wmic"></div></div></div>`;
  micWidget($('.wmic', ctx.sh.body), { ar: w.ar, tr: w.tr, compact: 1, onResult: speakDone });
  footBtn(ctx, 'Continue', () => ctx.next());
  if (s.autoplay !== false) setTimeout(() => { if (!ctx.sh.closed) Voice.say(w.ar, $('.say.lg', ctx.sh.body)); }, 350);
};
RENDER.letter = (s, ctx) => {
  const L = LETTERS.find(x => x[0] === s.l); const ch = L[0]; const nj = NONJOIN.includes(ch);
  const forms = [['Alone', ch], ['Start', nj ? ch : ch + 'ـ'], ['Middle', 'ـ' + ch + (nj ? '' : 'ـ')], ['End', 'ـ' + ch]];
  ctx.sh.body.innerHTML = `<div class="step"><div class="eyebrow">New letter</div><div class="lcard"><div class="l-big ar">${ch}</div><div class="l-name"><span class="ar">${L[2]}</span> · ${esc(L[1])} ${sayBtn(L[2])}</div><div class="l-sound"><b>${esc(L[3])}</b> — ${esc(L[4])}</div>
   <div class="forms">${forms.map(([t, f]) => `<div><span class="ar">${f}</span><small>${t}</small></div>`).join('')}</div>
   <div class="w-ex"><div class="w-ex-t"><div class="ar">${L[5]}</div><div class="mute">${esc(L[6])} — ${esc(L[7])}</div></div>${sayBtn(L[5], 'sm')}</div>
   ${TIPS[ch] ? `<p class="tip"><b>Tip</b> ${esc(TIPS[ch])}</p>` : ''}</div></div>`;
  footBtn(ctx, 'Continue', () => ctx.next());
  setTimeout(() => { if (!ctx.sh.closed) Voice.say(L[2]); }, 350);
};
RENDER.mcq = (s, ctx) => {
  const noAudio = s.play && document.body.classList.contains('no-tts');
  ctx.sh.body.innerHTML = `<div class="step">${courseTag(s.wid)}<div class="q-p">${mixed(s.prompt)}</div>
   ${s.big ? `<div class="q-big"><span class="ar">${esc(s.big)}</span>${s.bigSay ? sayBtn(s.big) : ''}</div>${s.bigTr && showTr() && !s.test ? `<div class="q-tr">${esc(s.bigTr)}</div>` : ''}` : ''}
   ${s.play && !noAudio ? `<div class="q-play"><button class="playbig" data-say="${esc(s.play)}" aria-label="Play">${ic('play')}</button><button class="say slowb" data-say="${esc(s.play)}" data-slow="1">Slower</button></div>` : ''}
   ${noAudio ? `<div class="q-big"><span class="ar">${esc(s.play)}</span></div><p class="fine c">Audio isn’t available here, so read it instead.</p>` : ''}
   <div class="opts">${s.opts.map((o, i) => optHtml(o, i, s.optAr)).join('')}</div></div>`;
  let answered = false;
  ctx.sh.body.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (answered) return; answered = true;
    const i = +b.dataset.i, ok = i === s.a;
    if (s.quiet) { b.classList.add('pick'); ctx.done({ ok, given: s.opts[i], correct: s.opts[s.a] }); setTimeout(() => ctx.next(), 380); return; }
    b.classList.add(ok ? 'good' : 'bad'); if (!ok) ctx.sh.body.querySelector(`.opt[data-i="${s.a}"]`).classList.add('good');
    ctx.sh.body.querySelectorAll('.opt').forEach(x => x.disabled = true);
    ctx.done({ ok, given: s.opts[i], correct: s.opts[s.a] });
    const sayIt = s.optAr ? s.opts[s.a] : (s.big || s.play);
    feedback(ctx, { ok, title: ok ? praise() : 'Not quite', detail: (ok ? '' : `Answer: ${mixed(s.opts[s.a])}`) + (s.why ? `<div>${mixed(s.why)}</div>` : '') + (s.play && !noAudio ? `<div class="ar fb-ar">${esc(s.play)}</div>` : '') + (sayIt && hasAr(sayIt) ? `<div>${sayBtn(sayIt, 'sm')}</div>` : '') });
  });
  if (s.play && !noAudio && !s.noAuto) setTimeout(() => { if (!ctx.sh.closed) Voice.say(s.play, $('.playbig', ctx.sh.body)); }, 300);
};
RENDER.tf = (s, ctx) => {
  ctx.sh.body.innerHTML = `<div class="step"><div class="q-p">Listen. Is this statement true?</div><div class="q-play"><button class="playbig" data-say="${esc(s.play)}">${ic('play')}</button><button class="say slowb" data-say="${esc(s.play)}" data-slow="1">Slower</button></div><div class="tf-st">“${esc(s.stmt)}”</div><div class="seg2"><button data-v="1">True</button><button data-v="0">False</button></div></div>`;
  let done = false;
  ctx.sh.body.querySelectorAll('.seg2 button').forEach(b => b.onclick = () => {
    if (done) return; done = true;
    const ok = (b.dataset.v === '1') === s.truth; b.classList.add(ok ? 'good' : 'bad');
    ctx.done({ ok, given: b.textContent, correct: s.truth ? 'True' : 'False' });
    feedback(ctx, { ok, title: ok ? praise() : 'Not quite', detail: `<div class="ar fb-ar">${esc(s.play)}</div><div>${esc(s.en)}</div>` });
  });
  setTimeout(() => { if (!ctx.sh.closed) Voice.say(s.play, $('.playbig', ctx.sh.body)); }, 300);
};
RENDER.match = (s, ctx) => {
  const pairs = s.pairs.map(p => typeof p === 'string' ? { a: V[p].ar, b: V[p].en, wid: p } : p).filter(p => p.a && p.b);
  const L = shuffle(pairs.map((p, i) => ({ t: p.a, i }))), R = shuffle(pairs.map((p, i) => ({ t: p.b, i })));
  ctx.sh.body.innerHTML = `<div class="step"><div class="q-p">${esc(s.prompt || 'Match the pairs')}</div><div class="match"><div class="mcol">${L.map(x => `<button class="mt ar" data-s="L" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="mcol">${R.map(x => `<button class="mt" data-s="R" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div></div>`;
  let sel = null, left = pairs.length, slips = 0; const bad = new Set();
  ctx.sh.body.querySelectorAll('.mt').forEach(b => b.onclick = () => {
    if (b.classList.contains('done')) return;
    if (b.dataset.s === 'L' && pairs[+b.dataset.i].wid) Voice.say(pairs[+b.dataset.i].a);
    if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    const a = sel, ok = a.dataset.i === b.dataset.i; a.classList.remove('sel'); sel = null;
    if (ok) { a.classList.add('done'); b.classList.add('done'); left--; }
    else {
      slips++; [a, b].forEach(x => { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); });
      const li = a.dataset.s === 'L' ? +a.dataset.i : +b.dataset.i; const p = pairs[li];
      if (p.wid && !bad.has(li)) { bad.add(li); SRS.grade(p.wid, 0); }
    }
    if (!left) { ctx.done({ ok: slips === 0 }); feedback(ctx, { ok: slips === 0 ? true : null, title: slips ? `All matched — ${plural(slips, 'slip')}` : 'Perfect match' }); }
  });
};
RENDER.build = (s, ctx) => {
  const target = tokens(s.ar);
  const bank = shuffle([...target.map((t, i) => ({ t, k: 't' + i })), ...(s.extra || []).map((t, j) => ({ t, k: 'x' + j }))]);
  ctx.sh.body.innerHTML = `<div class="step"><div class="q-p">Build this sentence in Arabic</div><div class="q-en">“${esc(s.en)}”</div><div class="ansline" dir="rtl"></div><div class="tiles" dir="rtl">${bank.map(b => `<button class="tile ar" data-k="${b.k}">${esc(b.t)}</button>`).join('')}</div></div>`;
  const line = $('.ansline', ctx.sh.body), tiles = $('.tiles', ctx.sh.body);
  const sync = () => { const go = $('.go', ctx.sh.foot); if (go) go.disabled = !line.children.length; };
  tiles.addEventListener('click', e => { const b = e.target.closest('.tile'); if (!b || b.classList.contains('used')) return; const c = b.cloneNode(true); c.dataset.from = b.dataset.k; line.appendChild(c); b.classList.add('used'); sync(); });
  line.addEventListener('click', e => { const b = e.target.closest('.tile'); if (!b) return; tiles.querySelector(`[data-k="${b.dataset.from}"]`).classList.remove('used'); b.remove(); sync(); });
  footBtn(ctx, 'Check', () => {
    const given = [...line.children].map(x => x.textContent);
    const ok = given.map(norm).join(' ') === target.map(norm).join(' ');
    tiles.querySelectorAll('.tile').forEach(t => t.disabled = true); line.style.pointerEvents = 'none';
    ctx.done({ ok, given: given.join(' '), correct: s.ar });
    feedback(ctx, { ok, title: ok ? praise() : 'Not quite', detail: `<div class="ar fb-ar">${esc(s.ar)} ${sayBtn(s.ar, 'sm')}</div>` });
  });
  sync();
};
RENDER.type = (s, ctx) => {
  const w = s.wid ? V[s.wid] : null; const answer = w ? w.ar : s.answer;
  const prompt = s.prompt || (w ? `Type the Arabic for “${w.en}”` : 'Type it in Arabic');
  ctx.sh.body.innerHTML = `<div class="step">${courseTag(s.wid)}<div class="q-p">${mixed(prompt)}</div>${s.show ? `<div class="q-big"><span class="ar">${esc(s.show)}</span>${sayBtn(s.show)}</div>` : ''}${s.en ? `<div class="q-en">“${esc(s.en)}”</div>` : ''}
   <div class="tin"><input class="ar-in" dir="rtl" lang="ar" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="اُكْتُبْ هُنَا"><button class="ib kbd-t" aria-label="Arabic keyboard">${ic('kbd')}</button></div>${kbdHtml()}
   <div class="hintrow"><button class="lnk hint">Show a hint</button><span class="hint-t mute"></span></div><p class="fine">Vowel marks are optional.</p></div>`;
  const inp = $('.ar-in', ctx.sh.body); bindKbd(ctx.sh.body, inp);
  $('.hint', ctx.sh.body).onclick = () => { const t = w ? (w.tr || romanize(w.ar)) : romanize(answer); $('.hint-t', ctx.sh.body).textContent = t + ' · starts with ' + norm(answer)[0]; };
  const check = () => {
    if (!inp.value.trim()) { inp.focus(); return; }
    const r = compareTyped(inp.value, answer); inp.disabled = true;
    ctx.done({ ok: r.ok, given: inp.value, correct: answer });
    feedback(ctx, { ok: r.ok, title: r.ok ? (r.close ? 'Almost perfect' : praise()) : 'Not quite', detail: `${r.ok && r.close ? 'Check the spelling: ' : 'Answer: '}<span class="ar fb-ar">${esc(answer)}</span> ${sayBtn(answer, 'sm')}` });
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!inp.disabled) check(); } });
  ctx.sh.setFoot(`<div class="frow">${s.skippable ? '<button class="btn ghost skip">Skip</button>' : ''}<button class="btn pri go">Check</button></div>`);
  $('.go', ctx.sh.foot).onclick = check;
  if (s.skippable) $('.skip', ctx.sh.foot).onclick = () => ctx.next();
  setTimeout(() => { try { if (matchMedia('(pointer:fine)').matches) inp.focus(); } catch (e) {} }, 100);
};
RENDER.speak = (s, ctx) => {
  const tr = s.tr || romanize(s.ar);
  ctx.sh.body.innerHTML = `<div class="step"><div class="q-p">${esc(s.prompt || 'Listen, then say it')}</div><div class="q-big say-big"><span class="ar">${esc(s.ar)}</span></div>
   <div class="q-play sm">${sayBtn(s.ar)}<button class="say slowb" data-say="${esc(s.ar)}" data-slow="1">Slower</button></div>
   ${showTr() ? `<div class="q-tr">${esc(tr)}${s.tr ? '' : ' <span class="fine">auto</span>'}</div>` : ''}${s.en ? `<div class="q-en">“${esc(s.en)}”</div>` : ''}<div class="smic"></div></div>`;
  let result = null;
  micWidget($('.smic', ctx.sh.body), { ar: s.ar, tr, onResult: r => {
    result = r; const go = $('.go', ctx.sh.foot); if (go) { go.disabled = false; go.textContent = 'Continue'; }
  } });
  ctx.sh.setFoot(`<div class="frow"><button class="btn ghost skip">Skip</button><button class="btn pri go" disabled>Continue</button></div>`);
  const finish = skip => {
    if (!skip && result) {
      speakDone(result);
      if (!s.noScore && result.ok !== undefined && !result.self) ctx.done({ ok: result.ok });
      s.onResult && s.onResult(result);
    } else if (s.onResult) s.onResult(null);
    ctx.next();
  };
  $('.skip', ctx.sh.foot).onclick = () => finish(true);
  $('.go', ctx.sh.foot).onclick = () => finish(false);
  setTimeout(() => { if (!ctx.sh.closed) Voice.say(s.ar, $('.say', ctx.sh.body)); }, 300);
};
RENDER.read = (s, ctx) => {
  const qs = s.q || [];
  ctx.sh.body.innerHTML = `<div class="step"><div class="eyebrow">Read</div><div class="q-p">Read the text. Tap any word to see what it means.</div><div class="rcard">${tapText(s.ar)}<div class="rbar">${sayBtn(s.ar)}<button class="lnk tgl-tr">Transliteration</button><button class="lnk tgl-en">Translation</button></div><p class="r-tr mute" hidden>${esc(romanize(s.ar))} <span class="fine">auto</span></p><p class="r-en mute" hidden>${esc(s.en || '')}</p></div>
   <div class="tfl">${qs.map((q, i) => `<div class="tfq" data-i="${i}"><p>${esc(q[0])}</p><div class="seg2 sm"><button data-v="1">True</button><button data-v="0">False</button></div></div>`).join('')}</div></div>`;
  $('.tgl-tr', ctx.sh.body).onclick = () => { const p = $('.r-tr', ctx.sh.body); p.hidden = !p.hidden; };
  $('.tgl-en', ctx.sh.body).onclick = () => { const p = $('.r-en', ctx.sh.body); p.hidden = !p.hidden; };
  let left = qs.length;
  const finish = () => { if (s.rid && !S.prog.reads[s.rid]) { S.prog.reads[s.rid] = Date.now(); day().rd++; } footBtn(ctx, 'Continue', () => ctx.next()); };
  ctx.sh.body.querySelectorAll('.tfq').forEach(el => el.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (el.classList.contains('ans')) return; el.classList.add('ans');
    const q = qs[+el.dataset.i]; const ok = (b.dataset.v === '1') === q[1];
    b.classList.add(ok ? 'good' : 'bad'); if (!ok) el.querySelector(`[data-v="${q[1] ? 1 : 0}"]`).classList.add('good');
    ctx.done({ ok, given: b.textContent, correct: q[1] ? 'True' : 'False' });
    if (--left === 0) finish();
  }));
  if (!qs.length) finish();
};

/* ---------- session runner ---------- */
function applyResult(s, r) {
  if (s.noApply) return;
  const ok = !!r.ok;
  if (s.wid && V[s.wid]) { SRS.grade(s.wid, ok ? (r.fast ? 3 : 2) : 0); skill(V[s.wid].topic, ok); }
  if (s.skill) skill(s.skill, ok);
  if (s.skills) s.skills.forEach(t => skill(t, ok));
  if (!ok) logMistake({ k: s.skill || (s.wid && V[s.wid] ? V[s.wid].topic : ''), q: s.prompt + (s.big ? ' ' + s.big : '') + (s.play ? ' (audio) ' + s.play : '') + (s.en && s.type === 'build' ? ' ' + s.en : ''), a: r.given || '', c: r.correct || '', st: replayable(s) });
  if (ok) addXP(s.test ? 3 : 2);
}
function replayable(s) {
  if (s.type !== 'mcq') return null;
  const o = { type: 'mcq', prompt: s.prompt, opts: s.opts, a: s.a, optAr: s.optAr, why: s.why, skill: s.skill, wid: s.wid };
  if (s.big) o.big = s.big; if (s.play) o.play = s.play; if (s.bigSay) o.bigSay = 1;
  return o;
}
function runSession(o) {
  const sh = sheet({ title: o.title || '', sub: o.sub || '', back: false, cls: 'sess' });
  const st = { i: 0, steps: o.steps.filter(Boolean), res: [], requeued: new Set(), done: false, t0: Date.now(), o };
  sh.st = st;
  Act.set(o.cat || 'study');
  sh.beforeClose = async () => {
    if (st.done || (st.i === 0 && !st.res.length)) return true;
    return ask({ title: 'Leave now?', body: o.leaveMsg || 'You’ll lose your place in this session, but answers so far still count towards your reviews.', ok: 'Leave', cancel: 'Keep going', danger: true });
  };
  sh.onClose = () => { Act.stop(); Voice.stop(); Store.save('prog'); Store.save('srs'); checkAch(); o.onClose && o.onClose(); };
  const ctx = { sh, st, next() { st.i++; show(); }, done(r) { record(st.steps[st.i], r); } };
  function show() {
    if (sh.closed) return;
    let s = st.steps[st.i];
    if (!s && o.gen) { const more = o.gen(st); if (more && more.length) { st.steps.push(...more.filter(Boolean)); s = st.steps[st.i]; } }
    if (!s) return finish();
    sh.progress(o.gen ? (o.genProgress ? o.genProgress(st) : null) : st.i / st.steps.length);
    sh.setFoot(''); sh.body.innerHTML = ''; sh.scroller.scrollTop = 0;
    document.querySelectorAll('.pop').forEach(p => p.remove());
    try { RENDER[s.type](s, ctx); }
    catch (e) { console.error('Step failed', s, e); st.i++; setTimeout(show, 0); }
  }
  function record(s, r) {
    if (!s || !r) return;
    if (r.ok === true || r.ok === false) {
      if (!s.noScore) st.res.push({ s, ok: r.ok, test: !!s.test });
      applyResult(s, r);
      s.onResult && s.type !== 'speak' && s.onResult(r);
    }
    if (r.ok === false && !s.test && s.retry !== false && !s.again && o.requeue !== false && s.type !== 'read' && !st.requeued.has(s)) {
      st.requeued.add(s);
      const copy = Object.assign({}, s, { again: 1, opts: s.opts ? shuffle(s.opts) : undefined });
      if (copy.opts) copy.a = copy.opts.indexOf(s.opts[s.a]);
      let at = st.steps.findIndex((x, k) => k > st.i && x.test); if (at < 0) at = st.steps.length;
      st.steps.splice(Math.max(st.i + 1, Math.min(at, st.i + 3)), 0, copy);
    }
  }
  function finish() { st.done = true; sh.progress(1); Act.ping(); if (o.onFinish) o.onFinish(st, sh); else sh.close(); }
  show();
  return sh;
}
document.addEventListener('keydown', e => {
  const top = Sheets[Sheets.length - 1]; if (!top || !top.el.classList.contains('sess') || $('.modal') || $('.pop')) return;
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (/^[1-9]$/.test(e.key)) { const b = top.body.querySelector(`.opt[data-i="${+e.key - 1}"]:not([disabled])`); if (b) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Enter') { const b = top.foot.querySelector('.go:not([disabled])'); if (b && !top.footer.hidden && document.activeElement !== b) { e.preventDefault(); b.click(); } }
});
function sessionSummary(st, sh, { title = 'Session complete', extra = '', onAgain } = {}) {
  const scored = st.res; const ok = scored.filter(r => r.ok).length;
  const pct = scored.length ? Math.round(100 * ok / scored.length) : 100;
  const wrongW = [...new Set(st.res.filter(r => !r.ok && r.s.wid).map(r => r.s.wid))].filter(id => V[id]);
  sh.title(title, ''); sh.progress(null);
  sh.body.innerHTML = `<div class="done-c"><div class="ring big" style="--p:${pct}"><b>${pct}%</b><small>accuracy</small></div><h2>${esc(title)}</h2><p class="mute">${ok} of ${scored.length} correct</p>${extra}
   ${wrongW.length ? `<div class="sect"><h3>Words to review</h3><div class="chips">${wrongW.map(id => `<button class="chip ar" data-w="${esc(id)}">${esc(V[id].ar)} <small>${esc(V[id].en)}</small></button>`).join('')}</div><p class="fine">These will come back sooner in your reviews.</p></div>` : ''}</div>`;
  sh.body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => openWord(b.dataset.w));
  sh.setFoot(`<div class="frow">${onAgain ? '<button class="btn ghost again">Again</button>' : ''}<button class="btn pri go">Done</button></div>`);
  $('.go', sh.foot).onclick = () => sh.close();
  if (onAgain) $('.again', sh.foot).onclick = () => { sh.close(); onAgain(); };
  Store.save('prog'); Store.save('srs'); checkAch();
}

/* ---------- lessons ---------- */
function wordsOf(L) {
  if (L.ai) { const g = S.gen[L.id]; return g && g.lesson ? g.lesson.words.map((_, i) => genWid(L.id, i)).filter(id => V[id]) : []; }
  return (L.w || '').split(/\s+/).filter(id => V[id]);
}
function sentsOf(L) { return L.ai ? (((S.gen[L.id] || {}).lesson || {}).sents || []) : (L.s || []); }
function readOf(L) { return L.ai ? ((S.gen[L.id] || {}).lesson || {}).read : L.r; }
function gramOf(L) {
  if (L.ai) {
    const g = (S.gen[L.id] || {}).lesson; const G = L.g ? GRAM[L.g] : null; const q = (g && g.gq) || [];
    if (G) return Object.assign({}, G, { q });
    return q.length ? { t: 'Check your understanding', body: [], ex: [], q } : null;
  }
  return L.g ? GRAM[L.g] : (L.n || null);
}
function warmup(L) {
  const steps = [];
  const due = SRS.due().filter(id => V[id] && V[id].course === L.course).slice(0, 2);
  due.forEach(id => { const w = V[id]; steps.push(Object.assign(mcqArEn(w, wordsOf(L).map(x => V[x])), { warm: 1 })); });
  const lvOk = g => g.lv === 'b' || (g.lv === 'i' && L.level >= 2) || (g.lv === 'a' && L.level >= 5);
  const weakG = L.course === 'fusha' ? weakAreas().filter(w => GRAM[w.k] && lvOk(GRAM[w.k]) && w.acc < 0.7 && GRAM[w.k].q && GRAM[w.k].q.length) : [];
  if (weakG.length) { const k = weakG[0].k; steps.push(Object.assign(gq(pick(GRAM[k].q), k), { warm: 1 })); }
  if (!steps.length) return [];
  return [{ type: 'info', html: `<div class="eyebrow">Warm-up</div><h2>Quick review first</h2><p class="mute">${plural(steps.length, 'question')} on things you’ve found tricky. It keeps them fresh.</p>`, btn: 'Start' }, ...steps];
}
function lessonIntro(L, W) {
  const G = gramOf(L); const R = readOf(L);
  const bits = [W.length ? plural(W.length, 'new word') : '', G && G.t ? (L.n && !L.g ? 'Note: ' : 'Grammar: ') + G.t : '', R ? 'A short reading' : '', 'Speaking', 'Mini test'].filter(Boolean);
  return `<div class="eyebrow">${esc(courseById(L.course).short)} · Level ${L.level} · ${esc(L.unitT)}</div><h2>${esc(L.t)}</h2>
   ${L.course === 'saudi' ? '<p class="note dial">This lesson is Saudi dialect — everyday spoken Arabic, not Fusha.</p>' : ''}
   ${L.ai ? '<p class="note aip">This lesson was written by AI from a checked outline and grammar note. If something looks wrong, flag it from the lesson menu.</p>' : ''}
   ${L.quran ? '<p class="note">Meanings here are plain-language glosses to help you understand, not a formal translation. The audio is a reading voice, not a recitation.</p>' : ''}
   <ul class="ticks">${bits.map(b => `<li>${ic('check')}${mixed(b)}</li>`).join('')}</ul>`;
}
function buildLessonSteps(L) {
  if (L.kind === 'script') return scriptSteps(L);
  if (L.kind === 'signs') return signSteps(L);
  const W = wordsOf(L).map(id => V[id]); const sents = sentsOf(L); const G = gramOf(L); const R = readOf(L);
  const k = L.k;
  const steps = [{ type: 'info', html: lessonIntro(L, W), btn: 'Start lesson' }, ...warmup(L)];
  W.forEach(w => steps.push({ type: 'learn', wid: w.id }));
  if (W.length >= 3) steps.push({ type: 'match', pairs: shuffle(W).slice(0, 5).map(w => w.id), skill: k });
  shuffle(W).slice(0, 2).forEach(w => steps.push(mcqArEn(w, W)));
  shuffle(W).slice(0, 2).forEach(w => steps.push(mcqEnAr(w, W)));
  if (G) {
    steps.push({ type: 'info', html: gramCard(G, { label: L.n && !L.g ? 'Note' : 'Grammar' }) + (L.ai && G.q && G.q.length ? '<p class="fine">Practice questions in this lesson were written by AI.</p>' : '') });
    (G.q || []).slice(0, 3).forEach(q => steps.push(gq(q, L.g || k)));
  }
  if (Voice.available() || !document.body.classList.contains('no-tts')) {
    const ls = shuffle(sents).slice(0, 2);
    ls.forEach((s, i) => steps.push(i === 0 ? listenSent(s, sents) : transSent(s, sents)));
    const lw = shuffle(W)[0]; if (lw) steps.push(listenWord(lw, W));
  }
  shuffle(sents).map(s => buildStep(s, W, 'word_order')).filter(Boolean).slice(0, 2).forEach(s => steps.push(s));
  if (R) steps.push({ type: 'read', ar: R.ar, en: R.en, q: R.q, skill: 'reading', retry: false, rid: L.ai ? null : 'r:' + L.id });
  const sp = sents[0] || (W[0] && [W[0].ar, W[0].en]);
  if (sp) steps.push({ type: 'speak', ar: sp[0], en: sp[1], noScore: 1 });
  const tw = W.find(typeable); if (tw && !L.quran) steps.push({ type: 'type', wid: tw.id, skill: 'writing', skippable: 1 });
  steps.push({ type: 'info', html: `<div class="eyebrow">Almost done</div><h2>Mini test</h2><p class="mute">Five quick questions to check what you learned. No hints this time.</p>`, btn: 'Start test' });
  const T = [];
  shuffle(W).slice(0, 2).forEach(w => T.push(mcqArEn(w, W)));
  const w3 = shuffle(W)[0]; if (w3) T.push(mcqEnAr(w3, W));
  const ts = pick(sents); if (ts) T.push((Voice.available() ? listenSent(ts, sents) : null) || transSent(ts, sents) || buildStep(ts, W));
  if (G && G.q && G.q.length) T.push(gq(pick(G.q), L.g || k)); else { const b = buildStep(pick(sents) || ['', ''], W); if (b) T.push(b); }
  T.filter(Boolean).forEach(s => { s.test = 1; s.bigTr = null; steps.push(s); });
  return steps.filter(Boolean);
}
function letterOpts(ch, group) {
  const L = LETTERS.find(x => x[0] === ch);
  const others = shuffle(LETTERS.filter(x => x[0] !== ch && (group.includes(x[0]) || Math.random() < 0.3))).slice(0, 3);
  return mkOpts(L[1] + ' (' + L[3] + ')', others.map(x => x[1] + ' (' + x[3] + ')'));
}
function scriptSteps(L) {
  const group = [...L.letters]; const Ls = group.map(ch => LETTERS.find(x => x[0] === ch));
  const steps = [{ type: 'info', html: `<div class="eyebrow">The Arabic script · ${L.id.slice(-1)} of 6</div><h2>${esc(L.t)}</h2><p class="ar intro-letters" dir="rtl">${group.join(' ')}</p><p>Arabic is written right to left. Most letters join to the next one and change shape slightly depending on where they sit in a word.</p><ul class="ticks">${['Learn ' + plural(group.length, 'letter'), 'Hear each sound', 'Read real words', 'Mini test'].map(b => `<li>${ic('check')}${esc(b)}</li>`).join('')}</ul>`, btn: 'Start' }];
  if (L.harakat) steps.push({ type: 'info', html: gramCard({ t: 'Short vowels (ḥarakāt)', body: ['Short vowels are small marks above or below a letter. Fatḥa ( َ ) = a, kasra ( ِ ) = i, ḍamma ( ُ ) = u.', 'Beginner texts and the Qur’an show these marks; most adult texts leave them out — you’ll learn to fill them in.'], ex: [['بَ', 'ba'], ['بِ', 'bi'], ['بُ', 'bu'], ['تَ تِ تُ', 'ta ti tu']] }, { label: 'Vowels' }) });
  Ls.forEach(l => steps.push({ type: 'letter', l: l[0] }));
  steps.push({ type: 'match', prompt: 'Match each letter to its name', pairs: Ls.slice(0, 6).map(l => ({ a: l[0], b: l[1] })), skill: 'script' });
  shuffle(Ls).slice(0, 4).forEach(l => { const { opts, a } = letterOpts(l[0], group); steps.push({ type: 'mcq', prompt: 'Which letter is this?', big: l[0], opts, a, skill: 'script' }); });
  const startsQ = l => { const o = mkOpts(l[5], shuffle(LETTERS.filter(x => x[0] !== l[0] && norm(x[5])[0] !== norm(l[0]))).slice(0, 3).map(x => x[5])); return { type: 'mcq', prompt: `Which word starts with ${l[0]}?`, opts: o.opts, a: o.a, optAr: 1, skill: 'script' }; };
  const startable = Ls.filter(l => norm(l[5])[0] === l[0]);
  shuffle(startable).slice(0, 3).forEach(l => steps.push(startsQ(l)));
  if (!document.body.classList.contains('no-tts')) shuffle(Ls).slice(0, 2).forEach(l => { const o = mkOpts(l[5], shuffle(Ls.filter(x => x !== l)).slice(0, 2).map(x => x[5])); steps.push({ type: 'mcq', prompt: 'Which word did you hear?', play: l[5], opts: o.opts, a: o.a, optAr: 1, skill: 'script' }); });
  const syl = Ls.filter(l => l[0] !== 'ا');
  shuffle(syl).slice(0, 3).forEach(l => {
    const h = pick(HARAKAT); const snd = RMAP[l[0]] || ''; const right = snd + h[1];
    const others = HARAKAT.filter(x => x !== h).map(x => snd + x[1]);
    const other = pick(syl.filter(x => x !== l)); if (other) others.push((RMAP[other[0]] || '') + h[1]);
    const o = mkOpts(right, [...new Set(others)].filter(x => x && x !== right).slice(0, 3));
    steps.push({ type: 'mcq', prompt: 'How do you read this?', big: l[0] + h[0], bigSay: 1, opts: o.opts, a: o.a, skill: 'script' });
  });
  steps.push({ type: 'speak', ar: Ls[0][5], tr: Ls[0][6], en: Ls[0][7], noScore: 1 });
  steps.push({ type: 'info', html: `<div class="eyebrow">Almost done</div><h2>Mini test</h2><p class="mute">Five questions on these letters.</p>`, btn: 'Start test' });
  const T = [];
  shuffle(Ls).slice(0, 3).forEach(l => { const { opts, a } = letterOpts(l[0], group); T.push({ type: 'mcq', prompt: 'Which letter is this?', big: l[0], opts, a, skill: 'script' }); });
  shuffle(startable).slice(0, 2).forEach(l => T.push(startsQ(l)));
  T.forEach(s => { s.test = 1; steps.push(s); });
  return steps;
}
function signSteps(L) {
  const steps = [{ type: 'info', html: `<div class="eyebrow">The Arabic script · 6 of 6</div><h2>${esc(L.t)}</h2><p>You know the letters. Now learn the signs that complete them, so you can read any fully vowelled word.</p>`, btn: 'Start' }];
  SIGN_NOTES.forEach(n => steps.push({ type: 'info', html: gramCard(n, { label: 'Reading signs' }) }));
  const items = shuffle(SIGN_ITEMS);
  const mk = it => { const o = mkOpts(it[1], it[2]); return { type: 'mcq', prompt: 'How do you read this?', big: it[0], bigSay: 1, opts: o.opts, a: o.a, skill: 'script' }; };
  items.slice(0, 6).forEach(it => steps.push(mk(it)));
  steps.push({ type: 'speak', ar: 'مُحَمَّدٌ', tr: 'muḥammadun', noScore: 1 });
  steps.push({ type: 'info', html: `<div class="eyebrow">Almost done</div><h2>Mini test</h2>`, btn: 'Start test' });
  items.slice(6).forEach(it => { const s = mk(it); s.test = 1; steps.push(s); });
  return steps;
}
async function openLesson(id) {
  const L = LMAP[id]; if (!L) return;
  const st = lessonState(L);
  if (st === 'premium') return paywall('lesson');
  if (st === 'locked') {
    const ok = await ask({ title: 'Skip ahead?', body: 'This lesson unlocks when you finish the one before it. You can still try it now.', ok: 'Open anyway', cancel: 'Not now' });
    if (!ok) return;
  }
  if (L.ai && !(S.gen[L.id] && S.gen[L.id].lesson)) { const g = await ensureGen(L); if (!g) return; }
  const steps = buildLessonSteps(L);
  const sh = runSession({ title: L.t, sub: courseById(L.course).short + ' · Level ' + L.level, steps, cat: 'study', onFinish: (s, h) => finishLesson(L, s, h) });
  if (L.ai) { sh.actions.innerHTML = `<button class="ib" aria-label="Flag a problem">${ic('flag')}</button>`; sh.actions.firstChild.onclick = () => flagGen(L.id); }
}
function finishLesson(L, st, sh) {
  const prac = st.res.filter(r => !r.test), test = st.res.filter(r => r.test);
  const pa = prac.length ? prac.filter(r => r.ok).length / prac.length : 1;
  const ta = test.length ? test.filter(r => r.ok).length / test.length : pa;
  const score = Math.round(100 * (0.6 * ta + 0.4 * pa));
  const prev = S.prog.lessons[L.id] || {};
  const firstTime = !prev.t;
  const xp = (firstTime ? 15 : 8) + Math.round(score / 10) + (score === 100 ? 10 : 0);
  addXP(xp);
  S.prog.lessons[L.id] = { s: score, b: Math.max(prev.b || 0, score), t: Date.now(), n: (prev.n || 0) + 1 };
  day().l++;
  Store.save('prog'); Store.save('srs'); checkAch();
  const wrong = st.res.filter(r => !r.ok);
  const wrongW = [...new Set(wrong.filter(r => r.s.wid).map(r => r.s.wid))].filter(id => V[id]);
  const wrongSk = [...new Set(wrong.map(r => r.s.skill).filter(k => k && TAGS[k] && !['listening', 'reading', 'writing', 'word_order'].includes(k)))];
  const replay = wrong.map(r => replayable(r.s)).filter(Boolean);
  const next = nextLesson(L.course);
  const msg = score >= 90 ? 'Excellent work.' : score >= 70 ? 'Good job — a little review will lock it in.' : 'You finished it. Review the items below and try the test again soon.';
  sh.title('Lesson complete', L.t); sh.progress(null);
  sh.body.innerHTML = `<div class="done-c"><div class="ring big" style="--p:${score}"><b>${score}%</b><small>score</small></div><h2>${esc(L.t)}</h2><p class="mute">${esc(msg)}</p>
   <div class="kpis"><div><b>+${xp}</b><small>XP</small></div><div><b>${Math.round(ta * 100)}%</b><small>mini test</small></div><div><b>${streak()}</b><small>day streak</small></div></div>
   ${wrongW.length ? `<div class="sect"><h3>Words to review</h3><div class="chips">${wrongW.map(id => `<button class="chip" data-w="${esc(id)}"><span class="ar">${esc(V[id].ar)}</span> <small>${esc(V[id].en)}</small></button>`).join('')}</div></div>` : ''}
   ${wrongSk.length ? `<div class="sect"><h3>To practise</h3><div class="chips">${wrongSk.map(k => `<span class="chip">${esc(TAGS[k])}</span>`).join('')}</div><p class="fine">These come back in your warm-ups and reviews.</p></div>` : ''}
   ${!wrongW.length && !wrongSk.length ? '<p class="okmsg">Nothing to review from this lesson.</p>' : ''}</div>`;
  sh.body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => openWord(b.dataset.w));
  const nextPrem = next && next.prem && !Prem.on();
  sh.setFoot(`<div class="frow">${replay.length ? '<button class="btn ghost rv">Review mistakes</button>' : ''}${next ? `<button class="btn pri nx">${nextPrem ? ic('crown') + ' Next (Premium)' : 'Next lesson'}</button>` : '<button class="btn pri dn">Done</button>'}</div>`);
  if (replay.length) $('.rv', sh.foot).onclick = () => { sh.close(); runSession({ title: 'Review mistakes', steps: shuffle(replay).map(s => Object.assign({}, s)), cat: 'review', onFinish: (s2, h2) => sessionSummary(s2, h2, { title: 'Mistakes reviewed' }) }); };
  if (next) $('.nx', sh.foot).onclick = () => { sh.close(); openLesson(next.id); };
  else $('.dn', sh.foot).onclick = () => sh.close();
}

/* ---------- AI-built lessons ---------- */
function knownSample(n = 40) { return Object.keys(S.srs.c).filter(id => V[id] && S.srs.c[id].n).slice(-n).map(id => V[id].ar).join('، ') || 'very few'; }
function genPrompt(L) {
  const c = courseById(L.course); const G = L.g ? GRAM[L.g] : null;
  const variety = L.course === 'saudi'
    ? 'Everyday Saudi Arabic dialect (NOT Fusha). Write it the way Saudis write messages, adding vowel marks on most words to help a learner read. Use common Saudi words such as أَبْغَى، وِين، وِشْ، زَيْن.'
    : L.course === 'quran'
      ? 'Qur’anic vocabulary taught through Modern Standard Arabic. NEVER write out Qur’an verses or parts of verses. Use single Qur’anic words, and simple MSA example sentences of your own, with full vowel marks. In "en" you may add where a word appears, for example (Al-Baqarah 2:43).'
      : 'Modern Standard Arabic (Fusha) with FULL vowel marks (harakat) on every word, including case endings.';
  return `You are an expert Arabic teacher writing ONE lesson of a course for English speakers.
Course: ${c.name}. Level ${L.level} (${LEVELS[L.level] || ''}). Unit: ${L.unitT}. Lesson: ${L.t}.
Focus: ${L.brief}
${G ? `Grammar reference — already checked; follow it and never contradict it:\n${G.t}: ${G.body.join(' ')}\n` : ''}Language variety: ${variety}
The learner already knows words like: ${knownSample()}.
Return one JSON object with exactly these keys:
"words": 7 objects {"ar":"","tr":"","en":"","pos":"noun|verb|adjective|adverb|phrase|particle|pronoun|preposition","pl":"plural with vowel marks, or empty","root":"root letters separated by spaces, or empty","ex":"a short example sentence with vowel marks","exEn":"its translation"} — new, useful words for this lesson;
"sents": 4 pairs ["Arabic sentence","English translation"], 3–8 words each, using the lesson words and focus, without dialogue dashes;
"gq": 3 multiple-choice questions {"q":"question in English (it may quote Arabic)","o":["option","option","option","option"],"a":index of the correct option,"why":"one-line explanation"} testing the focus, with exactly one correct option;
"read": {"ar":"a 50–100 word text that uses the lesson","en":"its translation","q":[["statement in English", true or false], ...3 statements about the text]}.
Rules: the Arabic must be correct and natural. Transliteration uses ā ī ū ḥ ʿ ʾ ṣ ḍ ṭ ẓ kh sh th dh gh. Only include content you are confident is correct. No markdown.`;
}
function validLesson(x) {
  if (!x || !Array.isArray(x.words)) return null;
  const words = x.words.filter(w => w && hasAr(w.ar) && w.en).slice(0, 9).map(w => ({ ar: String(w.ar).trim(), tr: String(w.tr || ''), en: String(w.en), pos: String(w.pos || ''), pl: hasAr(w.pl) ? String(w.pl) : '', root: hasAr(w.root) ? String(w.root) : '', ex: hasAr(w.ex) ? String(w.ex) : '', exEn: String(w.exEn || '') }));
  const sents = (x.sents || []).filter(s => Array.isArray(s) && hasAr(s[0]) && s[1]).map(s => [String(s[0]).replace(/^[—–-]\s*/, ''), String(s[1])]).slice(0, 6);
  const gqs = (x.gq || []).filter(q => q && q.q && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(+q.a) && +q.a >= 0 && +q.a < q.o.length).map(q => ({ q: String(q.q), o: q.o.map(String), a: +q.a, why: String(q.why || '') })).slice(0, 4);
  let read = null;
  if (x.read && hasAr(x.read.ar)) read = { ar: String(x.read.ar), en: String(x.read.en || ''), q: (x.read.q || []).filter(q => Array.isArray(q) && q[0] && typeof q[1] === 'boolean').map(q => [String(q[0]), q[1]]).slice(0, 4) };
  if (words.length < 4 || sents.length < 2) return null;
  return { words, sents, gq: gqs, read };
}
async function ensureGen(L) {
  if (S.gen[L.id] && S.gen[L.id].lesson) return S.gen[L.id];
  // Built on another device but not downloaded yet? Fetch it rather than writing a new one.
  if ((S.custom.gens || []).includes(L.id) && Store.coll) { try { await withTimeout(Store.loadGens(), 8000); } catch (e) {} if (S.gen[L.id] && S.gen[L.id].lesson) return S.gen[L.id]; }
  if (!Prem.on()) { paywall('lesson'); return null; }
  const sh = sheet({ title: L.t, sub: 'Building your lesson', back: false });
  sh.body.innerHTML = loadingHtml('Writing your lesson…', 'The AI is building this lesson from a checked outline and grammar note. This usually takes 20–40 seconds.');
  let cancelled = false; sh.onClose = () => { cancelled = true; };
  try {
    let lesson = null;
    const r = await AI.json(genPrompt(L), { modelTier: 'complex' });
    lesson = validLesson(r);
    if (!lesson) throw { code: 'invalid' };
    if (cancelled) return null;
    S.gen[L.id] = { lesson, t: Date.now(), status: 'new', note: '' };
    if (!S.custom.gens.includes(L.id)) S.custom.gens.push(L.id);
    markLive(S.custom, L.id);
    registerGen(L.id); Store.saveGen(L.id); Store.save('custom');
    sh.close();
    return S.gen[L.id];
  } catch (e) {
    if (cancelled) return null;
    sh.body.innerHTML = `<div class="loading"><h3>Couldn’t build this lesson</h3><p class="err">${esc(AI.err(e))}</p><button class="btn pri again">Try again</button></div>`;
    $('.again', sh.body).onclick = () => { sh.close(); openLesson(L.id); };
    return null;
  }
}
async function flagGen(id) {
  const g = S.gen[id]; if (!g) return;
  const ok = await ask({ title: 'Flag this lesson?', body: 'It will be marked for review in your Content studio, where you can regenerate or delete it.', ok: 'Flag it', cancel: 'Cancel' });
  if (!ok) return;
  g.status = 'flag'; Store.saveGen(id); toast('Flagged for review', 'flag');
}

/* ---------- placement test ---------- */
function openPlacement(opts = {}) {
  const p = S.profile || {};
  let cur = { complete: 1, beginner: 2, intermediate: 3, advanced: 5 }[p.selfLevel] || 1;
  if (p.read === 'no') cur = 1;
  const used = new Set(); const hist = []; const MAX = 14;
  let speakAsked = 0;
  const mkStep = (it) => {
    const onResult = r => {
      const ok = r && (r.ok === true);
      if (it.s === 'speaking') { hist.push({ it, ok: r ? (r.self ? r.self === 'good' : !!r.ok) : false, self: !!(r && r.self), skip: !r }); return; }
      hist.push({ it, ok });
      cur = ok ? Math.min(6, cur + 1) : Math.max(1, cur - 1);
    };
    if (it.speak) return { type: 'speak', prompt: 'Listen, then say it', ar: it.speak, tr: it.tr, en: it.en, noScore: 1, onResult };
    const { opts, a } = mkOpts(it.o[it.a], it.o.filter((_, i) => i !== it.a));
    return { type: 'mcq', prompt: it.q, big: it.big, play: it.play, opts, a, optAr: !!it.ar, quiet: 1, skill: null, noScore: 1, noApply: 1, retry: false, onResult };
  };
  const pickItem = () => {
    for (const dd of [cur, cur + 1, cur - 1, cur + 2, cur - 2]) {
      if (dd < 1 || dd > 6) continue;
      let cands = PLACEMENT.map((it, i) => [it, i]).filter(([it, i]) => it.d === dd && !used.has(i));
      if (speakAsked >= 2 || hist.length < 3) cands = cands.filter(([it]) => it.s !== 'speaking');
      if (document.body.classList.contains('no-tts')) cands = cands.filter(([it]) => !it.play);
      if (!cands.length) continue;
      const counts = s => hist.filter(h => h.it.s === s).length;
      cands.sort((x, y) => counts(x[0].s) - counts(y[0].s) || Math.random() - 0.5);
      const [it, i] = cands[0]; used.add(i); if (it.s === 'speaking') speakAsked++;
      return it;
    }
    return null;
  };
  const scored = () => hist.filter(h => h.it.s !== 'speaking');
  const stop = () => {
    const sc = scored();
    if (sc.length >= MAX) return true;
    if (sc.length >= 8) { const l4 = sc.slice(-4); if (l4.every(h => h.ok && h.it.d === 6)) return true; if (l4.every(h => !h.ok && h.it.d === 1)) return true; }
    return false;
  };
  runSession({
    title: 'Placement test', sub: 'About 5 minutes', cat: 'study', requeue: false,
    leaveMsg: 'Your placement test won’t be saved.',
    steps: [{ type: 'info', html: `<div class="eyebrow">Placement test</div><h2>Let’s find your level</h2><p>Questions get harder when you answer correctly and easier when you don’t. It covers the alphabet, vocabulary, reading, grammar, listening and speaking.</p><p class="mute">Don’t guess wildly — if you don’t know, pick your best answer and move on. It takes about 5 minutes.</p>`, btn: 'Begin' }],
    gen: () => { if (stop()) return null; const it = pickItem(); return it ? [mkStep(it)] : null; },
    genProgress: () => Math.min(1, scored().length / MAX),
    onFinish: (st, sh) => placementResults(hist, sh, opts)
  });
}
function placementResults(hist, sh, opts) {
  const sc = hist.filter(h => h.it.s !== 'speaking');
  const last = sc.slice(-6);
  const est = last.length ? last.reduce((a, h) => a + (h.ok ? h.it.d : h.it.d - 1), 0) / last.length : 1;
  const level = clamp(Math.round(est), 1, 6);
  const groups = { Vocabulary: ['vocab'], Grammar: ['grammar', 'translation'], Reading: ['reading', 'alphabet'], Listening: ['listening'], Speaking: ['speaking'] };
  const skills = {};
  for (const [name, ss] of Object.entries(groups)) {
    const hs = hist.filter(h => ss.includes(h.it.s));
    if (!hs.length || hs.every(h => h.skip)) { skills[name] = { lv: null }; continue; }
    const okD = hs.filter(h => h.ok).map(h => h.it.d);
    skills[name] = { lv: okD.length ? Math.max(...okD) : 1, self: hs.some(h => h.self) };
  }
  const alphaOk = hist.some(h => h.it.s === 'alphabet' && h.ok) || level >= 2;
  const first = courseLessons('fusha');
  let start = level === 1 ? (alphaOk ? 'f1-2-1' : 'f1-1-1') : (first.find(l => l.level === level) || first[0]).id;
  const startL = LMAP[start];
  const needPrem = startL.prem && !Prem.on();
  const fallback = needPrem ? first.filter(l => !l.prem).slice(-1)[0] : null;
  sh.title('Your results', ''); sh.progress(null);
  sh.body.innerHTML = `<div class="done-c"><div class="lvl-badge"><small>Your level</small><b>${level}</b><span>${esc(LEVELS[level])}</span></div>
   <div class="sect"><h3>Skill by skill</h3><div class="bars">${Object.entries(skills).map(([n, v]) => `<div class="bar-r"><span>${n}</span><div class="bar"><i style="width:${v.lv ? v.lv / 6 * 100 : 0}%"></i></div><b>${v.lv ? 'Level ' + v.lv : 'Not tested'}${v.self ? ' · self-checked' : ''}</b></div>`).join('')}</div></div>
   <div class="sect"><h3>Your learning path</h3><p>You’ll start at <b>${esc(startL.t)}</b> (Level ${startL.level}). Earlier lessons are marked as tested out — you can still open any of them.</p>
   ${needPrem ? `<p class="note">Level ${level} lessons are part of Premium. You can turn Premium on in test mode, or keep going with the last free lesson: <b>${esc(fallback.t)}</b>.</p>` : ''}</div></div>`;
  const apply = sid => {
    S.prog.tested = {};
    for (const l of first) { if (l.id === sid) break; S.prog.tested[l.id] = 1; wordsOf(l).forEach(id => { if (!S.srs.c[id]) SRS.known(id); }); }
    Object.assign(S.profile, { placed: Date.now(), level, skillLevels: Object.fromEntries(Object.entries(skills).map(([k, v]) => [k, v.lv])), startAt: sid });
    addXP(20);
    Store.save('profile'); Store.save('prog'); Store.save('srs'); checkAch();
  };
  sh.setFoot(needPrem ? `<div class="frow"><button class="btn ghost fb2">Start with free lessons</button><button class="btn pri pr">See Premium</button></div>` : `<button class="btn pri wide go">Start learning</button>`);
  if (needPrem) {
    $('.fb2', sh.foot).onclick = () => { apply(fallback.id); sh.close(); opts.after && opts.after(); };
    $('.pr', sh.foot).onclick = () => { apply(start); sh.close(); paywall('lesson'); opts.after && opts.after(); };
  } else $('.go', sh.foot).onclick = () => { apply(start); sh.close(); opts.after && opts.after(); };
}

/* ---------- onboarding ---------- */
const OB = [
 { id: 'welcome' },
 { id: 'name', q: 'What should we call you?' },
 { id: 'goals', q: 'Why are you learning Arabic?', sub: 'Choose all that apply.', multi: 1, opts: [['speak', 'Speak Arabic'], ['understand', 'Understand Arabic'], ['read', 'Read Arabic'], ['travel', 'Travel'], ['work', 'Work'], ['study', 'Study'], ['quran', 'Religious / Qur’anic Arabic'], ['fluency', 'General fluency']] },
 { id: 'tracks', q: 'Which Arabic do you want to learn?', sub: 'Fusha is the main course. Dialect and Qur’anic Arabic are separate, clearly labelled courses.', multi: 1, opts: [['fusha', 'Modern Standard Arabic (Fusha)', 'Books, news, formal speech — understood everywhere'], ['saudi', 'Saudi dialect', 'Everyday speech in Saudi Arabia'], ['quran', 'Qur’anic Arabic', 'Understand the Qur’an word by word']] },
 { id: 'selfLevel', q: 'What is your current level?', sub: 'We’ll check it with a short placement test.', opts: [['complete', 'Complete beginner'], ['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']] },
 { id: 'read', q: 'Can you read Arabic?', opts: [['no', 'No'], ['alphabet', 'I know the alphabet'], ['slow', 'I can read slowly'], ['comfortable', 'I can read comfortably']] },
 { id: 'ears', q: 'Can you understand and speak Arabic?', two: [['understand', 'Understanding spoken Arabic'], ['speakLv', 'Speaking']], opts: [['no', 'Not yet'], ['little', 'A little'], ['mostly', 'Mostly'], ['yes', 'Yes']] },
 { id: 'minutes', q: 'How long can you study each day?', opts: [[5, '5 minutes'], [10, '10 minutes'], [15, '15 minutes'], [30, '30 minutes'], [45, '45+ minutes']] },
 { id: 'goal', q: 'Set your goals' },
 { id: 'account', q: 'Save your progress' },
 { id: 'start', q: 'Find your starting point' }
];
const GOALS = [[20, 'Casual', 'about 5 min a day'], [30, 'Regular', 'about 10 min a day'], [50, 'Serious', 'about 15 min a day'], [80, 'Intense', 'about 30 min a day'], [120, 'Very intense', '45+ min a day']];
function openOnboarding(done) {
  const A = { name: '', goals: [], tracks: ['fusha'], selfLevel: '', read: '', understand: '', speakLv: '', minutes: 10, dailyXP: 30, weeklyDays: 5 };
  const sh = sheet({ title: '', back: true, cls: 'ob' });
  let i = 0;
  sh.beforeClose = async () => { if (i > 0) { i--; show(); return false; } return false; };
  const onStatus = () => { if (!sh.closed && OB[i].id === 'account') show(); };
  Store.listeners.push(onStatus);
  sh.onClose = () => { Store.listeners = Store.listeners.filter(f => f !== onStatus); };
  const finishProfile = () => {
    S.profile = { ep: (S.profile && S.profile.ep) || undefined, name: A.name.trim() || 'friend', goals: A.goals, tracks: A.tracks.length ? A.tracks : ['fusha'], selfLevel: A.selfLevel || 'complete', read: A.read || 'no', understand: A.understand, speakLv: A.speakLv, minutes: A.minutes, dailyXP: A.dailyXP, weeklyDays: A.weeklyDays, level: 1, onboarded: true, createdAt: Date.now(), settings: defaultSettings(), premium: { on: false } };
    S.profile.settings.course = S.profile.tracks.includes('fusha') ? 'fusha' : S.profile.tracks[0];
    fixState(); Store.save('profile'); Store.save('prog');
  };
  const show = () => {
    const s = OB[i]; sh.progress(i / (OB.length - 1)); sh.scroller.scrollTop = 0;
    $('.sh-x', sh.el).style.visibility = i === 0 ? 'hidden' : 'visible';
    let html = '', valid = () => true;
    if (s.id === 'welcome') html = `<div class="ob-hero"><div class="seal">${ic('star', 'fill')}<span class="ar">ف</span></div><h1>Fasih</h1><p class="ar ob-ar">تَكَلَّمِ الْعَرَبِيَّةَ بِثِقَةٍ</p><p class="lead">Your personal Arabic teacher — from your first letter to real conversations.</p><ul class="ticks"><li>${ic('check')}Lessons that combine words, grammar, listening, reading and speaking</li><li>${ic('check')}An AI tutor that talks with you and corrects you kindly</li><li>${ic('check')}Reviews that adapt to exactly what you find hard</li></ul></div>`;
    else if (s.id === 'name') { html = `<h2>${s.q}</h2><input class="inp big nm" maxlength="40" placeholder="Your first name" value="${esc(A.name)}" autocomplete="given-name">`; valid = () => A.name.trim().length > 0; }
    else if (s.id === 'goal') html = `<h2>${s.q}</h2><h3 class="sm-h">Daily goal</h3><div class="chooser">${GOALS.map(([v, t, d]) => `<button class="ch${A.dailyXP === v ? ' on' : ''}" data-g="${v}"><b>${t}</b><span>${v} XP · ${d}</span></button>`).join('')}</div><h3 class="sm-h">Weekly goal</h3><div class="seg3 wk">${[3, 5, 7].map(v => `<button data-w="${v}" class="${A.weeklyDays === v ? 'on' : ''}">${v} days</button>`).join('')}</div>`;
    else if (s.id === 'account') {
      const stt = Store.status;
      html = `<h2>${s.q}</h2><div class="acct">${ic('cloud')}<div><b>${stt === 'ready' ? 'Signed in with your Claude account' : stt === 'connecting' ? 'Connecting to your account…' : 'Saved on this device'}</b><p class="mute">${stt === 'ready' ? 'Your progress saves automatically and syncs across your devices. Only you can see it.' : stt === 'connecting' ? 'One moment — your progress will save to your Claude account.' : 'You’re not signed in here, so progress stays on this device. Open the app while signed in to Claude to sync it.'}</p></div></div><p class="fine">Fasih uses your Claude sign-in, so there’s no extra password.</p>`;
    }
    else if (s.id === 'start') html = `<h2>${s.q}</h2><p class="lead">A short placement test (about 5 minutes) finds your level, so you don’t repeat what you already know.</p><div class="chooser"><button class="ch big on" data-st="test"><b>Take the placement test</b><span>Recommended</span></button><button class="ch big" data-st="begin"><b>Start from the beginning</b><span>Begin with the Arabic script</span></button></div>`;
    else if (s.two) { html = `<h2>${s.q}</h2>${s.two.map(([key, label]) => `<h3 class="sm-h">${label}</h3><div class="seg4" data-key="${key}">${s.opts.map(([v, t]) => `<button data-v="${v}" class="${A[key] === v ? 'on' : ''}">${t}</button>`).join('')}</div>`).join('')}`; valid = () => s.two.every(([k]) => A[k]); }
    else { html = `<h2>${s.q}</h2>${s.sub ? `<p class="mute">${esc(s.sub)}</p>` : ''}<div class="chooser">${s.opts.map(([v, t, d]) => { const on = s.multi ? A[s.id].includes(v) : A[s.id] === v; return `<button class="ch${on ? ' on' : ''}${d ? ' big' : ''}" data-v="${v}"><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}${s.multi ? `<i class="cb">${ic('check')}</i>` : ''}</button>`; }).join('')}</div>`; valid = () => s.multi ? A[s.id].length > 0 : A[s.id] !== '' && A[s.id] !== undefined; }
    sh.body.innerHTML = `<div class="ob-step">${html}</div>`;
    let startChoice = 'test';
    sh.setFoot(`<button class="btn pri wide go">${i === 0 ? 'Get started' : s.id === 'start' ? 'Continue' : 'Next'}</button>`);
    const go = $('.go', sh.foot); const upd = () => { go.disabled = !valid(); };
    const nm = $('.nm', sh.body); if (nm) { nm.oninput = () => { A.name = nm.value; upd(); }; nm.onkeydown = e => { if (e.key === 'Enter' && valid()) go.click(); }; setTimeout(() => nm.focus(), 120); }
    sh.body.querySelectorAll('.ch[data-v]').forEach(b => b.onclick = () => {
      let v = b.dataset.v; if (s.id === 'minutes') v = +v;
      if (s.multi) { const a = A[s.id]; const k = a.indexOf(v); if (k >= 0) a.splice(k, 1); else a.push(v); b.classList.toggle('on'); }
      else { A[s.id] = v; sh.body.querySelectorAll('.ch[data-v]').forEach(x => x.classList.toggle('on', x === b)); if (s.id === 'minutes') A.dailyXP = { 5: 20, 10: 30, 15: 50, 30: 80, 45: 120 }[v]; }
      upd();
    });
    sh.body.querySelectorAll('.seg4').forEach(g => g.querySelectorAll('button').forEach(b => b.onclick = () => { A[g.dataset.key] = b.dataset.v; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); upd(); }));
    sh.body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { A.dailyXP = +b.dataset.g; sh.body.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('on', x === b)); });
    sh.body.querySelectorAll('.wk button').forEach(b => b.onclick = () => { A.weeklyDays = +b.dataset.w; sh.body.querySelectorAll('.wk button').forEach(x => x.classList.toggle('on', x === b)); });
    sh.body.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { startChoice = b.dataset.st; sh.body.querySelectorAll('[data-st]').forEach(x => x.classList.toggle('on', x === b)); });
    go.onclick = () => {
      if (!valid()) return;
      if (s.id === 'start') {
        finishProfile(); sh.beforeClose = null; sh.close();
        if (startChoice !== 'test') { S.profile.startAt = 'f1-1-1'; Store.save('profile'); }
        done && done();
        if (startChoice === 'test') openPlacement({});
        return;
      }
      i++; show();
    };
    upd();
  };
  show();
}

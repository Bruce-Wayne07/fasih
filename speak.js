/* Fasih — the AI conversation tutor */
'use strict';

const SPK = { level: null, variety: 'fusha', scen: 'meet' };
const LEVEL_RULES = {
  beginner: 'BEGINNER: use very short sentences (at most 8 words), only very common words, mostly present tense, one simple question at a time. If the student seems lost, make it even simpler and offer a model answer in NOTE.',
  intermediate: 'INTERMEDIATE: use one or two natural sentences with everyday vocabulary; past, present and future are fine. Ask one question at a time.',
  advanced: 'ADVANCED: speak naturally in two or three sentences with richer vocabulary and varied structures, as you would with an educated adult.'
};
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function defaultChatLevel() { const lv = currentLevel(); return lv >= 5 ? 'advanced' : lv >= 3 ? 'intermediate' : 'beginner'; }

function viewSpeak(el) {
  if (!SPK.level) SPK.level = defaultChatLevel();
  const left = quota('chat'); const recent = (S.convos.list || []).slice(0, 5);
  el.innerHTML = `<header class="top"><div><h1>Speak</h1><p class="mute">Your AI Arabic tutor — patient, kind and precise.</p></div></header>
   <section class="tutor-h"><div class="t-av">${ic('speak')}</div><div><b>Talk about anything — or role-play a real situation.</b><p>The tutor answers in Arabic at your level, then gently shows you a more natural way to say what you meant.</p>${Mic.ok() ? '' : '<p class="fine light">Type your replies here. On a computer with Chrome you can speak them too.</p>'}</div></section>
   <button class="cta alt" data-open="dlg"><span><small>Works offline · no AI needed</small><b>Practice conversations</b><em>${DIALOGS.length} real situations — café, doctor, taxi and more</em></span>${ic('chev')}</button>
   <div class="sect"><h3>Level</h3><div class="seg3 lvl">${['beginner', 'intermediate', 'advanced'].map(l => `<button data-v="${l}" class="${SPK.level === l ? 'on' : ''}">${cap1(l)}</button>`).join('')}</div></div>
   <div class="sect"><h3>Arabic</h3><div class="seg2 var"><button data-v="fusha" class="${SPK.variety === 'fusha' ? 'on' : ''}">Fusha</button><button data-v="saudi" class="${SPK.variety === 'saudi' ? 'on' : ''}">Saudi dialect</button></div>${SPK.variety === 'saudi' ? '<p class="fine">The tutor will speak everyday Saudi Arabic, clearly separate from your Fusha course.</p>' : ''}</div>
   <div class="sect"><h3>Situation</h3><div class="scen">${SCEN.map(s => `<button data-s="${s.id}" class="${SPK.scen === s.id ? 'on' : ''}"><span class="ar">${esc(s.ar)}</span><b>${esc(s.en)}</b></button>`).join('')}</div></div>
   <p class="note need-ai">${ic('info')}${WEB ? 'To talk with the AI tutor here, add your free Gemini key in Profile › Settings. The practice conversations above work without it.' : 'The AI tutor needs Claude’s AI, which isn’t available in this view. Open the app from Claude while signed in.'}</p>
   <button class="btn pri wide big start">${ic('speak')} Start conversation</button>
   <p class="fine c">${left === Infinity ? 'Unlimited conversations with Premium.' : left + ' of ' + LIMITS.chat + ' free conversations left today.'}</p>
   ${recent.length ? `<div class="sect"><h3>Recent conversations</h3><div class="list">${recent.map(c => { const sc = SCEN.find(x => x.id === c.cfg.scen) || SCEN[0]; return `<button class="row" data-c="${c.id}"><div class="row-t"><b>${esc(sc.en)}</b><small>${new Date(c.t).toLocaleDateString()} · ${cap1(c.cfg.level)} · ${c.cfg.variety === 'saudi' ? 'Saudi' : 'Fusha'}${c.an && c.an.scores ? ' · ' + Math.round(((+c.an.scores.grammar || 0) + (+c.an.scores.vocabulary || 0) + (+c.an.scores.wordOrder || 0) + (+c.an.scores.naturalness || 0)) / 4) + '%' : ''}</small></div>${ic('chev')}</button>`; }).join('')}</div></div>` : ''}`;
  el.querySelectorAll('.lvl button').forEach(b => b.onclick = () => { SPK.level = b.dataset.v; UI.render(); });
  el.querySelectorAll('.var button').forEach(b => b.onclick = () => { SPK.variety = b.dataset.v; UI.render(); });
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { SPK.scen = b.dataset.s; el.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('on', x === b)); });
  el.querySelector('.start').onclick = () => startChat({ level: SPK.level, variety: SPK.variety, scen: SPK.scen });
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => viewConvo(b.dataset.c));
  bindOpen(el);
}

function tutorPrompt(cfg) {
  const sc = SCEN.find(s => s.id === cfg.scen) || SCEN[0];
  const lang = cfg.variety === 'saudi'
    ? 'Everyday Saudi Arabic dialect (not Fusha). Write it the way Saudis write messages, adding vowel marks (harakat) on most words so a learner can read it.'
    : 'Modern Standard Arabic (Fusha) with FULL vowel marks (harakat) on every word.';
  return `You are “Ustādh”, a patient, warm and precise Arabic teacher having a spoken conversation with your student — never a generic chatbot.
STUDENT PROFILE: ${learnerProfile()}
SCENARIO: ${sc.brief} You play ${sc.role}. Stay in the scenario and keep it realistic.
LANGUAGE: ${lang}
LEVEL: ${LEVEL_RULES[cfg.level]}
Every reply must be exactly these five labelled lines and nothing else:
ARABIC: your reply in Arabic — keep the conversation going, usually ending with a question
TRANSLIT: a simple transliteration of your Arabic reply
ENGLISH: an English translation of your Arabic reply
CORRECTION: the student’s last message rewritten correctly and naturally${cfg.variety === 'saudi' ? ' in Saudi dialect' : ' with full harakat'}, or NONE if it was already correct and natural
NOTE: one short, simple English explanation of the correction, or a useful tip, or NONE
CORRECTION RULES: the student may be typing quickly or using speech-to-text, so ignore missing vowel marks, missing hamza, ة/ه and ى/ي spelling, and punctuation. Only correct real grammar, vocabulary, word-order or naturalness problems. If you are not sure something is wrong, do not correct it. Never invent grammar rules. If the student writes English or asks for help, answer briefly in NOTE and give them a simple Arabic sentence they could say.`;
}
function parseTurn(t) {
  const o = {}; const re = /^\s*\**\s*(ARABIC|TRANSLIT|ENGLISH|CORRECTION|NOTE)\s*\**\s*[:：]\s*/gim; const idx = []; let m;
  while ((m = re.exec(t))) idx.push({ k: m[1].toLowerCase(), s: m.index, e: re.lastIndex });
  if (!idx.length) return { arabic: t.trim() };
  if (idx[0].s > 0 && !o.arabic) { const pre = t.slice(0, idx[0].s).trim(); if (hasAr(pre)) o.arabic = pre; }
  idx.forEach((x, i) => { o[x.k] = t.slice(x.e, i + 1 < idx.length ? idx[i + 1].s : t.length).trim(); });
  for (const k of ['correction', 'note']) if (o[k] && /^none\.?$/i.test(o[k])) o[k] = '';
  return o;
}
function aiBubble(p, streaming) {
  const showEn = S.profile.settings.chatEnglish;
  return `<div class="bub"><p class="ar m-ar">${esc(p.arabic || '…')}</p>${streaming ? '' : `<div class="m-tools">${p.arabic ? sayBtn(p.arabic, 'sm') : ''}${p.english ? `<button class="lnk m-tg">${showEn ? 'Hide' : 'Show'} translation</button>` : ''}</div>${p.translit && showTr() ? `<p class="m-tr">${esc(p.translit)}</p>` : ''}${p.english ? `<p class="m-en"${showEn ? '' : ' hidden'}>${esc(p.english)}</p>` : ''}`}</div>`;
}
function fixCard(p) {
  if (!p.correction && !p.note) return '';
  return `<div class="fix">${p.correction ? `<div class="fix-h">${ic('spark')} A more natural way</div><div class="fix-r"><p class="ar">${esc(p.correction)}</p>${sayBtn(p.correction, 'sm')}</div>` : `<div class="fix-h">${ic('info')} Tip</div>`}${p.note ? `<p class="mute">${mixed(p.note)}</p>` : ''}</div>`;
}

function startChat(cfg) {
  if (quota('chat') <= 0) return paywall('chat');
  openChat(cfg);
}
function openChat(cfg) {
  const sc = SCEN.find(s => s.id === cfg.scen) || SCEN[0];
  const sh = sheet({ title: sc.en, sub: (cfg.variety === 'saudi' ? 'Saudi dialect' : 'Fusha') + ' · ' + cap1(cfg.level), back: false, cls: 'chat' });
  const sess = { id: uid(), t: Date.now(), cfg, msgs: [], studentN: 0, fixes: 0, busy: false, counted: false };
  const sys = tutorPrompt(cfg);
  Act.set('speak');
  sh.actions.innerHTML = `<button class="btn sm ghost endb">End</button>`;
  sh.body.innerHTML = `<div class="msgs"></div>`;
  const msgs = $('.msgs', sh.body);
  const maxMsgs = Prem.on() ? Infinity : LIMITS.msgs;
  sh.setFoot(`<div class="sugg"></div><div class="composer"><button class="ib helpb" aria-label="Help me reply">${ic('spark')}</button><button class="ib micc" aria-label="Speak">${ic('mic')}</button><textarea class="cin" rows="1" dir="auto" lang="ar" placeholder="Write in Arabic…"></textarea><button class="ib sendb pri" aria-label="Send">${ic('send')}</button></div><div class="climit fine"></div>`);
  const inp = $('.cin', sh.foot), sendB = $('.sendb', sh.foot), micB = $('.micc', sh.foot), helpB = $('.helpb', sh.foot), sugg = $('.sugg', sh.foot), lim = $('.climit', sh.foot);
  if (!Mic.ok()) micB.remove();
  const scrollDown = () => { sh.scroller.scrollTop = sh.scroller.scrollHeight; };
  const updLimit = () => { lim.textContent = maxMsgs === Infinity ? '' : (maxMsgs - sess.studentN) + ' messages left in this free conversation'; };
  const autosize = () => { inp.style.height = 'auto'; inp.style.height = Math.min(140, inp.scrollHeight) + 'px'; };
  inp.addEventListener('input', autosize);
  const apiMsgs = () => {
    const out = [{ role: 'user', content: sys + '\n\nBegin now: greet the student and open the scenario with one short question. The student has not written yet, so CORRECTION and NOTE are NONE.' }];
    sess.msgs.forEach(m => out.push(m.r === 'ai' ? { role: 'assistant', content: m.raw } : { role: 'user', content: 'STUDENT: ' + m.text + '\n(Reply using the five labelled lines.)' }));
    return out;
  };
  const addStudent = text => {
    const el = document.createElement('div'); el.className = 'msg me'; el.innerHTML = `<div class="bub"><p class="ar" dir="auto"></p></div><div class="fixslot"></div>`;
    el.querySelector('p').textContent = text; msgs.appendChild(el); scrollDown(); return el;
  };
  const aiTurn = async () => {
    sess.busy = true; sendB.disabled = true; helpB.disabled = true;
    const el = document.createElement('div'); el.className = 'msg ai'; el.innerHTML = `<div class="bub typing"><i></i><i></i><i></i></div>`; msgs.appendChild(el); scrollDown();
    try {
      const r = await AI.text(apiMsgs(), { cache: false, onText: ({ text }) => { const p = parseTurn(text || ''); if (p.arabic) { el.innerHTML = aiBubble(p, true); scrollDown(); } } });
      const raw = String((r && r.text) || '').trim();
      if (!raw) throw { code: 'empty' };
      const p = parseTurn(raw);
      if (!sess.counted) { sess.counted = true; useQuota('chat'); }
      sess.msgs.push({ r: 'ai', raw, p });
      el.innerHTML = aiBubble(p);
      const lastMe = [...msgs.querySelectorAll('.msg.me')].pop();
      if (lastMe && sess.studentN && (p.correction || p.note)) {
        lastMe.querySelector('.fixslot').innerHTML = fixCard(p);
        if (p.correction) { sess.fixes++; const st = sess.msgs.filter(m => m.r === 'me').pop(); if (st) st.fix = p.correction; }
      }
      const tg = el.querySelector('.m-tg'); if (tg) tg.onclick = () => { const en = el.querySelector('.m-en'); en.hidden = !en.hidden; tg.textContent = en.hidden ? 'Show translation' : 'Hide translation'; };
      if (p.arabic) Voice.say(p.arabic, el.querySelector('.say'));
    } catch (e) {
      el.innerHTML = `<div class="bub err"><p>${esc(AI.err(e))}</p><button class="btn sm ghost retry">Try again</button></div>`;
      el.querySelector('.retry').onclick = () => { el.remove(); aiTurn(); };
    }
    sess.busy = false; sendB.disabled = false; helpB.disabled = false; scrollDown();
    if (sess.studentN >= maxMsgs) { inp.disabled = true; sendB.disabled = true; lim.innerHTML = `Free conversations are limited to ${LIMITS.msgs} messages. <button class="lnk endnow">Get your feedback</button>`; $('.endnow', lim).onclick = () => endChat(); }
  };
  const send = () => {
    const text = inp.value.trim(); if (!text || sess.busy) return;
    if (sess.studentN >= maxMsgs) return paywall('msgs');
    Voice.stop();
    inp.value = ''; autosize(); sugg.innerHTML = '';
    sess.studentN++; sess.msgs.push({ r: 'me', text }); addStudent(text); updLimit(); addXP(3);
    aiTurn();
  };
  sendB.onclick = send;
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && matchMedia('(pointer:fine)').matches) { e.preventDefault(); send(); } });
  if (Mic.ok()) {
    let base = '', on = false;
    micB.onclick = () => {
      if (on) { Mic.stop(); return; }
      base = inp.value ? inp.value.trim() + ' ' : '';
      Voice.stop();
      Mic.start({
        partial: t => { inp.value = base + t; autosize(); },
        final: t => { base = (base + t).trim() + ' '; inp.value = base; autosize(); },
        state: s => { on = s === 'listening'; micB.classList.toggle('on', on); if (!on) inp.value = inp.value.trim(); }
      });
    };
  }
  helpB.onclick = async () => {
    if (sess.busy) return;
    sugg.innerHTML = '<span class="fine">Thinking of replies…</span>';
    const last = sess.msgs.filter(m => m.r === 'ai').pop();
    try {
      const r = await AI.json(`A ${cfg.level} learner of ${cfg.variety === 'saudi' ? 'Saudi dialect' : 'Modern Standard Arabic'} is in this situation: ${sc.brief}. The tutor just said: "${last ? last.p.arabic : ''}".
Suggest 3 short, natural replies the learner could say, at their level${cfg.variety === 'saudi' ? '' : ', with full harakat'}. Return JSON {"options":[{"ar":"","tr":"","en":""}]}`, { cache: false });
      const opts = ((r && r.options) || []).filter(o => o && hasAr(o.ar)).slice(0, 3);
      sugg.innerHTML = opts.map((o, i) => `<button class="sgb" data-i="${i}"><span class="ar">${esc(o.ar)}</span><small>${esc(o.en || '')}</small></button>`).join('') || '<span class="fine">No suggestions — try again.</span>';
      sugg.querySelectorAll('.sgb').forEach(b => b.onclick = () => { inp.value = opts[+b.dataset.i].ar; autosize(); sugg.innerHTML = ''; inp.focus(); });
    } catch (e) { sugg.innerHTML = `<span class="err">${esc(AI.err(e))}</span>`; }
  };
  const endChat = async () => {
    if (sess.ended) return; sess.ended = true; sh.beforeClose = null;
    Act.ping(); Voice.stop();
    sh.setFoot('');
    if (sess.studentN < 2) { saveConvo(sess, null); sh.close(); toast(sess.studentN ? 'Conversation saved' : 'Conversation ended'); return; }
    sh.title('Your feedback', sc.en); sh.actions.innerHTML = '';
    sh.body.innerHTML = loadingHtml('Analysing your Arabic…', 'Grammar, vocabulary, word order and how natural it sounded.');
    sh.scroller.scrollTop = 0;
    let an = null;
    try {
      const transcript = sess.msgs.map(m => m.r === 'ai' ? 'TUTOR: ' + (m.p.arabic || '') : 'STUDENT: ' + m.text).join('\n');
      an = await AI.json(`Analyse this Arabic practice conversation for a ${cfg.level} learner of ${cfg.variety === 'saudi' ? 'Saudi dialect' : 'Modern Standard Arabic'}. Only assess the STUDENT lines.
Return JSON {"scores":{"grammar":0-100,"vocabulary":0-100,"wordOrder":0-100,"naturalness":0-100},"summary":"two specific, encouraging sentences","mistakes":[{"said":"what the student wrote","better":"corrected version${cfg.variety === 'saudi' ? '' : ' with full harakat'}","why":"one short, simple explanation","skill":"one of: ${AI_SKILLS.join(', ')}"}],"newWords":[{"ar":"","tr":"","en":""}],"tip":"one practical next step"}
Ignore missing vowel marks, hamza, ة/ه, ى/ي and punctuation. At most 5 mistakes and 6 new words (useful words from the conversation worth learning). If the student wrote very little, keep scores modest and say so. Pronunciation can’t be judged from text, so don’t score it.
TRANSCRIPT:
${transcript}`, { cache: false });
      if (!an || !an.scores) throw { code: 'parse' };
    } catch (e) { an = { error: AI.err(e) }; }
    saveConvo(sess, an);
    renderAnalysis(sh, sess, an, () => { sh.close(); startChat(cfg); });
  };
  $('.endb', sh.actions).onclick = () => endChat();
  sh.beforeClose = async () => {
    if (!sess.studentN) return true;
    const ok = await ask({ title: 'Leave without feedback?', body: 'Your conversation is saved, but you won’t get corrections and scores. Tap “End” instead to get feedback.', ok: 'Leave', cancel: 'Keep talking' });
    if (ok) { sess.ended = true; saveConvo(sess, null); }
    return ok;
  };
  sh.onClose = () => { Act.stop(); Voice.stop(); if (Mic.ok()) Mic.stop(); Store.save('prog'); checkAch(); };
  updLimit();
  aiTurn();
}
function saveConvo(sess, an, discard) {
  if (discard || !sess.studentN) return;
  const rec = { id: sess.id, t: sess.t, cfg: sess.cfg, msgs: sess.msgs.slice(-30).map(m => m.r === 'ai' ? { r: 'ai', a: m.p.arabic || '', tr: m.p.translit || '', en: m.p.english || '' } : { r: 'me', x: m.text, f: m.fix || '' }), an: an && !an.error ? an : null };
  S.convos.list = [rec, ...(S.convos.list || []).filter(c => c.id !== rec.id)].slice(0, 10);
  S.prog.convoN = (S.prog.convoN || 0) + 1; day().c++;
  addXP(10 + Math.min(20, sess.studentN * 2));
  if (an && an.scores) {
    const sc = an.scores;
    skill('naturalness', (sc.naturalness || 0) >= 70); skill('word_order', (sc.wordOrder || 0) >= 70); skill('vocabulary', (sc.vocabulary || 0) >= 70);
    (an.mistakes || []).forEach(m => { if (m.skill && TAGS[m.skill]) skill(m.skill, false); logMistake({ k: m.skill || 'naturalness', q: 'Conversation', a: String(m.said || ''), c: String(m.better || '') }); });
  }
  Store.save('convos'); Store.save('prog'); checkAch();
}
function renderAnalysis(sh, sess, an, again) {
  sh.progress(null);
  if (an.error) {
    sh.body.innerHTML = `<div class="loading"><h3>Conversation saved</h3><p class="err">Couldn’t get feedback: ${esc(an.error)}</p></div>`;
    sh.setFoot(`<button class="btn pri wide go">Done</button>`); $('.go', sh.foot).onclick = () => sh.close(); return;
  }
  const sc = an.scores; ['grammar', 'vocabulary', 'wordOrder', 'naturalness'].forEach(k => sc[k] = clamp(Math.round(+sc[k] || 0), 0, 100)); const avg = Math.round((sc.grammar + sc.vocabulary + sc.wordOrder + sc.naturalness) / 4);
  const words = (an.newWords || []).filter(w => w && hasAr(w.ar));
  sh.body.innerHTML = `<div class="done-c">${ring(avg, 'big', `<b>${avg}%</b><small>overall</small>`)}<p class="lead">${mixed(String(an.summary || ''))}</p></div>
   <section class="card"><div class="bars">${[['Grammar', sc.grammar], ['Vocabulary', sc.vocabulary], ['Word order', sc.wordOrder], ['Naturalness', sc.naturalness]].map(([t, v]) => `<div class="bar-r"><span>${t}</span><div class="bar ${v < 60 ? 'warn' : v >= 85 ? 'good' : ''}"><i style="width:${clamp(+v || 0, 0, 100)}%"></i></div><b>${Math.round(+v || 0)}%</b></div>`).join('')}</div><p class="fine">Pronunciation isn’t scored from text. Use Practice → Pronunciation for that.</p></section>
   ${(an.mistakes || []).length ? `<section class="card"><h2>Corrections</h2>${an.mistakes.map(m => `<div class="iss"><span class="pill">${esc(TAGS[m.skill] || 'Tip')}</span><div><p class="ar strike">${esc(m.said || '')}</p><div class="fix-r"><p class="ar">${esc(m.better || '')}</p>${hasAr(m.better) ? sayBtn(m.better, 'sm') : ''}</div><p class="mute">${mixed(String(m.why || ''))}</p></div></div>`).join('')}</section>` : '<p class="okmsg">No corrections needed. Excellent.</p>'}
   ${words.length ? `<section class="card"><h2>Words worth learning</h2><div class="list">${words.map((w, i) => `<div class="row"><span class="ar v-ar">${esc(w.ar)}</span><div class="row-t"><b>${esc(w.en || '')}</b><small>${esc(w.tr || '')}</small></div><button class="btn sm ghost addw" data-i="${i}">${ic('plus')} Add</button></div>`).join('')}</div></section>` : ''}
   ${an.tip ? `<p class="note">${ic('target')} ${mixed(String(an.tip))}</p>` : ''}<p class="fine c">Feedback by AI — it can occasionally be wrong.</p>`;
  sh.body.querySelectorAll('.addw').forEach(b => b.onclick = () => { const w = words[+b.dataset.i]; addCustomWord({ ar: String(w.ar), en: String(w.en || ''), tr: String(w.tr || ''), topic: 'mine' }); b.disabled = true; b.textContent = 'Added'; });
  sh.setFoot(`<div class="frow"><button class="btn ghost again">New chat</button><button class="btn pri go">Done</button></div>`);
  $('.go', sh.foot).onclick = () => sh.close();
  $('.again', sh.foot).onclick = again;
}
function viewConvo(id) {
  const c = (S.convos.list || []).find(x => x.id === id); if (!c) return;
  const sc = SCEN.find(x => x.id === c.cfg.scen) || SCEN[0];
  const sh = sheet({ title: sc.en, sub: new Date(c.t).toLocaleString() });
  sh.body.innerHTML = `<div class="msgs">${c.msgs.map(m => m.r === 'ai' ? `<div class="msg ai"><div class="bub"><p class="ar m-ar">${esc(m.a)}</p><div class="m-tools">${sayBtn(m.a, 'sm')}</div>${m.tr && showTr() ? `<p class="m-tr">${esc(m.tr)}</p>` : ''}<p class="m-en">${esc(m.en)}</p></div></div>` : `<div class="msg me"><div class="bub"><p class="ar" dir="auto">${esc(m.x)}</p></div>${m.f ? `<div class="fix"><div class="fix-h">${ic('spark')} A more natural way</div><div class="fix-r"><p class="ar">${esc(m.f)}</p>${sayBtn(m.f, 'sm')}</div></div>` : ''}</div>`).join('')}</div>
   ${c.an ? `<section class="card"><h2>Feedback</h2><p>${mixed(String(c.an.summary || ''))}</p>${(c.an.mistakes || []).map(m => `<div class="iss"><div><p class="ar strike">${esc(m.said || '')}</p><p class="ar">${esc(m.better || '')}</p><p class="mute">${mixed(String(m.why || ''))}</p></div></div>`).join('')}</section>` : ''}`;
  sh.setFoot(`<button class="btn pri wide go">Practise this situation again</button>`);
  $('.go', sh.foot).onclick = () => { sh.close(); startChat(c.cfg); };
}

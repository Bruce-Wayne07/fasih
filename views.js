/* Fasih — main screens: Home, Learn, Practice, Profile, plus settings, subscription, statistics and the content studio */
'use strict';

/* ---------- shared bits ---------- */
function ring(p, size = 'md', inner = '') { return `<div class="ring ${size}" style="--p:${clamp(Math.round(p), 0, 100)}">${inner}</div>`; }
function totalSec(cat) { return Object.values(S.prog.days).reduce((a, d) => a + ((d.sec || {})[cat] || 0), 0); }
function allSec() { return Object.values(S.prog.days).reduce((a, d) => a + Object.values(d.sec || {}).reduce((x, y) => x + y, 0), 0); }
function weekDays() {
  const t = new Date(); const start = new Date(t.getFullYear(), t.getMonth(), t.getDate() - t.getDay());
  return [...Array(7)].map((_, i) => { const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i); return { k: dkey(d), lbl: 'SMTWTFS'[i], future: d > t }; });
}
function readingPct() { const items = readingItems().filter(i => !i.ai); return items.length ? Math.round(100 * items.filter(i => S.prog.reads[i.id]).length / items.length) : 0; }
function grammarPct() { const ids = GRAM_ORDER.filter(id => GRAM[id].lv !== 'a' || Prem.on()); const ok = ids.filter(id => { const s = S.prog.skills[id]; return s && s.n >= 3 && accOf(id) >= 0.7; }); return Math.round(100 * ok.length / ids.length); }
function practiseSkill(k) {
  if (k === 'naturalness') return UI.go('speak');
  if (k === 'vocabulary') return openReview();
  if (GRAM[k]) return openGrammar(k);
  if (k === 'listening') return openListening();
  if (k === 'reading') return openReadingList();
  if (k === 'speaking') return openPron();
  if (k === 'writing' || k === 'word_order') return openWriting();
  if (k === 'script') return openAlphabet();
  const ids = Object.keys(S.srs.c).filter(id => V[id] && V[id].topic === k && S.srs.c[id].n);
  if (ids.length) return openReview(ids.slice(0, 15), 'Practise: ' + (TAGS[k] || k));
  const L = LESSONS.find(l => l.k === k); if (L) return openLesson(L.id);
  openReview();
}
function continueLearning() {
  const n = nextLesson();
  if (!n) { toast('You’ve finished this course — try another in Learn'); return UI.go('learn'); }
  openLesson(n.id);
}
function syncNote() {
  const s = Store.status;
  if (WEB) return ['info', 'Saved on this phone — use Backup to move progress'];
  return s === 'ready' ? ['cloud', 'Synced to your Claude account'] : s === 'connecting' ? ['refresh', 'Connecting…'] : s === 'error' ? ['info', 'Couldn’t sync — tap to retry'] : ['info', 'Saved on this device only'];
}

/* ---------- Home ---------- */
function todayTasks(d, due, nl) {
  return [
    { id: 'lesson', t: 'Lesson', sub: d.l ? 'Done for today' : nl ? nl.t : 'Course complete', done: d.l > 0, icon: 'learn' },
    { id: 'review', t: 'Review', sub: d.rs ? 'Done for today' : due ? plural(due, 'word') + ' due' : SRS.learned() ? 'All caught up' : 'Learn some words first', done: d.rs > 0 || (due === 0 && SRS.learned() > 0), icon: 'cards' },
    { id: 'speak', t: 'Speaking practice', sub: d.c || d.sp >= 5 ? 'Done for today' : WEB ? 'Practise a conversation' : 'Talk with your AI tutor', done: d.c > 0 || d.sp >= 5, icon: 'speak' }
  ];
}
function reminders(d, due, goal, st) {
  const R = S.profile.settings.remind, r = [];
  if (R.review && due > 0) r.push({ icon: 'cards', t: 'Your Arabic review is ready', s: plural(due, 'word') + ' to review', act: 'review' });
  if (R.goal && d.xp > 0 && d.xp < goal && goal - d.xp <= 25) r.push({ icon: 'target', t: 'You’re one lesson away from today’s goal', s: (goal - d.xp) + ' XP to go', act: 'lesson' });
  if (R.streak && st > 0 && d.xp < 10) r.push({ icon: 'flame', t: `Keep your ${st}-day streak`, s: 'Study today to keep it going', act: 'lesson' });
  if (R.daily && d.xp === 0 && !r.length) r.push({ icon: 'bell', t: 'Time for today’s Arabic', s: `${S.profile.minutes} minutes is all it takes`, act: 'lesson' });
  return r.slice(0, 2);
}
function viewHome(el) {
  const p = S.profile; const d = peekDay(dkey()) || { xp: 0, l: 0, rs: 0, sp: 0, c: 0, sec: {} };
  const goal = p.dailyXP || 30, st = streak(), due = SRS.due().length, nl = nextLesson();
  const tasks = todayTasks(d, due, nl); const doneN = tasks.filter(t => t.done).length;
  const lv = currentLevel(); const cp = courseProgress(p.settings.course);
  const week = weekDays(); const wkDone = week.filter(w => (peekDay(w.k) || {}).xp >= goal).length;
  const lvNow = currentLevel(); const fitsLv = k => !GRAM[k] || GRAM[k].lv === 'b' || (GRAM[k].lv === 'i' && lvNow >= 2) || (GRAM[k].lv === 'a' && lvNow >= 5);
  const weak = weakAreas().filter(w => fitsLv(w.k)); const low = weak.filter(w => w.acc < 0.7).slice(0, 3); const high = weak.filter(w => w.acc >= 0.85).sort((a, b) => b.acc - a.acc).slice(0, Math.max(1, 4 - low.length));
  const rem = reminders(d, due, goal, st);
  const counts = SRS.counts();
  const hour = new Date().getHours();
  el.innerHTML = `
  <header class="top"><div><div class="ar hi-ar">${hour < 12 ? 'صَبَاحُ الْخَيْرِ' : 'مَرْحَبًا'}</div><h1>Marhaba, ${esc(p.name)}!</h1></div><button class="streak-pill" data-go="profile" aria-label="Streak">${ic('flame')}<b>${st}</b></button></header>
  <section class="hero">
    <div class="hero-ring">${ring(d.xp / goal * 100, 'lg', `<b>${d.xp}</b><small>of ${goal} XP</small>`)}</div>
    <div class="hero-tx"><div class="eyebrow light">Today’s progress</div><div class="hero-big">${doneN}/3 <span>tasks completed</span></div>
      <div class="hero-stats"><div><b>${st}</b><small>day streak</small></div><div><b>${S.prog.xp.toLocaleString()}</b><small>total XP</small></div><div><b>${lv}</b><small>${esc(LEVELS[lv])}</small></div></div></div>
  </section>
  <section class="card tasks"><div class="card-h"><h2>Today’s tasks</h2><span class="mute">${doneN} of 3</span></div>
    ${tasks.map(t => `<button class="task${t.done ? ' done' : ''}" data-task="${t.id}"><span class="tk-ic">${t.done ? ic('check') : ic(t.icon)}</span><span class="row-t"><b>${t.t}</b><small>${esc(t.sub)}</small></span>${ic('chev')}</button>`).join('')}
  </section>
  <button class="cta" data-act="continue"><span><small>${nl ? esc(courseById(nl.course).short) + ' · Level ' + nl.level + ' · ' + esc(nl.unitT) + (nl.prem && !Prem.on() ? ' · Premium' : '') : 'All done'}</small><b>Continue learning</b><em>${nl ? esc(nl.t) : 'Pick another course'}</em></span>${ic('chev')}</button>
  ${backupDue() ? `<button class="remind" data-task="backup">${ic('cloud')}<span><b>Save a backup of your progress</b><small>${lastBackup() ? 'Last one over a week ago' : 'Your progress lives only on this phone'} · tap to save a file</small></span></button>` : ''}
  ${rem.map(r => `<button class="remind" data-task="${r.act}">${ic(r.icon)}<span><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span></button>`).join('')}
  <section class="card"><div class="card-h"><h2>Weekly goal</h2><span class="mute">${wkDone} of ${p.weeklyDays} days</span></div>
    <div class="week">${week.map(w => { const x = peekDay(w.k) || {}; const met = x.xp >= goal, some = x.xp > 0; return `<div class="wd${met ? ' met' : some ? ' some' : ''}${w.k === dkey() ? ' today' : ''}"><i>${met ? ic('check') : ''}</i><small>${w.lbl}</small></div>`; }).join('')}</div>
    <div class="bar thin"><i style="width:${Math.min(100, wkDone / p.weeklyDays * 100)}%"></i></div></section>
  <section class="card"><div class="card-h"><h2>Your progress</h2><span class="mute">${cp.pct}% of ${esc(courseById(p.settings.course).short)}</span></div>
    <div class="bar"><i style="width:${cp.pct}%"></i></div>
    <div class="stats6">
      <button data-open="vocab"><b>${counts.mastered}</b><small>Words mastered</small></button>
      <button data-go="learn"><b>${lessonsDone()}</b><small>Lessons completed</small></button>
      <button data-go="speak"><b>${mins(totalSec('speak'))}</b><small>Speaking minutes</small></button>
      <button data-open="listen"><b>${mins(totalSec('listen'))}</b><small>Listening minutes</small></button>
      <button data-open="read"><b>${readingPct()}%</b><small>Reading progress</small></button>
      <button data-open="grammar"><b>${grammarPct()}%</b><small>Grammar progress</small></button>
    </div></section>
  <section class="card"><div class="card-h"><h2>Weak areas</h2>${weak.length ? '<span class="mute">tap to practise</span>' : ''}</div>
    ${weak.length ? `<div class="list">${[...low, ...high].map(w => `<button class="row wa" data-skill="${w.k}"><div class="row-t"><b>${esc(TAGS[w.k])}</b><small>${Math.round(w.acc * 100)}% recently</small></div><span class="pill ${w.acc < 0.7 ? 'warn' : 'good'}">${w.acc < 0.7 ? '↓ Needs practice' : '✓ Strong'}</span></button>`).join('')}</div>${!low.length ? '<p class="fine">No weak spots right now — nice.</p>' : ''}` : '<p class="mute">Finish a couple of lessons and your strengths and weak spots will show here.</p>'}
  </section>
  ${!p.placed ? `<button class="remind subtle" data-open="placement">${ic('target')}<span><b>Take the placement test</b><small>Skip what you already know</small></span></button>` : ''}`;
  el.querySelector('[data-act="continue"]').onclick = continueLearning;
  el.querySelectorAll('[data-task]').forEach(b => b.onclick = () => { const t = b.dataset.task; if (t === 'lesson') continueLearning(); else if (t === 'review') openReview(); else if (t === 'backup') saveBackupFile(); else if (WEB) openDialogs(); else UI.go('speak'); });
  el.querySelectorAll('[data-skill]').forEach(b => b.onclick = () => practiseSkill(b.dataset.skill));
  bindOpen(el);
}
function bindOpen(el) {
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => UI.go(b.dataset.go));
  el.querySelectorAll('[data-open]').forEach(b => b.onclick = () => ({ vocab: () => openVocab(), listen: openListening, read: openReadingList, grammar: openGrammarList, placement: () => openPlacement({}), review: () => openReview(), smart: openSmartReview, flash: () => openFlashcards(), write: openWriting, pron: openPron, abc: openAlphabet, stats: openStats, ach: openAchievements, settings: openSettings, plan: () => paywall(), studio: openStudio, learner: openLearnerProfile, ...EXTRA_OPEN })[b.dataset.open]());
}

/* ---------- Learn ---------- */
let learnCourse = null;
function viewLearn(el) {
  const p = S.profile; const cid = learnCourse || p.settings.course; const c = courseById(cid);
  const cp = courseProgress(cid); const nl = nextLesson(cid);
  const lessonRow = L => {
    const st = lessonState(L); const rec = S.prog.lessons[L.id];
    const icn = st === 'done' ? ic('check') : st === 'tested' ? ic('check') : st === 'premium' ? ic('crown') : st === 'locked' ? ic('lock') : ic('play');
    const meta = st === 'done' ? `Best ${rec.b}%` : st === 'tested' ? 'Tested out' : L.ai ? (S.gen[L.id] ? 'AI lesson' : 'AI lesson · built when you open it') : L.kind === 'script' ? 'Letters' : L.kind === 'signs' ? 'Reading signs' : plural(wordsOf(L).length, 'word') + (L.g ? ' · ' + GRAM[L.g].t : '');
    return `<button class="lrow st-${st}${nl && nl.id === L.id ? ' cur' : ''}" data-l="${L.id}"><span class="l-ic">${icn}</span><span class="row-t"><b>${esc(L.t)}</b><small>${esc(meta)}</small></span>${L.ai ? '<span class="pill aip">AI</span>' : ''}${nl && nl.id === L.id ? '<span class="pill pri">Next</span>' : ''}</button>`;
  };
  el.innerHTML = `<header class="top"><div><h1>Learn</h1></div></header>
   <div class="seg courses">${COURSES.map(x => `<button data-c="${x.id}" class="${x.id === cid ? 'on' : ''}">${esc(x.short)}</button>`).join('')}</div>
   <section class="course-h"><div><div class="eyebrow">${esc(c.tag)}</div><h2>${esc(c.name)} <span class="ar">${esc(c.ar)}</span></h2><p class="mute">${esc(c.desc)}</p></div>
     <div class="bar"><i style="width:${cp.pct}%"></i></div><small class="mute">${cp.done} of ${cp.total} lessons</small>
     ${nl ? `<button class="btn pri wide cont">${ic('play')} ${cp.done ? 'Continue' : 'Start'}: ${esc(nl.t)}</button>` : '<p class="okmsg">Course complete. Mabrūk!</p>'}
     ${cid !== p.settings.course ? `<button class="lnk mk-main">Make this my main course</button>` : ''}</section>
   <div class="quick">${cid === 'fusha' ? `<button data-open="abc">${ic('alpha')}Alphabet</button><button data-open="grammar">${ic('grammar')}Grammar</button><button data-open="placement">${ic('target')}Placement test</button>` : `<button data-open="grammar">${ic('grammar')}Grammar</button><button data-open="read">${ic('read')}Reading</button>`}</div>
   ${c.levels.map(lv => { const ls = lv.units.flatMap(u => u.l); const done = ls.filter(l => isDone(l.id) || isTested(l.id)).length; const locked = lv.prem && !Prem.on();
     return `<section class="level"><div class="lv-h"><div><div class="eyebrow">Level ${lv.n}</div><h2>${esc(c.id === 'fusha' ? LEVELS[lv.n] : c.name)}</h2></div><div class="lv-r">${locked ? `<button class="pill prem" data-open="plan">${ic('crown')}Premium</button>` : ''}<small>${done}/${ls.length}</small></div></div>
       ${lv.units.map((u, ui) => `<div class="unit"><div class="u-h"><span>Unit ${ui + 1}</span><b>${esc(u.t)}</b>${u.prem && !lv.prem && !Prem.on() ? `<span class="pill prem">${ic('crown')}Premium</span>` : ''}</div>${u.l.map(lessonRow).join('')}</div>`).join('')}</section>`; }).join('')}`;
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { learnCourse = b.dataset.c; UI.render(); });
  el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => openLesson(b.dataset.l));
  const ct = el.querySelector('.cont'); if (ct) ct.onclick = () => openLesson(nl.id);
  const mk = el.querySelector('.mk-main'); if (mk) mk.onclick = () => { p.settings.course = cid; if (!p.tracks.includes(cid)) p.tracks.push(cid); Store.save('profile'); toast('Main course: ' + c.short); UI.render(); };
  bindOpen(el);
  const cur = el.querySelector('.lrow.cur'); if (cur && UI.scrollCur) { UI.scrollCur = false; setTimeout(() => cur.scrollIntoView({ block: 'center' }), 50); }
}

/* ---------- Practice ---------- */
function viewPractice(el) {
  const due = SRS.due().length; const c = SRS.counts(); const prem = Prem.on();
  const tile = (k, icn, t, s, badge = '') => `<button class="ptile" data-open="${k}">${ic(icn)}<b>${t}</b><small>${s}</small>${badge}</button>`;
  el.innerHTML = `<header class="top"><div><h1>Practice</h1><p class="mute">Keep what you’ve learned — and fix what’s hard.</p></div></header>
   <button class="cta alt" data-open="review"><span><small>Spaced repetition</small><b>${due ? 'Review ' + plural(due, 'word') : 'Reviews are up to date'}</b><em>${due ? 'Weakest words first' : 'Next review ' + nextDueText()}</em></span>${ic('chev')}</button>
   <button class="smart${prem ? '' : ' locked'}" data-open="smart">${ic('spark')}<span><b>Smart review</b><small>A session built from your mistakes, weak grammar and tricky sounds</small></span>${prem ? ic('chev') : `<span class="pill prem">${ic('crown')}Premium</span>`}</button>
   <div class="pgrid">
    ${tile('vocab', 'bookmark', 'Vocabulary', `${c.learning + c.familiar + c.mastered + c.due} words · ${c.mastered} mastered`)}
    ${tile('flash', 'cards', 'Flashcards', 'Grade yourself')}
    ${tile('grammar', 'grammar', 'Grammar', `${grammarPct()}% practised`)}
    ${tile('listen', 'ear', 'Listening', 'Adapts to your level')}
    ${tile('read', 'read', 'Reading', `${readingPct()}% read · tap any word`)}
    ${tile('write', 'pen', 'Writing', 'Copy, translate, write')}
    ${tile('pron', 'wave', 'Pronunciation', Mic.ok() ? 'Speak and get feedback' : 'Train your ear and mouth')}
    ${tile('abc', 'alpha', 'Alphabet', '28 letters and their forms')}
    ${tile('dlg', 'speak', 'Conversations', 'Real situations, no AI')}
    ${tile('shadow', 'wave', 'Shadowing', 'Listen and repeat straight after')}
    ${tile('roots', 'grammar', 'Roots & verbs', 'Word families and verb forms')}
   </div>`;
  bindOpen(el);
}

/* ---------- Profile ---------- */
function viewProfile(el) {
  const p = S.profile; const lv = currentLevel(); const c = SRS.counts(); const [si, st] = syncNote();
  const gAcc = avgAcc(GRAM_TAGS); const sAcc = accOf('speaking');
  const achN = Object.keys(S.prog.ach).length;
  el.innerHTML = `<header class="top"><div><h1>Profile</h1></div><button class="ib" data-open="settings" aria-label="Settings">${ic('gear')}</button></header>
   <section class="card me"><div class="avatar">${esc((p.name || '?').trim()[0] || '?').toUpperCase()}</div><div class="row-t"><b>${esc(p.name)}</b><small>Level ${lv} · ${esc(LEVELS[lv])}</small></div><button class="pill ${Prem.on() ? 'prem on' : ''}" data-open="plan">${Prem.on() ? ic('crown') + 'Premium' : 'Free plan'}</button></section>
   <button class="syncline" data-act="sync">${ic(si)}<span>${esc(st)}</span></button>
   <section class="card"><div class="card-h"><h2>Statistics</h2><button class="lnk" data-open="stats">Details</button></div>
    <div class="stats6">
     <div><b>${mins(allSec())}</b><small>Minutes studied</small></div><div><b>${lessonsDone()}</b><small>Lessons</small></div><div><b>${SRS.learned()}</b><small>Words learned</small></div>
     <div><b>${c.mastered}</b><small>Words mastered</small></div><div><b>${streak()}</b><small>Current streak</small></div><div><b>${Math.max(S.prog.longest || 0, streak())}</b><small>Longest streak</small></div>
     <div><b>${mins(totalSec('speak'))}</b><small>Speaking min</small></div><div><b>${gAcc === null ? '—' : Math.round(gAcc * 100) + '%'}</b><small>Grammar accuracy</small></div><div><b>${sAcc === null ? '—' : Math.round(sAcc * 100) + '%'}</b><small>Pronunciation</small></div>
    </div>${xpChart(7)}</section>
   <section class="card"><div class="card-h"><h2>Achievements</h2><button class="lnk" data-open="ach">${achN} of ${ACH.length}</button></div>
    <div class="badges">${ACH.slice(0, 8).map(a => `<div class="badge${S.prog.ach[a.id] ? ' got' : ''}" title="${esc(a.d)}">${ic('star')}<small>${esc(a.t)}</small></div>`).join('')}</div></section>
   <div class="list menu">
    <button class="row" data-open="learner">${ic('spark')}<div class="row-t"><b>Your learner profile</b><small>What the AI tutor knows about you</small></div>${ic('chev')}</button>
    <button class="row" data-open="plan">${ic('crown')}<div class="row-t"><b>Subscription</b><small>${Prem.on() ? 'Premium · ' + (p.premium.plan === 'year' ? 'Annual' : 'Monthly') + ' (test mode)' : 'Free plan'}</small></div>${ic('chev')}</button>
    <button class="row" data-open="settings">${ic('gear')}<div class="row-t"><b>Settings</b><small>Goals, audio, reminders, courses</small></div>${ic('chev')}</button>
    <button class="row" data-open="placement">${ic('target')}<div class="row-t"><b>${p.placed ? 'Retake placement test' : 'Take the placement test'}</b><small>${p.placed ? 'Last taken ' + new Date(p.placed).toLocaleDateString() : 'Find your level'}</small></div>${ic('chev')}</button>
    <button class="row" data-open="studio">${ic('pen')}<div class="row-t"><b>Content studio</b><small>Your words, AI-made content, data</small></div>${ic('chev')}</button>
   </div>
   <p class="fine c">Fasih · private to you · built with Claude</p>`;
  bindOpen(el);
  el.querySelector('[data-act="sync"]').onclick = async () => { if (WEB) return openStudio(); if (Store.status === 'error' || Store.status === 'local') { toast('Connecting…'); await Store.connect(); UI.render(); } };
}
function xpChart(n) {
  const days = [...Array(n)].map((_, i) => { const k = numToKey(dnum() - (n - 1 - i)); return { k, xp: (peekDay(k) || {}).xp || 0, lbl: 'SMTWTFS'[new Date(keyToNum(k) * 864e5).getUTCDay()] }; });
  const max = Math.max(S.profile.dailyXP || 30, ...days.map(d => d.xp));
  return `<div class="xpc"><div class="xpc-h"><span>XP, last ${n} days</span><span class="mute">goal ${S.profile.dailyXP}</span></div><div class="cols" style="--goal:${(S.profile.dailyXP || 30) / max * 100}%">${days.map(d => `<div class="col${d.k === dkey() ? ' today' : ''}"><em>${d.xp || ''}</em><i style="height:${d.xp / max * 100}%"></i><small>${n > 7 ? '' : d.lbl}</small></div>`).join('')}</div></div>`;
}
function openStats() {
  const sh = sheet({ title: 'Statistics', sub: Prem.on() ? 'Detailed analytics' : 'Basic analytics' });
  const prem = Prem.on();
  const cats = [['study', 'Lessons'], ['review', 'Reviews'], ['speak', 'Speaking'], ['listen', 'Listening'], ['read', 'Reading'], ['write', 'Writing']];
  const tm = cats.map(([k, t]) => [t, mins(totalSec(k))]); const tmax = Math.max(1, ...tm.map(x => x[1]));
  const c = SRS.counts(); const ctot = Math.max(1, c.learning + c.familiar + c.mastered + c.due);
  let html = `<section class="card">${xpChart(prem ? 14 : 7)}</section>
   <section class="card"><h2>Study time</h2><div class="bars">${tm.map(([t, m]) => `<div class="bar-r"><span>${t}</span><div class="bar"><i style="width:${m / tmax * 100}%"></i></div><b>${m} min</b></div>`).join('')}</div><p class="fine">Total: ${mins(allSec())} minutes · average ${Math.round(mins(allSec()) / Math.max(1, Object.keys(S.prog.days).length))} min on days you studied</p></section>
   <section class="card"><h2>Vocabulary</h2><div class="stack">${[['learning', c.learning], ['familiar', c.familiar], ['mastered', c.mastered], ['due', c.due]].map(([k, v]) => `<i class="st-${k}" style="width:${v / ctot * 100}%"></i>`).join('')}</div><div class="legend">${[['learning', 'Learning'], ['familiar', 'Familiar'], ['mastered', 'Mastered'], ['due', 'Needs review']].map(([k, t]) => `<span><i class="st-${k}"></i>${t} ${c[k]}</span>`).join('')}</div></section>`;
  if (prem) {
    const sk = Object.entries(S.prog.skills).filter(([k, s]) => TAGS[k] && s.h && s.h.length >= 2).map(([k]) => ({ k, a: accOf(k), n: S.prog.skills[k].n })).sort((a, b) => a.a - b.a);
    html += `<section class="card"><h2>Accuracy by skill</h2>${sk.length ? `<div class="bars">${sk.map(s => `<div class="bar-r"><span>${esc(TAGS[s.k])}</span><div class="bar ${s.a < 0.7 ? 'warn' : s.a >= 0.85 ? 'good' : ''}"><i style="width:${s.a * 100}%"></i></div><b>${Math.round(s.a * 100)}%</b></div>`).join('')}</div>` : '<p class="mute">Not enough answers yet.</p>'}</section>
     <section class="card"><h2>Recent mistakes</h2>${S.prog.mistakes.length ? `<div class="list">${S.prog.mistakes.slice(0, 15).map(m => `<div class="row mis"><div class="row-t"><b>${mixed(m.q || '')}</b><small>${m.a ? 'You: ' + mixed(m.a) + ' · ' : ''}${m.c ? 'Correct: ' + mixed(m.c) : ''}</small></div></div>`).join('')}</div>` : '<p class="mute">No mistakes logged yet.</p>'}</section>`;
  } else html += `<button class="smart locked" data-open="plan">${ic('chart')}<span><b>Advanced analytics</b><small>14-day charts, accuracy for every skill and your mistake log</small></span><span class="pill prem">${ic('crown')}Premium</span></button>`;
  sh.body.innerHTML = html; bindOpen(sh.body);
}
function openAchievements() {
  const sh = sheet({ title: 'Achievements', sub: Object.keys(S.prog.ach).length + ' of ' + ACH.length + ' unlocked' });
  sh.body.innerHTML = `<div class="badges big">${ACH.map(a => `<div class="badge${S.prog.ach[a.id] ? ' got' : ''}">${ic('star')}<b>${esc(a.t)}</b><small>${esc(a.d)}</small>${S.prog.ach[a.id] ? `<em>${new Date(S.prog.ach[a.id]).toLocaleDateString()}</em>` : ''}</div>`).join('')}</div>`;
}
function openLearnerProfile() {
  const sh = sheet({ title: 'Your learner profile', sub: 'Used to personalise lessons, reviews and the tutor' });
  const c = SRS.counts(); const weak = weakAreas();
  const gw = weak.filter(w => GRAM[w.k] && w.acc < 0.75).slice(0, 5);
  const pw = HARD.map(ch => [ch, letterAcc(ch)]).filter(([, a]) => a !== null && a < 0.75);
  const hist = Object.entries(S.prog.lessons).sort((a, b) => b[1].t - a[1].t).slice(0, 5);
  const mis = S.prog.mistakes.slice(0, 5);
  const studied = Object.values(S.prog.days).filter(d => d.xp > 0);
  const avgMin = studied.length ? Math.round(studied.reduce((a, d) => a + Object.values(d.sec || {}).reduce((x, y) => x + y, 0), 0) / 60 / studied.length) : 0;
  const pct = a => a === null ? 'not measured yet' : Math.round(a * 100) + '%';
  sh.body.innerHTML = `<div class="list kv">
   <div class="row"><div class="row-t"><b>Arabic level</b><small>Level ${currentLevel()} · ${esc(LEVELS[currentLevel()])}</small></div></div>
   <div class="row"><div class="row-t"><b>Vocabulary</b><small>${c.mastered} mastered · ${c.learning + c.familiar} being learned · ${c.due} due</small></div></div>
   <div class="row"><div class="row-t"><b>Grammar weaknesses</b><small>${gw.length ? gw.map(w => esc(GRAM[w.k].t) + ' (' + Math.round(w.acc * 100) + '%)').join(' · ') : 'None recorded'}</small></div></div>
   <div class="row"><div class="row-t"><b>Pronunciation weaknesses</b><small>${pw.length ? pw.map(([ch, a]) => `<span class="ar">${ch}</span> ${Math.round(a * 100)}%`).join(' · ') : 'None recorded'}</small></div></div>
   <div class="row"><div class="row-t"><b>Listening ability</b><small>${pct(accOf('listening'))}</small></div></div>
   <div class="row"><div class="row-t"><b>Speaking ability</b><small>${pct(accOf('speaking'))} · ${S.prog.convoN} conversations</small></div></div>
   <div class="row"><div class="row-t"><b>Lesson history</b><small>${hist.length ? hist.map(([id, r]) => esc((LMAP[id] || {}).t || id) + ' ' + r.s + '%').join(' · ') : 'No lessons yet'}</small></div></div>
   <div class="row"><div class="row-t"><b>Common mistakes</b><small>${mis.length ? mis.map(m => mixed(m.c ? m.c : m.q)).join(' · ') : 'None yet'}</small></div></div>
   <div class="row"><div class="row-t"><b>Daily study time</b><small>About ${avgMin} min on days you study · goal ${S.profile.minutes} min</small></div></div></div>
   <p class="fine">This stays in your private storage. The tutor gets a short summary of it at the start of each conversation.</p>`;
}

/* ---------- settings ---------- */
function openSettings() {
  const p = S.profile; const s = p.settings;
  const sh = sheet({ title: 'Settings' });
  const tog = (k, t, d, on) => `<label class="tog"><span class="row-t"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span><input type="checkbox" data-k="${k}" ${on ? 'checked' : ''}><i></i></label>`;
  sh.body.innerHTML = `<div class="sect"><h3>You</h3><label class="fld"><span>Name</span><input class="inp nm" maxlength="40" value="${esc(p.name)}"></label></div>
   <div class="sect"><h3>Goals</h3><div class="fld"><span>Daily goal</span><div class="seg5 dg">${GOALS.map(([v, t]) => `<button data-v="${v}" class="${p.dailyXP === v ? 'on' : ''}">${t}<small>${v} XP</small></button>`).join('')}</div></div>
     <div class="fld"><span>Weekly goal</span><div class="seg3 wg">${[3, 5, 7].map(v => `<button data-v="${v}" class="${p.weeklyDays === v ? 'on' : ''}">${v} days</button>`).join('')}</div></div>
     <div class="fld"><span>Study time per day</span><div class="seg5 mn">${[5, 10, 15, 30, 45].map(v => `<button data-v="${v}" class="${p.minutes === v ? 'on' : ''}">${v}${v === 45 ? '+' : ''}<small>min</small></button>`).join('')}</div></div></div>
   <div class="sect"><h3>Courses</h3><div class="fld"><span>Main course</span><div class="seg3 mc">${COURSES.map(c => `<button data-v="${c.id}" class="${s.course === c.id ? 'on' : ''}">${esc(c.short)}</button>`).join('')}</div></div></div>
   <div class="sect"><h3>Learning</h3>${tog('translit', 'Show transliteration', 'Latin letters under Arabic', s.translit)}${tog('chatEnglish', 'Show tutor translations', 'Show English under the tutor’s messages by default', s.chatEnglish)}
     <div class="fld"><span>Audio speed</span><div class="seg3 rt">${[[0.75, 'Slow'], [0.9, 'Clear'], [1, 'Natural']].map(([v, t]) => `<button data-v="${v}" class="${s.rate === v ? 'on' : ''}">${t}</button>`).join('')}</div></div>
     ${gemSettingsHtml()}
     <div class="fld vsel" hidden><span>Voice</span><select class="inp vc"></select><p class="fine">Better voices: iPhone Settings › Accessibility › Spoken Content › Voices › Arabic. Download an Enhanced voice, then pick it here.</p><button class="btn ghost vt">Test voice</button></div></div>
   <div class="sect"><h3>Reminders</h3><p class="fine">Shown on your Home screen when you open the app.</p>${tog('r_daily', 'Daily reminder', 'When you haven’t studied yet today', s.remind.daily)}${tog('r_streak', 'Streak reminder', 'When your streak needs today’s study', s.remind.streak)}${tog('r_review', 'Review reminder', 'When words are due', s.remind.review)}${tog('r_goal', 'Goal reminder', 'When you’re close to your daily goal', s.remind.goal)}</div>
   <div class="sect"><h3>Data</h3><div class="list"><button class="row" data-open="studio">${ic('pen')}<div class="row-t"><b>Content studio</b><small>Backup, your words, AI content</small></div>${ic('chev')}</button></div></div>`;
  const P = () => S.profile, St = () => S.profile.settings;
  const nm = $('.nm', sh.body); nm.onchange = () => { if (nm.value.trim() && P()) { P().name = nm.value.trim(); Store.save('profile'); toast('Saved'); } };
  const seg = (cls, fn) => sh.body.querySelectorAll(cls + ' button').forEach(b => b.onclick = () => { if (!P()) return; sh.body.querySelectorAll(cls + ' button').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); Store.save('profile'); });
  seg('.dg', v => P().dailyXP = +v); seg('.wg', v => P().weeklyDays = +v); seg('.mn', v => P().minutes = +v); seg('.rt', v => St().rate = +v);
  gemSettingsBind(sh.body);
  const vsel = $('.vsel', sh.body), vc = $('.vc', sh.body);
  const fillV = () => { if (Voice.t) return; const vs = Voice.voices(); if (!vs.length) return; vsel.hidden = false; const cur = Voice.ss && Voice.ss.name;
    vc.innerHTML = vs.map(v => `<option value="${esc(v.name)}" ${v.name === cur ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join(''); };
  fillV(); try { speechSynthesis.addEventListener('voiceschanged', fillV); } catch (e) {}
  vc.onchange = () => { if (!P()) return; St().voice = vc.value; Voice.setVoice(vc.value); Store.save('profile'); Voice.say('مرحبًا، أنا صوتك الجديد.'); };
  $('.vt', sh.body).onclick = () => Voice.say('السلام عليكم، كيف حالك اليوم؟');
  seg('.mc', v => { St().course = v; const tr = P().tracks || (P().tracks = []); if (!tr.includes(v)) tr.push(v); learnCourse = null; });
  sh.body.querySelectorAll('.tog input').forEach(i => i.onchange = () => { if (!P()) return; const k = i.dataset.k; if (k.startsWith('r_')) St().remind[k.slice(2)] = i.checked; else St()[k] = i.checked; Store.save('profile'); });
  bindOpen(sh.body);
}

/* ---------- subscription (test mode) ---------- */
const FEATURES = [
 ['Lessons', 'Levels 1–2 + starter units', 'Full curriculum, Levels 1–6'],
 ['AI conversations', LIMITS.chat + ' a day', 'Unlimited'],
 ['Messages per conversation', String(LIMITS.msgs), 'Unlimited'],
 ['Pronunciation feedback', 'Overall score', 'Letter-by-letter with tips'],
 ['Reviews', 'Spaced repetition', '+ Smart review of your weak spots'],
 ['Grammar', 'Beginner and intermediate', '+ Advanced grammar and AI practice'],
 ['Writing checks', LIMITS.write + ' a day', 'Unlimited'],
 ['Analytics', 'Basic', 'Detailed reports'],
 ['Reading', 'Texts and stories', '+ AI articles at advanced level']
];
function paywall(reason) {
  const p = S.profile; const on = Prem.on();
  const why = { lesson: 'This lesson is part of Premium.', chat: 'You’ve used today’s free conversations.', write: 'You’ve used today’s free writing checks.', explain: 'You’ve used today’s free AI explanations.', review: 'Smart review is part of Premium.', grammar: 'Advanced grammar is part of Premium.', reading: 'AI articles are part of Premium.', msgs: 'Free conversations are limited to ' + LIMITS.msgs + ' messages.' }[reason];
  const sh = sheet({ title: on ? 'Your subscription' : 'Fasih Premium', back: !!reason });
  let plan = (p.premium && p.premium.plan) || 'year';
  const render = () => {
    const p = S.profile;
    sh.body.innerHTML = `<div class="pw-h"><div class="seal">${ic('crown')}</div><h2>${on ? 'Premium is active' : 'Learn without limits'}</h2>${why && !on ? `<p class="mute">${esc(why)}</p>` : ''}
      ${on ? `<p class="mute">${p.premium.plan === 'year' ? 'Annual' : 'Monthly'} plan since ${new Date(p.premium.since).toLocaleDateString()}. Renews ${new Date(p.premium.renews).toLocaleDateString()}.</p>` : ''}</div>
     <p class="note">Test mode — no payment is taken. Prices are samples until real billing is connected.</p>
     ${!on ? `<div class="plans"><button class="plan${plan === 'month' ? ' on' : ''}" data-p="month"><b>Monthly</b><span>29 SAR / month</span></button><button class="plan${plan === 'year' ? ' on' : ''}" data-p="year"><em>Best value</em><b>Annual</b><span>199 SAR / year</span><small>about 16.6 SAR a month · save 43%</small></button></div>` : ''}
     <div class="ftable"><div class="fr fh"><span></span><b>Free</b><b>Premium</b></div>${FEATURES.map(([f, a, b]) => `<div class="fr"><span>${esc(f)}</span><small>${esc(a)}</small><small class="pp">${esc(b)}</small></div>`).join('')}</div>
     <p class="fine c">The free plan stays useful: daily lessons, reviews and practice never stop.</p>`;
    sh.body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { plan = b.dataset.p; render(); });
    if (on) {
      sh.setFoot(`<div class="frow"><button class="btn ghost cancel">Cancel Premium</button><button class="btn pri switch">Switch to ${p.premium.plan === 'year' ? 'monthly' : 'annual'}</button></div>`);
      $('.cancel', sh.foot).onclick = async () => { if (await ask({ title: 'Cancel Premium?', body: 'You’ll go back to the free plan straight away (test mode). Your progress and AI lessons stay.', ok: 'Cancel Premium', cancel: 'Keep it', danger: true })) { S.profile.premium = { on: false, ended: Date.now() }; Store.save('profile'); toast('You’re on the free plan'); sh.close(); } };
      $('.switch', sh.foot).onclick = () => { const pr = S.profile.premium; pr.plan = pr.plan === 'year' ? 'month' : 'year'; pr.renews = Date.now() + (pr.plan === 'year' ? 365 : 30) * 864e5; Store.save('profile'); toast('Plan switched'); render(); };
    } else {
      sh.setFoot(`<button class="btn pri wide go">${ic('crown')} Start Premium (test mode)</button>`);
      $('.go', sh.foot).onclick = () => { S.profile.premium = { on: true, plan, since: Date.now(), renews: Date.now() + (plan === 'year' ? 365 : 30) * 864e5, test: true }; Store.save('profile'); toast('Premium is on', 'crown'); sh.close(); };
    }
  };
  render();
}

/* ---------- content studio ---------- */
function openStudio() {
  const sh = sheet({ title: 'Content studio', sub: 'Your words, AI-made content and data' });
  let tab = 'words';
  const render = () => {
    const gens = (S.custom.gens || []).map(id => ({ id, g: S.gen[id], L: LMAP[id] })).filter(x => x.L);
    sh.body.innerHTML = `<div class="seg"><button data-t="words" class="${tab === 'words' ? 'on' : ''}">My words</button><button data-t="ai" class="${tab === 'ai' ? 'on' : ''}">AI content</button><button data-t="data" class="${tab === 'data' ? 'on' : ''}">Data</button></div><div class="stb"></div>`;
    const b = $('.stb', sh.body);
    if (tab === 'words') {
      b.innerHTML = `<form class="addw"><h3>Add a word</h3><div class="g2"><input class="inp" name="ar" dir="rtl" lang="ar" placeholder="Arabic (e.g. كِتَابٌ)" required><input class="inp" name="en" placeholder="English meaning" required><input class="inp" name="tr" placeholder="Transliteration (optional)"><input class="inp" name="pos" placeholder="Part of speech (optional)"><input class="inp" name="pl" dir="rtl" placeholder="Plural (optional)"><input class="inp" name="root" dir="rtl" placeholder="Root, e.g. ك ت ب (optional)"><input class="inp full" name="ex" dir="rtl" placeholder="Example sentence (optional)"><input class="inp full" name="exEn" placeholder="Example in English (optional)"></div><button class="btn pri">${ic('plus')} Add word</button></form>
       <div class="sect"><h3>My words (${S.custom.words.length})</h3><div class="list">${S.custom.words.map(w => `<div class="row"><span class="ar v-ar">${esc(w.ar)}</span><div class="row-t"><b>${esc(w.en)}</b><small>${esc(w.tr || '')}</small></div><button class="ib del" data-id="${esc(w.id)}" aria-label="Delete">${ic('trash')}</button></div>`).join('') || '<p class="mute">No words yet. Words you add here join your reviews.</p>'}</div></div>`;
      $('.addw', b).onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); const w = Object.fromEntries([...f.entries()].map(([k, v]) => [k, String(v).trim()])); if (!hasAr(w.ar) || !w.en) return toast('Add the Arabic and the meaning'); if (S.custom.words.some(x => norm(x.ar) === norm(w.ar))) return toast('That word is already in your list'); addCustomWord(w); toast('Added', 'check'); render(); };
      b.querySelectorAll('.del').forEach(x => x.onclick = async () => { if (!(await ask({ title: 'Delete this word?', body: 'It will be removed from your words and reviews.', ok: 'Delete', danger: true }))) return; const id = x.dataset.id; S.custom.words = S.custom.words.filter(w => w.id !== id); markDel(S.custom, id); delete S.srs.c[id]; markDel(S.srs, id); registerCustom(); Store.save('custom'); Store.save('srs'); render(); });
    } else if (tab === 'ai') {
      const lbl = { new: 'Not reviewed', ok: 'Reviewed', flag: 'Flagged' };
      b.innerHTML = `<p class="mute">Lessons and articles written by AI. Check them, flag anything that looks wrong, regenerate or delete.</p>
       <div class="sect"><h3>AI lessons (${gens.length})</h3><div class="list">${gens.map(x => `<button class="row" data-g="${x.id}"><div class="row-t"><b>${esc(x.L.t)}</b><small>${esc(courseById(x.L.course).short)} · Level ${x.L.level}${x.g ? ' · ' + new Date(x.g.t).toLocaleDateString() : ''}</small></div><span class="pill ${x.g && x.g.status === 'flag' ? 'warn' : x.g && x.g.status === 'ok' ? 'good' : ''}">${x.g ? lbl[x.g.status] || 'Not reviewed' : 'Loading…'}</span>${ic('chev')}</button>`).join('') || '<p class="mute">None yet. AI lessons are built when you open a Level 3+ lesson.</p>'}</div></div>
       <div class="sect"><h3>AI articles (${S.custom.articles.length})</h3><div class="list">${S.custom.articles.map(a => `<div class="row"><div class="row-t"><b>${esc(a.t)}</b><small>${new Date(a.at).toLocaleDateString()}</small></div><button class="ib dela" data-id="${a.id}" aria-label="Delete">${ic('trash')}</button></div>`).join('') || '<p class="mute">None yet.</p>'}</div></div>`;
      b.querySelectorAll('[data-g]').forEach(x => x.onclick = () => reviewGen(x.dataset.g, render));
      b.querySelectorAll('.dela').forEach(x => x.onclick = async () => { if (!(await ask({ title: 'Delete this article?', ok: 'Delete', danger: true }))) return; S.custom.articles = S.custom.articles.filter(a => a.id !== x.dataset.id); markDel(S.custom, x.dataset.id); Store.save('custom'); render(); });
    } else {
      b.innerHTML = `<div class="sect"><h3>Backup</h3><p class="mute">Copy all your progress as text — paste it somewhere safe.</p><div class="frow"><button class="btn pri bkf">${ic('cloud')} Save backup file</button><button class="btn ghost copyb">${ic('copy')} Copy as text</button></div></div>
       <div class="sect"><h3>Restore</h3><p class="mute">Paste a backup to bring that progress back. It replaces what’s here now, on all your devices.</p><textarea class="inp rsx" rows="3" placeholder="Paste your backup text here"></textarea><label class="btn ghost rfl">${ic('plus')} Choose backup file<input type="file" class="rsf" accept=".json,application/json,text/plain" hidden></label><button class="btn ghost rsb">${ic('refresh')} Restore backup</button></div>
       <div class="sect"><h3>Sync</h3><p class="mute">${esc(syncNote()[1])}.</p>${Store.status !== 'ready' && !WEB ? `<button class="btn ghost resync">${ic('refresh')} Try to sync now</button>` : ''}</div>
       <div class="sect"><h3>Start over</h3><p class="mute">Erase all progress, words and settings and start again from onboarding.</p><button class="btn danger reset">${ic('trash')} Reset everything</button></div>`;
      $('.copyb', b).onclick = async () => { const data = JSON.stringify({ app: 'Fasih', v: 1, at: new Date().toISOString(), profile: S.profile, prog: S.prog, srs: S.srs, custom: S.custom, convos: S.convos }); try { await navigator.clipboard.writeText(data); toast('Backup copied', 'copy'); } catch (e) { const ta = document.createElement('textarea'); ta.value = data; ta.className = 'inp'; ta.rows = 6; b.querySelector('.copyb').after(ta); ta.select(); toast('Select and copy the text'); } };
      $('.bkf', b).onclick = saveBackupFile;
      $('.rsf', b).onchange = e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $('.rsx', b).value = String(r.result || ''); toast('File loaded — tap Restore backup'); }; r.readAsText(f); };
      const rs = $('.resync', b); if (rs) rs.onclick = async () => { await Store.connect(); render(); };
      $('.rsb', b).onclick = async () => {
        const raw = $('.rsx', b).value.trim(); if (!raw) return toast('Paste your backup text first');
        let d = null; try { d = JSON.parse(raw); } catch (e) {}
        const okObj = x => x && typeof x === 'object' && !Array.isArray(x);
        if (!okObj(d) || d.app !== 'Fasih' || !okObj(d.profile) || !d.profile.onboarded || !okObj(d.prog) || !okObj(d.srs)) return toast('That doesn’t look like a Fasih backup');
        if (!(await ask({ title: 'Restore this backup?', body: 'Your current progress will be replaced by the backup' + (d.at ? ' from ' + new Date(d.at).toLocaleDateString() : '') + ', on all your devices.', ok: 'Restore', danger: true }))) return;
        const ep = Date.now();
        S.custom.gens = []; Store.pruneGens();
        for (const k of DOCS) { const v = okObj(d[k]) ? clone(d[k]) : (k === 'profile' ? null : blank(k)); S[k] = Object.assign(v, { ep, u: ep }); }
        fixState(); Store.saveAll(); Store.flushAll();
        await Store.loadGens();
        closeAllSheets(); App.start(); toast('Backup restored', 'check');
      };
      $('.reset', b).onclick = async () => {
        if (!(await ask({ title: 'Reset everything?', body: 'This permanently erases your progress, words, AI lessons and settings on all your devices. It can’t be undone.', ok: 'Erase everything', danger: true }))) return;
        const gens = [...(S.custom.gens || [])];
        S.custom.gens = []; Store.pruneGens();
        for (const id of gens) await Store.removeGen(id);
        const ep = Date.now();
        S.profile = { onboarded: false, ep };
        for (const k of DOCS) if (k !== 'profile') S[k] = Object.assign(blank(k), { ep });
        S.gen = {}; fixState(); Store.saveAll(); Store.flushAll();
        closeAllSheets(); App.start();
      };
    }
    sh.body.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { tab = x.dataset.t; render(); });
  };
  render();
}
function reviewGen(id, after) {
  const g = S.gen[id], L = LMAP[id]; if (!g || !L) return toast('This lesson is still loading');
  const sh = sheet({ title: L.t, sub: 'AI lesson · review' });
  const ls = g.lesson;
  sh.body.innerHTML = `<div class="sect"><h3>Words</h3><div class="list">${ls.words.map(w => `<div class="row"><span class="ar v-ar">${esc(w.ar)}</span><div class="row-t"><b>${esc(w.en)}</b><small>${esc(w.tr)}${w.ex ? ' · ' : ''}<span class="ar">${esc(w.ex)}</span></small></div>${sayBtn(w.ar, 'sm')}</div>`).join('')}</div></div>
   <div class="sect"><h3>Sentences</h3>${exRows(ls.sents)}</div>
   <div class="sect"><h3>Questions</h3>${ls.gq.map(q => `<div class="gqv"><p>${mixed(q.q)}</p><ol>${q.o.map((o, i) => `<li class="${i === q.a ? 'good' : ''}">${mixed(o)}</li>`).join('')}</ol><p class="fine">${mixed(q.why)}</p></div>`).join('') || '<p class="mute">None</p>'}</div>
   ${ls.read ? `<div class="sect"><h3>Reading</h3><p class="ar ptext">${esc(ls.read.ar)}</p><p class="mute">${esc(ls.read.en)}</p></div>` : ''}`;
  sh.setFoot(`<div class="frow"><button class="btn ghost del">${ic('trash')}</button><button class="btn ghost regen">${ic('refresh')} Regenerate</button><button class="btn ghost flag">${ic('flag')} Flag</button><button class="btn pri ok">Looks good</button></div>`);
  $('.ok', sh.foot).onclick = () => { g.status = 'ok'; Store.saveGen(id); toast('Marked as reviewed'); sh.close(); after && after(); };
  $('.flag', sh.foot).onclick = () => { g.status = 'flag'; Store.saveGen(id); toast('Flagged'); sh.close(); after && after(); };
  const drop = async () => {
    await Store.removeGen(id); S.custom.gens = S.custom.gens.filter(x => x !== id); markDel(S.custom, id); Store.save('custom');
    const pre = genWid(id, '');
    for (const k of Object.keys(V)) if (k.startsWith(pre)) delete V[k];
    for (const k of Object.keys(S.srs.c)) if (k.startsWith(pre)) { delete S.srs.c[k]; markDel(S.srs, k); }
    Store.save('srs'); LX = null;
  };
  $('.del', sh.foot).onclick = async () => { if (!(await ask({ title: 'Delete this AI lesson?', body: 'It will be rebuilt next time you open it.', ok: 'Delete', danger: true }))) return; await drop(); sh.close(); after && after(); };
  $('.regen', sh.foot).onclick = async () => { if (!(await ask({ title: 'Regenerate this lesson?', body: 'The AI will write a new version.', ok: 'Regenerate' }))) return; await drop(); sh.close(); after && after(); openLesson(id); };
}

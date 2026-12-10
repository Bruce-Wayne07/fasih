/* Fasih — core: utilities, storage and sync, learning state, audio, microphone, AI, Arabic text tools */
'use strict';

/* ---------- small utilities ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clone = o => JSON.parse(JSON.stringify(o));
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
function dkey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function dnum(d = new Date()) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
function numToKey(n) { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
function keyToNum(k) { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
const plural = (n, w, p) => n + ' ' + (n === 1 ? w : (p || w + 's'));
const mins = sec => Math.round((sec || 0) / 60);

/* ---------- icons ---------- */
const ICONS = {
 home:'<path d="M3.5 10.2 12 3.5l8.5 6.7V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-6h-5.6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
 learn:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H19v-3M8 7h7"/>',
 practice:'<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
 speak:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4z"/><path d="M8.5 9.5h7M8.5 12.5h4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 play:'<path d="M4.5 9.5v5H8l4.5 4v-13L8 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-2 4-2 5-1-1-2-2-2-4-2 2-4 5-4 9a6 6 0 0 0 6 6z"/>',
 chev:'<path d="m9 5 7 7-7 7"/>',
 back:'<path d="m15 5-7 7 7 7"/>',
 bookmark:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
 send:'<path d="M4 12 20 4l-5 16-3.5-6.5z"/><path d="m11.5 13.5 3-3"/>',
 spark:'<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.9L12 18.5l-1.8-5.8-5.7-1.9L10.2 9z"/>',
 ear:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3.5" y="14" width="4" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4" height="6.5" rx="1.5"/>',
 read:'<path d="M2.5 5.5h6.5a3 3 0 0 1 3 3V20a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5.5H15a3 3 0 0 0-3 3V20a2.5 2.5 0 0 1 2.5-2.5h7z"/>',
 pen:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/>',
 grammar:'<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 wave:'<path d="M3 12h2M7 8.5v7M11 5v14M15 8v8M19 10.5v3"/>',
 cards:'<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
 refresh:'<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
 kbd:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M8 14h8"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 alpha:'<path d="M4 18 9 6l5 12M5.8 14h6.4M16 9h4v9"/>',
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
 bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z"/>',
 star:''
};
(function () { let d = ''; for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8 - Math.PI / 2, r = k % 2 ? 7.65 : 10; d += (k ? 'L' : 'M') + (12 + r * Math.cos(a)).toFixed(2) + ' ' + (12 + r * Math.sin(a)).toFixed(2); } ICONS.star = '<path d="' + d + 'Z"/>'; })();
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* ---------- platform capabilities ---------- */
/* The home-screen (GitHub) version runs outside Claude: no Claude AI or account sync there. */
const WEB = !!window.FASIH_WEB;
function capUse(name) {
  if (WEB) return Promise.resolve(typeof Gem !== 'undefined' && Gem.on() ? Gem.cap(name) : null);
  return new Promise(res => {
    let n = 0;
    (function go() {
      const c = window.claude;
      if (c && typeof c.use === 'function') {
        let p; try { p = c.use(name); } catch (e) { return res(null); }
        Promise.resolve(p).then(v => res(v || null), () => res(null));
      } else if (n++ < 60) setTimeout(go, 100);
      else res(null);
    })();
  });
}

/* ---------- local cache ---------- */
const LS = {
  get(k) { try { const v = localStorage.getItem('fasih1:' + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('fasih1:' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('fasih1:' + k); } catch (e) {} },
  clearAll() { try { Object.keys(localStorage).filter(k => k.startsWith('fasih1:')).forEach(k => localStorage.removeItem(k)); } catch (e) {} }
};

/* ---------- state ---------- */
const DOCS = ['profile', 'prog', 'srs', 'convos', 'custom'];
const S = { profile: null, prog: null, srs: null, convos: null, custom: null, gen: {} };
function blank(k) {
  switch (k) {
    case 'prog': return { lessons: {}, tested: {}, xp: 0, days: {}, ach: {}, skills: {}, mistakes: [], letters: {}, convoN: 0, longest: 0, reads: {}, u: 0 };
    case 'srs': return { c: {}, del: {}, u: 0 };
    case 'convos': return { list: [], u: 0 };
    case 'custom': return { words: [], gens: [], flags: {}, articles: [], del: {}, u: 0 };
    default: return null;
  }
}
function defaultSettings() { return { translit: true, rate: 0.9, course: 'fusha', remind: { daily: true, streak: true, review: true, goal: true }, chatEnglish: false }; }
function fixState() {
  S.prog = Object.assign(blank('prog'), S.prog || {});
  S.srs = Object.assign(blank('srs'), S.srs || {});
  S.convos = Object.assign(blank('convos'), S.convos || {});
  S.custom = Object.assign(blank('custom'), S.custom || {});
  if (S.profile) {
    S.profile.settings = Object.assign(defaultSettings(), S.profile.settings || {});
    S.profile.settings.remind = Object.assign(defaultSettings().remind, S.profile.settings.remind || {});
    S.profile.premium = S.profile.premium || { on: false };
  }
  const cut = dnum() - 200;
  for (const k of Object.keys(S.prog.days)) if (keyToNum(k) < cut) delete S.prog.days[k];
  registerCustom();
}

/* ---------- keeping devices in step ----------
   Every device keeps a full copy of each document. When two copies differ they are merged, so
   progress made on either device is kept. Deleted items leave a mark (id → +time deleted, or
   −time if added back later), and a reset or restore stamps a new epoch ("ep") so an old copy
   on another device can't bring erased data back. */
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  const s = JSON.stringify(v); return s === undefined ? 'null' : s;
}
function sameDoc(a, b) {
  if (!a || !b) return !a && !b;
  return canon(Object.assign({}, a, { u: 0 })) === canon(Object.assign({}, b, { u: 0 }));
}
function mergeMarks(a, b) {
  const o = Object.assign({}, a);
  for (const [id, v] of Object.entries(b || {})) if (!(id in o) || Math.abs(v) > Math.abs(o[id])) o[id] = v;
  const ks = Object.keys(o);
  if (ks.length > 400) ks.sort((x, y) => Math.abs(o[y]) - Math.abs(o[x])).slice(400).forEach(k => delete o[k]);
  return o;
}
const isDead = (marks, id) => ((marks && marks[id]) || 0) > 0;
function markDel(doc, id) { if (doc) (doc.del || (doc.del = {}))[id] = Date.now(); }
function markLive(doc, id) { if (doc && doc.del && doc.del[id] > 0) doc.del[id] = -Date.now(); }
function unionBy(first, second, key) {
  const seen = new Set(), out = [];
  for (const x of [...(first || []), ...(second || [])]) {
    const id = key ? x && x[key] : x;
    if (id == null || seen.has(id)) continue;
    seen.add(id); out.push(x);
  }
  return out;
}
/* An onboarded profile made after a reset counts as part of that reset's epoch or a later one. */
const epochOf = (k, d) => k === 'profile' && d.onboarded ? Math.max(d.ep || 0, d.createdAt || 0) : (d.ep || 0);
function mergeDoc(k, l, c) {
  if (!l || !c) return clone(l || c);
  const le = epochOf(k, l), ce = epochOf(k, c);
  if (le !== ce) return clone(le > ce ? l : c);
  const [o, n] = (c.u || 0) >= (l.u || 0) ? [l, c] : [c, l];   // o = older copy, n = newer copy
  const out = clone(n);
  const keys = f => new Set([...Object.keys(n[f] || {}), ...Object.keys(o[f] || {})]);
  if (k === 'srs') {
    out.del = mergeMarks(o.del, n.del); out.c = {};
    for (const id of keys('c')) {
      if (isDead(out.del, id)) continue;
      const a = (n.c || {})[id], b = (o.c || {})[id];
      out.c[id] = clone(!a ? b : !b ? a : ((b.n || 0) > (a.n || 0) || ((b.n || 0) === (a.n || 0) && (b.l || 0) > (a.l || 0))) ? b : a);
    }
  } else if (k === 'prog') {
    for (const f of ['xp', 'longest', 'convoN']) out[f] = Math.max(o[f] || 0, n[f] || 0);
    out.lessons = {};
    for (const id of keys('lessons')) {
      const a = (n.lessons || {})[id], b = (o.lessons || {})[id];
      out.lessons[id] = !a || !b ? clone(a || b) : { s: (b.t || 0) > (a.t || 0) ? b.s : a.s, b: Math.max(a.b || 0, b.b || 0), t: Math.max(a.t || 0, b.t || 0), n: Math.max(a.n || 0, b.n || 0) };
    }
    out.ach = Object.assign({}, o.ach, n.ach);
    out.reads = Object.assign({}, o.reads, n.reads);
    out.dlgs = {}; for (const id of keys('dlgs')) out.dlgs[id] = Math.max((n.dlgs || {})[id] || 0, (o.dlgs || {})[id] || 0);
    out.days = {};
    for (const dk of keys('days')) {
      const a = (n.days || {})[dk], b = (o.days || {})[dk];
      if (!a || !b) { out.days[dk] = clone(a || b); continue; }
      const d = {};
      for (const f of new Set([...Object.keys(a), ...Object.keys(b)])) {
        const x = a[f], y = b[f];
        if ((x && typeof x === 'object') || (y && typeof y === 'object')) {
          d[f] = {};
          for (const s of new Set([...Object.keys(x || {}), ...Object.keys(y || {})])) d[f][s] = Math.max(+((x || {})[s]) || 0, +((y || {})[s]) || 0);
        } else d[f] = Math.max(+x || 0, +y || 0);
      }
      out.days[dk] = d;
    }
    for (const f of ['skills', 'letters']) {
      out[f] = {};
      for (const t of keys(f)) { const a = (n[f] || {})[t], b = (o[f] || {})[t]; out[f][t] = clone(!a ? b : !b ? a : (b.n || 0) > (a.n || 0) ? b : a); }
    }
    const seen = new Set();
    out.mistakes = [...(n.mistakes || []), ...(o.mistakes || [])]
      .filter(m => { const key = (m.t || 0) + '|' + (m.q || '') + '|' + (m.a || ''); if (seen.has(key)) return false; seen.add(key); return true; })
      .sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, 100).map(clone);
  } else if (k === 'custom') {
    out.del = mergeMarks(o.del, n.del);
    const live = x => !isDead(out.del, typeof x === 'string' ? x : x.id);
    const seenAr = new Set();
    out.words = unionBy(n.words, o.words, 'id').filter(live).filter(w => { const a = norm(w.ar); if (seenAr.has(a)) return false; seenAr.add(a); return true; }).map(clone);
    out.gens = unionBy(n.gens, o.gens).filter(live);
    out.articles = unionBy(n.articles, o.articles, 'id').filter(live).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 20).map(clone);
    out.flags = Object.assign({}, o.flags, n.flags);
  } else if (k === 'convos') {
    out.list = unionBy(n.list, o.list, 'id').sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, 10).map(clone);
  }
  out.u = Math.max(l.u || 0, c.u || 0);
  return out;
}

const Store = {
  status: 'local', coll: null, uid: null, meta: {}, t: {}, busy: {}, again: {}, pending: new Set(), listeners: [],
  ok: {}, mine: {}, subs: [], onRemote: [], lastPull: 0,
  init() {
    this.meta = LS.get('meta') || {};
    for (const k of DOCS) { const v = LS.get('d:' + k); if (v) S[k] = v; }
    fixState();
    for (const id of S.custom.gens || []) { const g = LS.get('g:' + id); if (g) { S.gen[id] = g; registerGen(id); } }
  },
  has() { return !!(S.profile && S.profile.onboarded); },
  save(k) {
    const d = S[k]; if (!d) return;
    d.u = Date.now(); LS.set('d:' + k, d);
    if (this.status === 'ready') this.queue(k); else this.pending.add(k);
  },
  saveAll() { for (const k of DOCS) this.save(k); },
  saveGen(id) {
    const g = S.gen[id]; if (!g) return;
    g.u = Date.now(); LS.set('g:' + id, g);
    const key = 'gen_' + id;
    if (this.status === 'ready') this.queue(key); else this.pending.add(key);
  },
  queue(k) { clearTimeout(this.t[k]); this.t[k] = setTimeout(() => { this.t[k] = null; this.flush(k); }, 700); },
  flushAll() { for (const k of Object.keys(this.t)) if (this.t[k]) { clearTimeout(this.t[k]); this.t[k] = null; this.flush(k); } },
  async flush(k) {
    if (!this.coll) return;
    const gen = k.startsWith('gen_');
    // Never write a document before this device has read and merged the cloud copy.
    if (!gen && !this.ok[k]) { this.pending.add(k); return; }
    if (this.busy[k]) { this.again[k] = 1; return; }
    this.busy[k] = 1;
    try {
      const data = gen ? S.gen[k.slice(4)] : S[k];
      if (data) {
        const body = clone(data);
        if (!gen) { const m = this.mine[k] || (this.mine[k] = []); m.push(body.u || 0); if (m.length > 6) m.shift(); }
        await this.coll.doc(k).set(body);
      }
      if (this.status !== 'ready') this.setStatus('ready');
    } catch (e) { console.warn('Save failed', k, e); this.pending.add(k); this.setStatus('error'); this.later(); }
    this.busy[k] = 0;
    if (this.again[k]) { this.again[k] = 0; this.flush(k); }
  },
  async removeGen(id) {
    delete S.gen[id]; LS.del('g:' + id);
    if (this.coll) { try { await this.coll.doc('gen_' + id).delete(); } catch (e) {} }
  },
  setStatus(s) { this.status = s; this.listeners.forEach(f => { try { f(s); } catch (e) {} }); },
  retry() { return this.connect(); },
  /* Try to reconnect after a problem: 30 s, then 1, 2, 4 and at most 5 minutes apart. */
  later() {
    if (this.retryT) return;
    const wait = this.backoff = Math.min((this.backoff || 15000) * 2, 300000);
    this.retryT = setTimeout(() => {
      this.retryT = null;
      if (this.status === 'ready' || this.status === 'connecting') return;
      if (document.hidden) { this.wake = true; return; }
      this.connect().then(r => { if (r && r.ok) this.fire(); });
    }, wait);
  },
  async connect() {
    if (this.connecting) return this.connecting;
    this.connecting = this._connect();
    try { return await this.connecting; } finally { this.connecting = null; }
  },
  async _connect() {
    this.setStatus('connecting');
    const db = await capUse('db');
    if (!db) { this.setStatus('local'); return { ok: false }; }
    const user = await capUse('user');
    let id = null;
    try { id = user ? await withTimeout(Promise.resolve(user.id()), 15000) : null; } catch (e) {}
    if (!id) { this.setStatus('local'); return { ok: false }; }
    if (this.meta.uid && this.meta.uid !== id) {
      LS.clearAll(); this.meta = {};
      for (const k of DOCS) S[k] = k === 'profile' ? null : blank(k);
      S.gen = {}; fixState();
    }
    this.unlisten();
    this.uid = id; this.coll = db.collection('data/users/' + id); this.ok = {};
    let snaps;
    try { snaps = await withTimeout(Promise.all(DOCS.map(k => this.coll.doc(k).get())), 15000); }
    catch (e) { console.warn('Load failed', e); this.setStatus('error'); this.later(); return { ok: false, error: true }; }
    const prov = !this.meta.synced;
    const adopted = [];
    DOCS.forEach((k, i) => {
      const sn = snaps[i];
      const cached = !!(sn && sn.metadata && sn.metadata.fromCache);
      this.ok[k] = !cached;
      const c = sn && sn.exists ? clone(sn.data()) : null;
      const l = S[k]; const lHas = !!(l && (l.u || 0) > 0);
      if (!c) { if (lHas && !cached) this.pending.add(k); return; }
      // A profile made on this device before its first sync gives way to the account's real one.
      if (!lHas || (k === 'profile' && prov && c.onboarded)) { S[k] = c; LS.set('d:' + k, c); adopted.push(k); return; }
      const m = mergeDoc(k, l, c);
      const toCloud = !sameDoc(m, c);
      if (toCloud && (m.u || 0) <= (c.u || 0)) m.u = Math.max(Date.now(), (c.u || 0) + 1);
      if (!sameDoc(m, l)) adopted.push(k);
      S[k] = m; LS.set('d:' + k, m);
      if (toCloud) this.pending.add(k);
    });
    fixState();
    this.meta.synced = true; this.meta.uid = id; LS.set('meta', this.meta);
    this.backoff = 0; clearTimeout(this.retryT); this.retryT = null;
    this.setStatus('ready');
    const p = [...this.pending]; this.pending.clear(); p.forEach(k => this.queue(k));
    this.listen();
    await this.loadGens(); this.pruneGens();
    return { ok: true, adopted };
  },
  /* Live updates: other devices' saves arrive here while the app is open. */
  listen() {
    const coll = this.coll; if (!coll) return;
    for (const k of DOCS) {
      try {
        const un = coll.doc(k).onSnapshot(sn => { if (this.coll === coll) this.take(k, sn); }, e => { if (this.coll !== coll) return; console.warn('Live sync stopped', k, e && e.code); this.unlisten(); this.setStatus('error'); this.later(); });
        if (typeof un === 'function') this.subs.push(un);
      } catch (e) { console.warn('Live sync unavailable', e); }
    }
  },
  unlisten() { this.subs.forEach(u => { try { u(); } catch (e) {} }); this.subs = []; },
  /* A confirmed copy from the cloud: merge it in, and send back anything only this device had. */
  take(k, sn) {
    if (!sn || !sn.metadata || sn.metadata.fromCache || sn.metadata.hasPendingWrites) return false;
    const first = !this.ok[k]; this.ok[k] = true;
    let push = first && this.pending.delete(k), changed = false;
    const c = sn.exists ? clone(sn.data()) : null;
    const l = S[k];
    if (!c) { if (first && l && (l.u || 0) > 0) push = true; }
    else if (first || !(this.mine[k] || []).includes(c.u || 0)) {
      const m = mergeDoc(k, l, c);
      const toCloud = !sameDoc(m, c), toLocal = !sameDoc(m, l);
      if (toCloud && (m.u || 0) <= (c.u || 0)) m.u = Math.max(Date.now(), (c.u || 0) + 1);
      if (toCloud || toLocal) { S[k] = m; LS.set('d:' + k, m); }
      if (toCloud) push = true;
      changed = toLocal;
    }
    if (push) this.queue(k);
    if (changed) { fixState(); this.fire(); }
    return changed;
  },
  fire() {
    clearTimeout(this.fireT);
    this.fireT = setTimeout(async () => { await this.loadGens(); this.pruneGens(); this.onRemote.forEach(f => { try { f(); } catch (e) {} }); }, 250);
  },
  /* Called when the app comes back to the screen: fetch the latest copies (the live link can lag after sleep). */
  async pull() {
    if (this.status === 'error' || this.wake) { this.wake = false; const r = await this.connect(); if (r && r.ok) this.fire(); return; }
    if (this.status !== 'ready' || !this.coll || Date.now() - this.lastPull < 15000) return;
    this.lastPull = Date.now();
    try {
      const snaps = await withTimeout(Promise.all(DOCS.map(k => this.coll.doc(k).get())), 12000);
      DOCS.forEach((k, i) => this.take(k, snaps[i]));
    } catch (e) { console.warn('Refresh failed', e); }
  },
  async loadGens() {
    if (!this.coll) return;
    const need = (S.custom.gens || []).filter(id => !S.gen[id]);
    for (let i = 0; i < need.length; i += 6) {
      const part = need.slice(i, i + 6);
      const snaps = await Promise.all(part.map(id => this.coll.doc('gen_' + id).get().catch(() => null)));
      snaps.forEach((s, j) => { if (s && s.exists) { const g = clone(s.data()); S.gen[part[j]] = g; LS.set('g:' + part[j], g); registerGen(part[j]); } });
    }
  },
  /* Drop AI lessons this account no longer has (deleted on another device). */
  pruneGens() {
    const keep = new Set(S.custom.gens || []); let n = 0;
    for (const id of Object.keys(S.gen)) {
      if (keep.has(id)) continue;
      delete S.gen[id]; LS.del('g:' + id); n++;
      const pre = genWid(id, '');
      for (const w of Object.keys(V)) if (w.startsWith(pre)) delete V[w];
    }
    if (n) LX = null;
  }
};

/* ---------- vocabulary registries ---------- */
let LX = null;
function registerCustom() {
  for (const id of Object.keys(V)) if (V[id].course === 'mine') delete V[id];
  for (const w of (S.custom && S.custom.words) || []) V[w.id] = Object.assign({ topic: 'mine', course: 'mine', pos: '', pl: '', root: '', ex: '', exEn: '' }, w, { course: 'mine' });
  LX = null;
}
function genWid(lessonId, i) { return 'g_' + lessonId.replace(/[^a-z0-9]/gi, '_') + '_' + i; }
function registerGen(id) {
  const g = S.gen[id]; const L = LMAP[id];
  if (!g || !g.lesson) return;
  (g.lesson.words || []).forEach((w, i) => { V[genWid(id, i)] = Object.assign({}, w, { id: genWid(id, i), topic: (L && L.k) || 'vocabulary', course: L ? L.course : 'fusha', ai: 1 }); });
  LX = null;
}

/* ---------- course index ---------- */
let LESSONS = [], LMAP = {};
function indexCourses() {
  LESSONS = []; LMAP = {};
  COURSES.forEach(c => c.levels.forEach(lv => lv.units.forEach((u, ui) => u.l.forEach(l => {
    Object.assign(l, { course: c.id, level: lv.n, unit: ui, unitT: u.t, prem: !!(lv.prem || u.prem) });
    LESSONS.push(l); LMAP[l.id] = l;
  }))));
}
const courseById = id => COURSES.find(c => c.id === id) || COURSES[0];
const courseLessons = cid => LESSONS.filter(l => l.course === cid);
const isDone = id => !!S.prog.lessons[id];
const isTested = id => !!S.prog.tested[id];
const Prem = { on() { return !!(S.profile && S.profile.premium && S.profile.premium.on); } };
function lessonState(l) {
  if (isDone(l.id)) return 'done';
  if (isTested(l.id)) return 'tested';
  const list = courseLessons(l.course); const i = list.indexOf(l);
  const open = i <= 0 || isDone(list[i - 1].id) || isTested(list[i - 1].id) || (S.profile && S.profile.startAt === l.id);
  if (!open) return 'locked';
  if (l.prem && !Prem.on()) return 'premium';
  return 'open';
}
function nextLesson(cid) {
  const list = courseLessons(cid || (S.profile && S.profile.settings.course) || 'fusha');
  return list.find(l => !isDone(l.id) && !isTested(l.id)) || null;
}
function courseProgress(cid) {
  const list = courseLessons(cid); const d = list.filter(l => isDone(l.id) || isTested(l.id)).length;
  return { done: d, total: list.length, pct: list.length ? Math.round(100 * d / list.length) : 0 };
}
function currentLevel() {
  const n = nextLesson('fusha');
  if (!n) return 6;
  return Math.max(n.level, (S.profile && S.profile.level) || 1);
}
function lessonsDone() { return Object.keys(S.prog.lessons).length; }

/* ---------- learning state ---------- */
function day(k = dkey()) { const D = S.prog.days; return D[k] || (D[k] = { xp: 0, sec: {}, l: 0, rv: 0, rs: 0, sp: 0, c: 0, rd: 0, ai: {} }); }
function peekDay(k) { return S.prog.days[k] || null; }
function addXP(n) {
  if (!n) return;
  S.prog.xp += n; day().xp += n;
  const st = streak(); if (st > (S.prog.longest || 0)) S.prog.longest = st;
}
function streak() {
  const D = S.prog.days; const ok = n => { const d = D[numToKey(n)]; return d && d.xp >= 10; };
  let t = dnum(); if (!ok(t)) t--;
  let n = 0; while (ok(t)) { n++; t--; }
  return n;
}
function skill(tag, ok) {
  if (!tag) return;
  const s = S.prog.skills[tag] || (S.prog.skills[tag] = { c: 0, n: 0, h: '' });
  s.n++; if (ok) s.c++; s.h = (s.h + (ok ? '1' : '0')).slice(-20);
}
function accOf(tag) { const s = S.prog.skills[tag]; if (!s || !s.h) return null; let c = 0; for (const ch of s.h) if (ch === '1') c++; return c / s.h.length; }
function weakAreas() {
  const out = [];
  for (const [k, s] of Object.entries(S.prog.skills)) { if (!TAGS[k] || (s.h || '').length < 3) continue; out.push({ k, acc: accOf(k), n: s.n }); }
  return out.sort((a, b) => a.acc - b.acc || b.n - a.n);
}
function logMistake(m) { S.prog.mistakes.unshift(Object.assign({ t: Date.now() }, m)); if (S.prog.mistakes.length > 100) S.prog.mistakes.length = 100; }
function avgAcc(tags) { const v = tags.map(accOf).filter(x => x !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; }

/* ---------- spaced repetition ---------- */
const SRS = {
  card(id) { return S.srs.c[id]; },
  status(id) {
    const c = S.srs.c[id]; if (!c || !c.n) return 'new';
    const t = dnum();
    if (c.d <= t) return 'due';
    if (c.i >= 21) return 'mastered';
    if (c.i >= 6) return 'familiar';
    return 'learning';
  },
  see(id) {
    if (!V[id]) return;
    const t = dnum(); const c = S.srs.c[id];
    if (!c) { S.srs.c[id] = { i: 0, e: 250, d: t + 1, r: 0, n: 1, w: 0, l: t }; markLive(S.srs, id); }
  },
  grade(id, q) {
    if (!V[id]) return;
    const t = dnum();
    if (!S.srs.c[id]) markLive(S.srs, id);
    const c = S.srs.c[id] || (S.srs.c[id] = { i: 0, e: 250, d: t, r: 0, n: 0, w: 0, l: 0 });
    const sameDay = c.l === t && c.n > 0;
    c.n++;
    if (q === 0) { c.w++; c.r = 0; c.e = Math.max(130, c.e - 20); c.i = 0; c.d = t + 1; c.l = t; c.bad = t; return; }
    if (sameDay && c.r > 0) { c.l = t; return; }
    c.r++;
    let i;
    if (c.r === 1) i = q === 3 ? 3 : 1;
    else if (c.r === 2) i = q === 3 ? 6 : 3;
    else i = Math.round(Math.max(c.i, 1) * c.e / 100 * (q === 1 ? 0.6 : q === 3 ? 1.3 : 1));
    if (q === 1) c.e = Math.max(130, c.e - 15);
    if (q === 3) c.e = Math.min(320, c.e + 10);
    c.i = clamp(i, 1, 365); c.d = t + c.i; c.l = t;
  },
  known(id) { const t = dnum(); markLive(S.srs, id); S.srs.c[id] = { i: 10, e: 260, d: t + 7 + Math.floor(Math.random() * 10), r: 2, n: 1, w: 0, l: t, k: 1 }; },
  save(id, on) { this.see(id); const c = S.srs.c[id]; if (c) { c.sv = on ? 1 : 0; if (on && !c.n) c.n = 1; } },
  due() {
    const t = dnum();
    return Object.entries(S.srs.c).filter(([id, c]) => V[id] && c.n && c.d <= t).sort((a, b) => a[1].d - b[1].d || b[1].w - a[1].w).map(([id]) => id);
  },
  counts() {
    const o = { new: 0, learning: 0, familiar: 0, mastered: 0, due: 0 };
    for (const id of Object.keys(S.srs.c)) if (V[id]) o[this.status(id)]++;
    return o;
  },
  learned() { return Object.entries(S.srs.c).filter(([id, c]) => V[id] && c.n).length; }
};
const STATUS_LABEL = { new: 'New', learning: 'Learning', familiar: 'Familiar', mastered: 'Mastered', due: 'Needs review' };

/* ---------- activity time ---------- */
const Act = {
  cat: null, last: 0,
  set(cat) { this.ping(); this.cat = cat; this.last = Date.now(); },
  ping() {
    if (!this.cat || !S.prog) { this.last = Date.now(); return false; }
    const now = Date.now(); const dt = now - this.last; let got = false;
    if (dt > 0 && dt < 120000) { const d = day(); d.sec[this.cat] = (d.sec[this.cat] || 0) + Math.min(dt, 45000) / 1000; got = true; }
    this.last = now; return got;
  },
  stop() { this.ping(); this.cat = null; }
};
document.addEventListener('pointerdown', () => Act.ping(), true);
document.addEventListener('keydown', () => Act.ping(), true);

/* ---------- quotas (free tier) ---------- */
const LIMITS = { chat: 3, write: 5, explain: 10, msgs: 12 };
function quota(kind) { if (Prem.on()) return Infinity; const used = (day().ai || {})[kind] || 0; return Math.max(0, LIMITS[kind] - used); }
function useQuota(kind) { const d = day(); d.ai = d.ai || {}; d.ai[kind] = (d.ai[kind] || 0) + 1; Store.save('prog'); }

/* ---------- audio (text to speech) ---------- */
const Voice = {
  t: null, ss: null, ready: null, noLang: false, btn: null, stopReason: '',
  init() {
    this.ready = capUse('tts').then(t => {
      this.t = t;
      if (t) {
        try { t.onState(({ state, reason }) => { if (state === 'idle') { this.stopReason = reason || ''; this.mark(null); } }); } catch (e) {}
        document.body.classList.add('has-tts');
      } else this.initSS();
      return !!(this.t || this.ss);
    });
  },
  initSS() {
    if (!('speechSynthesis' in window)) { document.body.classList.add('no-tts'); return; }
    const pickV = () => { try { const v = this.pick(); if (v) { this.ss = v; document.body.classList.add('has-tts'); document.body.classList.remove('no-tts'); } } catch (e) {} };
    pickV(); try { speechSynthesis.onvoiceschanged = pickV; } catch (e) {}
    setTimeout(() => { if (!this.ss) document.body.classList.add('no-tts'); }, 2500);
  },
  available() { return !!(this.t || this.ss); },
  /* All Arabic voices on this device, best first: Premium/Enhanced/neural voices, then Saudi, then the rest. */
  voices() {
    let vs = []; try { vs = speechSynthesis.getVoices().filter(v => /^ar/i.test(v.lang)); } catch (e) {}
    const sc = v => (/premium/i.test(v.name) ? 40 : 0) + (/enhanced|neural|natural|online/i.test(v.name) ? 30 : 0) + (/google/i.test(v.name) ? 15 : 0)
      + (/ar[-_]SA/i.test(v.lang) ? 10 : 0) + (v.localService ? 2 : 0) - (/compact|eloquence/i.test(v.name) ? 20 : 0);
    return vs.sort((a, b) => sc(b) - sc(a));
  },
  pick() {
    const vs = this.voices(); const want = S.profile && S.profile.settings && S.profile.settings.voice;
    return (want && vs.find(v => v.name === want)) || vs[0] || null;
  },
  setVoice(name) { const v = this.voices().find(x => x.name === name); if (v) this.ss = v; },
  mark(btn) { if (this.btn && this.btn !== btn) this.btn.classList.remove('playing'); this.btn = btn; if (btn) btn.classList.add('playing'); },
  rate() { return (S.profile && S.profile.settings && S.profile.settings.rate) || 0.9; },
  async say(text, btn, opts = {}) {
    text = String(text || '').replace(/۝/g, '،').replace(/\s+/g, ' ').trim();
    if (!text) return false;
    const ok = await Promise.race([this.ready, sleep(5000).then(() => false)]);
    const rate = opts.rate || this.rate();
    if (this.t) {
      this.mark(btn); this.stopReason = '';
      try {
        await this.t.speak(text, this.noLang ? { rate } : { language: 'ar', rate });
        this.mark(null); return true;
      } catch (e) {
        const c = e && e.code;
        if (c === 'not_granted') { this.t = null; document.body.classList.remove('has-tts'); this.initSS(); toast('Audio is turned off for this app'); }
        else if (c === 'rate_limited') toast('Too much audio at once — wait a moment');
        else if (c !== 'busy' && this.stopReason !== 'viewer_stopped' && !this.noLang) {
          this.noLang = true;
          try { await this.t.speak(text, { rate }); this.mark(null); return true; } catch (e2) {}
        }
        this.mark(null); return false;
      }
    }
    if (this.ss) {
      return new Promise(res => {
        try {
          speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text); u.voice = this.ss; u.lang = this.ss.lang; u.rate = rate;
          u.onend = u.onerror = () => { this.mark(null); res(true); };
          this.mark(btn); speechSynthesis.speak(u);
        } catch (e) { this.mark(null); res(false); }
      });
    }
    if (!ok) toast('Audio isn’t available here');
    return false;
  },
  stop() { try { this.t && this.t.stop(); } catch (e) {} try { this.ss && speechSynthesis.cancel(); } catch (e) {} this.mark(null); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  Voice.say(b.getAttribute('data-say'), b, b.dataset.slow ? { rate: 0.7 } : {});
}, true);
const sayBtn = (ar, cls = '', label = 'Listen') => `<button class="say ${cls}" data-say="${esc(ar)}" aria-label="${label}">${ic('play')}</button>`;

/* ---------- microphone (dictation) ---------- */
const Mic = {
  d: null, cb: null, state: 'idle', denied: false,
  init() {
    capUse('dictation').then(d => {
      if (!d && WEB) d = webDictation();
      if (!d) return;
      this.d = d;
      try {
        d.onPartial(({ text }) => this.cb && this.cb.partial && this.cb.partial(text || ''));
        d.onFinal(({ text }) => this.cb && this.cb.final && this.cb.final(text || ''));
        d.onState(({ state, reason }) => { this.state = state; this.cb && this.cb.state && this.cb.state(state, reason); });
      } catch (e) { this.d = null; return; }
      document.body.classList.add('has-mic');
    });
  },
  ok() { return !!this.d && !this.denied; },
  start(cb) {
    this.cb = cb;
    let p;
    try { p = this.d.start(); } catch (e) { cb.state && cb.state('idle', 'error'); return; }
    Promise.resolve(p).catch(e => {
      const c = e && e.code;
      if (c === 'not_granted') { this.denied = true; document.body.classList.remove('has-mic'); toast('Microphone not allowed — you can type or self-check instead'); }
      cb.state && cb.state('idle', c || 'error');
    });
  },
  async stop() { try { await this.d.stop(); } catch (e) {} }
};

/* Browser speech recognition, shaped like Claude's dictation, for the home-screen version. */
function webDictation() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return null;
  let p = null, f = null, st = null, rec = null, last = '';
  const set = (state, reason) => st && st({ state, reason });
  return {
    onPartial(fn) { p = fn; }, onFinal(fn) { f = fn; }, onState(fn) { st = fn; },
    start() {
      return new Promise((resolve, reject) => {
        try { if (rec) rec.abort(); } catch (e) {}
        rec = new R(); rec.lang = 'ar-SA'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
        last = ''; let started = false, failed = null;
        rec.onstart = () => { started = true; set('listening'); resolve(); };
        rec.onresult = e => {
          let txt = '', fin = false;
          for (let i = 0; i < e.results.length; i++) { txt += e.results[i][0].transcript; if (e.results[i].isFinal) fin = true; }
          last = txt.trim();
          if (fin) f && f({ text: last }); else p && p({ text: last });
        };
        rec.onerror = e => {
          failed = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not_granted' : e.error === 'no-speech' ? 'no_speech' : 'error';
          if (!started) reject({ code: failed });
        };
        rec.onend = () => { set('idle', failed || 'stopped'); rec = null; };
        try { rec.start(); } catch (e) { reject({ code: 'error' }); }
      });
    },
    async stop() { try { rec && rec.stop(); } catch (e) {} }
  };
}

/* ---------- AI ---------- */
const AI = {
  s: null, ready: null,
  init() { this.ready = capUse('sample').then(s => { this.s = s; document.body.classList.add(s ? 'has-ai' : 'no-ai'); return !!s; }); },
  async ok() { return Promise.race([this.ready, sleep(8000).then(() => false)]); },
  err(e) {
    const c = e && e.code;
    if (c === 'not_granted') return 'AI is switched off for this app. Allow it when Claude asks, then try again.';
    if (c === 'rate_limited') return 'Too many AI requests right now — wait a minute and try again.';
    if (c === 'unavailable') return WEB ? 'AI features need your free Gemini key — add it in Profile › Settings.' : 'The AI tutor isn’t available in this view.';
    if (c === 'bad_key') return 'Your Gemini key didn’t work — check it in Settings.';
    if (c === 'network') return 'No internet connection — AI needs to be online.';
    if (c === 'parse' || c === 'invalid') return 'The AI’s answer came back incomplete. Please try again.';
    return 'The AI didn’t respond. Check your connection and try again.';
  },
  async text(input, opts = {}) {
    if (!(await this.ok())) throw { code: 'unavailable' };
    return this.s(input, Object.assign({ modelTier: 'default' }, opts));
  },
  async json(prompt, opts = {}) {
    if (!(await this.ok())) throw { code: 'unavailable' };
    const o = Object.assign({ modelTier: 'default' }, opts);
    try {
      const v = await this.s.json(prompt, o);
      if (v && typeof v === 'object') return v;
      throw { code: 'parse' };
    } catch (e) {
      if (e && (e.code === 'not_granted' || e.code === 'rate_limited' || e.code === 'unavailable')) throw e;
      const r = await this.s(prompt + '\n\nReply with the JSON object only — no other text.', o);
      const m = String((r && r.text) || '').match(/\{[\s\S]*\}/);
      if (!m) throw { code: 'parse' };
      try { return JSON.parse(m[0]); } catch (e2) { throw { code: 'parse' }; }
    }
  }
};

/* ---------- Arabic text tools ---------- */
const HAR_RE = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
function norm(s) {
  return String(s || '').replace(HAR_RE, '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^ء-ي\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
function normLat(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[ʿʾ'’`\-]/g, '').replace(/[^a-z ]/g, ' ').replace(/(.)\1+/g, '$1').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  a = [...a]; b = [...b];
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function sim(a, b) { if (!a && !b) return 1; return 1 - lev(a, b) / Math.max([...a].length, [...b].length); }
const hasAr = s => /[؀-ۿ]/.test(s || '');
function tokens(ar) { return String(ar).split(/\s+/).map(t => t.replace(/[،.؟!?,:؛«»"“”()\-—–۝]/g, '')).filter(t => t && hasAr(t)); }
function compareTyped(given, answer) {
  const g = norm(given), a = norm(answer);
  if (!g) return { ok: false, close: false };
  if (g === a) return { ok: true, exact: true };
  const d = lev(g.replace(/ /g, ''), a.replace(/ /g, ''));
  const L = a.replace(/ /g, '').length;
  if (d <= (L >= 10 ? 2 : L >= 6 ? 1 : 0)) return { ok: true, close: true };
  return { ok: false, close: d <= Math.ceil(L / 3) };
}

/* Approximate romanisation of fully vowelled Arabic (shown as “auto” transliteration). */
const RMAP = {'ب':'b','ت':'t','ث':'th','ج':'j','ح':'ḥ','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ','ع':'ʿ','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y','ء':'ʾ','ؤ':'ʾ','ئ':'ʾ'};
const SUN = 'تثدذرزسشصضطظلن';
const PUNCT = {'،':',','؟':'?','؛':';','«':'“','»':'”','۝':' ·'};
function romanize(text) {
  return String(text || '').split(/(\s+)/).map(w => /^\s+$/.test(w) ? ' ' : romWord(w)).join('').replace(/\s+/g, ' ').replace(/\s+([,?.;!”])/g, '$1').trim();
}
function romWord(w) {
  const m = w.match(/^([^ء-ْٰٱ]*)([\s\S]*?)([^ء-ْٰٱ]*)$/);
  if (!m || !m[2]) return w.replace(/[،؟؛«»۝]/g, c => PUNCT[c]);
  const pre = m[1].replace(/[،؟؛«»۝]/g, c => PUNCT[c]), post = m[3].replace(/[،؟؛«»۝]/g, c => PUNCT[c]);
  const core = m[2];
  const special = { 'الله': 'allāh', 'لله': 'lillāh', 'والله': 'wallāh', 'بالله': 'billāh', 'اللهم': 'allāhumma' };
  const nc = norm(core).replace(/ /g, '');
  if (special[nc]) return pre + special[nc] + post;
  const U = [];
  for (const ch of core) {
    if (/[ً-ْٰ]/.test(ch)) { if (U.length) U[U.length - 1].m += ch; }
    else if (/[ء-يٱ]/.test(ch)) U.push({ c: ch, m: '' });
  }
  const vow = u => { if (!u) return ''; const s = u.m; if (s.includes('ً')) return 'an'; if (s.includes('ٌ')) return 'un'; if (s.includes('ٍ')) return 'in'; if (s.includes('َ')) return 'a'; if (s.includes('ِ')) return 'i'; if (s.includes('ُ')) return 'u'; return ''; };
  let out = '', skipShadda = -1;
  for (let i = 0; i < U.length; i++) {
    const u = U[i], c = u.c, v = vow(u), sh = u.m.includes('ّ'), dag = u.m.includes('ٰ'), suk = u.m.includes('ْ');
    const prev = U[i - 1], next = U[i + 1];
    const prefixOk = i === 1 && 'وفبكل'.includes(U[0].c) && vow(U[0]);
    if ((c === 'ا' || c === 'ٱ') && (i === 0 || prefixOk) && !v && next && next.c === 'ل' && !vow(next) && U[i + 2]) {
      const n2 = U[i + 2];
      const lead = i === 0 ? 'a' : '-';
      if (n2.m.includes('ّ') && SUN.includes(n2.c) && n2.c !== 'ل') { out += lead + (RMAP[n2.c] || '') + '-'; skipShadda = i + 2; }
      else out += lead + 'l-';
      i += 1; continue;
    }
    if (c === 'ا' || c === 'ٱ') {
      if (i === 0) { out += v ? v.replace('n', '') : (next && next.c === 'ل' ? 'a' : 'i'); continue; }
      if (prev && prev.m.includes('ً')) continue;
      if (i === U.length - 1 && prev && prev.c === 'و' && (out.endsWith('ū') || out.endsWith('w'))) continue;
      if (!v && next && next.m.includes('ْ')) continue;
      if (out.endsWith('a')) out = out.slice(0, -1) + 'ā'; else out += 'ā';
      continue;
    }
    if (c === 'آ') { out += (i === 0 || out.endsWith('-')) ? 'ā' : 'ʾā'; continue; }
    if (c === 'أ' || c === 'إ') {
      const base = (i === 0 || out.endsWith('-')) ? '' : 'ʾ';
      out += base + (v || (suk ? '' : (c === 'إ' ? 'i' : 'a'))); continue;
    }
    if (c === 'ى') { if (prev && prev.m.includes('ً')) continue; if (out.endsWith('a')) out = out.slice(0, -1) + 'ā'; else out += 'ā'; continue; }
    if (c === 'ة') { if (v) out += 't' + v; else if (!out.endsWith('a')) out += 'a'; continue; }
    if (c === 'و' && !v && !sh && out.endsWith('u')) { out = out.slice(0, -1) + 'ū'; continue; }
    if (c === 'ي' && !v && !sh && out.endsWith('i')) { out = out.slice(0, -1) + 'ī'; continue; }
    let r = RMAP[c] || '';
    if (sh && skipShadda !== i) r = r + r;
    let vv = v;
    if (dag) vv = v === 'a' || !v ? 'ā' : v + 'ā';
    out += r + vv;
  }
  return pre + out + post;
}
function trOf(ar, given) { return given || romanize(ar); }

/* Speech evaluation (approximate: based on what the microphone heard) */
function letterUnits(ar) {
  const U = [];
  for (const ch of String(ar)) {
    if (/[ً-ٰٟ]/.test(ch)) { if (U.length) U[U.length - 1].d += ch; }
    else if (/[ء-ي]/.test(ch)) U.push({ c: ch, d: ch, n: norm(ch) || ch });
    else if (/\s/.test(ch) && U.length && !U[U.length - 1].sp) U.push({ sp: 1, d: ' ' });
  }
  return U;
}
function evalSpeech(targetAr, targetTr, heard) {
  heard = String(heard || '').trim();
  if (!heard) return { score: 0, empty: true };
  if (!hasAr(heard)) {
    const s = sim(normLat(targetTr || romanize(targetAr)).replace(/ /g, ''), normLat(heard).replace(/ /g, ''));
    return { score: Math.round(100 * s), latin: true };
  }
  const U = letterUnits(targetAr); const L = U.filter(u => !u.sp);
  const T = L.map(u => u.n), H = [...norm(heard).replace(/ /g, '')];
  const n = T.length, m = H.length;
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) D[i][0] = i; for (let j = 0; j <= m; j++) D[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (T[i - 1] === H[j - 1] ? 0 : 1));
  const res = new Array(n); let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (T[i - 1] === H[j - 1] ? 0 : 1)) { res[i - 1] = { st: T[i - 1] === H[j - 1] ? 'ok' : 'sub', got: H[j - 1] }; i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { res[i - 1] = { st: 'miss' }; i--; }
    else j--;
  }
  let k = 0; const units = U.map(u => u.sp ? u : Object.assign({}, u, res[k++]));
  const score = n ? Math.round(100 * Math.max(0, 1 - D[n][m] / Math.max(n, m))) : 0;
  return { score, units };
}
function speechLabel(score) { return score >= 85 ? ['ok', 'Correct pronunciation'] : score >= 60 ? ['mid', 'Needs improvement'] : ['bad', 'Incorrect']; }
function speechTips(units) {
  const tips = [];
  for (const u of units || []) {
    if (!u.c || u.st === 'ok' || !TIPS[u.c]) continue;
    if (u.st === 'sub' && CONFUSE[u.c] && !CONFUSE[u.c].includes(u.got) && u.got) { /* unrelated substitution — still useful */ }
    if (!tips.find(t => t.c === u.c)) tips.push({ c: u.c, t: TIPS[u.c] });
  }
  return tips.slice(0, 2);
}
function recordLetters(units) {
  for (const u of units || []) {
    if (!u.c || !HARD.includes(u.c)) continue;
    const k = 'L' + u.c.charCodeAt(0); const s = S.prog.letters[k] || (S.prog.letters[k] = { c: 0, n: 0 });
    s.n++; if (u.st === 'ok') s.c++;
  }
}

/* Word lookup for tap-to-translate: matches the letters, then checks the vowel marks so that
   words with the same letters but different vowels (e.g. سَافَرْتُ “I travelled” vs سَافَرَتْ “she travelled”) are not confused. */
function marksSeq(ar) { const out = []; for (const ch of String(ar)) { if (/[\u064B-\u0652\u0670]/.test(ch)) { if (out.length) out[out.length - 1] += ch; } else if (/[\u0621-\u064A\u0671]/.test(ch)) out.push(''); } return out; }
function vowelsCompatible(a, b) {
  const A = marksSeq(a), B = marksSeq(b);
  if (A.length !== B.length) return true;
  for (let i = 0; i < A.length - 1; i++) {
    const x = A[i], y = B[i]; if (!x || !y) continue;
    const xs = x.includes('\u0651'), ys = y.includes('\u0651');
    const xv = x.replace('\u0651', ''), yv = y.replace('\u0651', '');
    if (xs !== ys) return false;
    if (xv && yv && xv !== yv) return false;
  }
  return true;
}
function buildLX() {
  LX = new Map();
  const add = (k, id) => { if (!k) return; const a = LX.get(k); if (a) { if (!a.includes(id)) a.push(id); } else LX.set(k, [id]); };
  for (const w of Object.values(V)) { const n = norm(w.ar); if (!n) continue; add(n, w.id); if (!n.includes(' ') && n.startsWith('ال') && n.length > 3) add(n.slice(2), w.id); }
}
function lookup(tok) {
  if (!LX) buildLX();
  const clean = String(tok).replace(/[،.؟!?,:؛«»"“”()\-—–۝]/g, '');
  const n = norm(clean).replace(/ /g, ''); if (!n) return null;
  const M = marksSeq(clean);
  const fits = (id, pre, suf, al) => {
    const w = V[id]; if (w.ar.includes(' ')) return false;
    const A = M.slice(pre, M.length - suf); const B = marksSeq(w.ar);
    if (al && A.length) A[0] = A[0].replace('\u0651', '');
    if (A.length !== B.length) return true;
    for (let i = 0; i < A.length - 1; i++) {
      const x = A[i], y = B[i]; if (!x || !y) continue;
      if (x.includes('\u0651') !== y.includes('\u0651')) return false;
      const xv = x.replace('\u0651', ''), yv = y.replace('\u0651', '');
      if (xv && yv && xv !== yv) return false;
    }
    return true;
  };
  const alias = { 'لله': 'q_allah', 'الله': 'q_allah', 'بالله': 'q_allah', 'والله': 'q_allah', 'بسم': 'q_bism' };
  if (alias[n] && V[alias[n]]) return V[alias[n]];
  const direct = LX.get(n) || [];
  const exact = direct.find(id => V[id].ar.replace(/[،.؟!?]/g, '') === clean);
  if (exact) return V[exact];
  const comp = direct.filter(id => fits(id, 0, 0, false));
  if (comp.length) return V[comp[0]];
  const tries = [];
  const pushT = (t, pre, suf, al) => { if (t.length >= 2) tries.push({ t, pre, suf, al }); };
  const bases = [{ t: n, pre: 0 }];
  if (n.length > 3 && 'وفبلك'.includes(n[0])) bases.push({ t: n.slice(1), pre: 1 });
  for (const b of [...bases]) {
    if (b.t.startsWith('ال') && b.t.length > 3) bases.push({ t: b.t.slice(2), pre: b.pre + 2, al: 1 });
    if (b.t.startsWith('لل') && b.t.length > 3) bases.push({ t: b.t.slice(2), pre: b.pre + 2, al: 1 });
  }
  const suf = ['هما', 'كما', 'هم', 'هن', 'كم', 'نا', 'ها', 'ه', 'ك', 'ي'];
  for (const b of bases) {
    if (b.pre) pushT(b.t, b.pre, 0, b.al);
    for (const sx of suf) if (b.t.endsWith(sx) && b.t.length - sx.length >= 2) {
      const base = b.t.slice(0, -sx.length); pushT(base, b.pre, sx.length, b.al);
      if (base.endsWith('ت')) pushT(base.slice(0, -1) + 'ه', b.pre, sx.length, b.al);
    }
  }
  for (const tr of tries) {
    const ids = (LX.get(tr.t) || []).filter(id => fits(id, tr.pre, tr.suf, tr.al));
    if (ids.length) return Object.assign({}, V[ids[0]], { related: 1 });
  }
  return null;
}

/* ---------- achievements ---------- */
const ACH = [
 { id: 'first', t: 'First lesson', d: 'Complete your first lesson', test: () => lessonsDone() >= 1 },
 { id: 'placed', t: 'Placed', d: 'Finish the placement test', test: () => !!(S.profile && S.profile.placed) },
 { id: 'reader', t: 'Script reader', d: 'Finish the Arabic script unit', test: () => ['f1-1-1','f1-1-2','f1-1-3','f1-1-4','f1-1-5','f1-1-6'].every(id => isDone(id) || isTested(id)) },
 { id: 'l10', t: 'Ten lessons', d: 'Complete 10 lessons', test: () => lessonsDone() >= 10 },
 { id: 'l30', t: 'Thirty lessons', d: 'Complete 30 lessons', test: () => lessonsDone() >= 30 },
 { id: 'w50', t: '50 words', d: 'Learn 50 words', test: () => SRS.learned() >= 50 },
 { id: 'w200', t: '200 words', d: 'Learn 200 words', test: () => SRS.learned() >= 200 },
 { id: 'm25', t: 'Deep roots', d: 'Master 25 words', test: () => SRS.counts().mastered >= 25 },
 { id: 's3', t: 'Three-day streak', d: 'Study 3 days in a row', test: () => streak() >= 3 },
 { id: 's7', t: 'One week', d: 'Study 7 days in a row', test: () => streak() >= 7 },
 { id: 's30', t: 'One month', d: 'Study 30 days in a row', test: () => streak() >= 30 },
 { id: 'c1', t: 'First conversation', d: 'Finish a conversation with the tutor', test: () => S.prog.convoN >= 1 },
 { id: 'c10', t: 'Conversationalist', d: 'Finish 10 conversations', test: () => S.prog.convoN >= 10 },
 { id: 'perfect', t: 'Flawless', d: 'Score 100% on a lesson', test: () => Object.values(S.prog.lessons).some(l => l.b >= 100) },
 { id: 'texts', t: 'Bookworm', d: 'Read 10 texts', test: () => Object.keys(S.prog.reads).length >= 10 },
 { id: 'lv1', t: 'Beginner complete', d: 'Finish every Level 1 lesson', test: () => courseLessons('fusha').filter(l => l.level === 1).every(l => isDone(l.id) || isTested(l.id)) }
];
function checkAch() {
  const got = [];
  for (const a of ACH) if (!S.prog.ach[a.id] && a.test()) { S.prog.ach[a.id] = Date.now(); got.push(a); }
  if (got.length) { Store.save('prog'); got.forEach((a, i) => setTimeout(() => toast('Achievement: ' + a.t, 'star'), 400 + i * 2700)); }
}

/* ---------- learner profile (sent to the AI tutor) ---------- */
function learnerProfile() {
  const p = S.profile || {};
  const weak = weakAreas().filter(w => w.acc < 0.7).slice(0, 5).map(w => TAGS[w.k] + ' (' + Math.round(w.acc * 100) + '%)');
  const mis = S.prog.mistakes.slice(0, 6).map(m => (m.c ? '“' + m.q + '” → ' + m.c : m.q)).filter(Boolean);
  const known = Object.keys(S.srs.c).filter(id => V[id] && S.srs.c[id].n).slice(-60).map(id => V[id].ar).join('، ');
  return `Name: ${p.name || 'the student'}. Level: ${currentLevel()} — ${LEVELS[currentLevel()]}. Words learned: ${SRS.learned()}. ` +
    `Weak areas: ${weak.join('; ') || 'none recorded yet'}. Recent mistakes: ${mis.join(' | ') || 'none'}. ` +
    `Some words they know: ${known || 'very few yet'}. Goals: ${(p.goals || []).join(', ') || 'general fluency'}.`;
}

/* ---------- UI primitives ---------- */
function toast(msg, icon) {
  const t = $('#toast'); if (!t) return;
  t.innerHTML = (icon ? ic(icon) : '') + '<span></span>';
  t.querySelector('span').textContent = msg;
  t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600);
}
function ask({ title, body = '', ok = 'OK', cancel = 'Cancel', danger = false }) {
  return new Promise(res => {
    const el = document.createElement('div'); el.className = 'modal';
    el.innerHTML = `<div class="mbox" role="dialog" aria-modal="true"><h3></h3><p></p><div class="mrow">${cancel ? '<button class="btn ghost m-no"></button>' : ''}<button class="btn ${danger ? 'danger' : 'pri'} m-ok"></button></div></div>`;
    el.querySelector('h3').textContent = title; el.querySelector('p').textContent = body;
    el.querySelector('.m-ok').textContent = ok; if (cancel) el.querySelector('.m-no').textContent = cancel;
    document.body.appendChild(el);
    const done = v => { el.remove(); res(v); };
    el.querySelector('.m-ok').onclick = () => done(true);
    if (cancel) el.querySelector('.m-no').onclick = () => done(false);
    el.addEventListener('click', e => { if (e.target === el && cancel) done(false); });
    setTimeout(() => el.querySelector('.m-ok').focus(), 30);
  });
}
const Sheets = [];
function sheet({ title = '', sub = '', back = true, cls = '' } = {}) {
  const el = document.createElement('div'); el.className = 'sheet ' + cls;
  el.innerHTML = `<header class="sh-h"><button class="ib sh-x" aria-label="${back ? 'Back' : 'Close'}">${ic(back ? 'back' : 'x')}</button><div class="sh-tt"><div class="sh-t"></div><div class="sh-s"></div></div><div class="sh-a"></div></header><div class="sh-pb" hidden><i></i></div><div class="sh-b"><div class="sh-in"></div></div><footer class="sh-f" hidden><div class="in"></div></footer>`;
  $('#layer').appendChild(el);
  document.body.classList.add('sheet-open');
  const api = {
    el, body: $('.sh-in', el), foot: $('.sh-f .in', el), footer: $('.sh-f', el), actions: $('.sh-a', el), scroller: $('.sh-b', el),
    onClose: null, beforeClose: null, closed: false,
    title(t, s) { $('.sh-t', el).textContent = t || ''; $('.sh-s', el).textContent = s || ''; },
    progress(p) { const b = $('.sh-pb', el); b.hidden = p == null; if (p != null) b.firstChild.style.width = clamp(p, 0, 1) * 100 + '%'; },
    setFoot(html) { this.footer.hidden = !html; this.footer.className = 'sh-f'; this.foot.innerHTML = html || ''; },
    async tryClose() { if (this.beforeClose && !(await this.beforeClose())) return; this.close(); },
    close() {
      if (this.closed) return; this.closed = true;
      el.remove(); const i = Sheets.indexOf(api); if (i >= 0) Sheets.splice(i, 1);
      if (!Sheets.length) document.body.classList.remove('sheet-open');
      try { this.onClose && this.onClose(); } catch (e) { console.error(e); }
      if (!Sheets.length && typeof UI !== 'undefined') UI.refresh();
    }
  };
  api.title(title, sub);
  $('.sh-x', el).onclick = () => api.tryClose();
  Sheets.push(api);
  return api;
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('.modal')) return; const s = Sheets[Sheets.length - 1]; if (s) s.tryClose(); }
});
function closeAllSheets() { [...Sheets].reverse().forEach(s => s.close()); }

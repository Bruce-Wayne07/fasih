/* Fasih — app shell: navigation, theme, start-up and sync */
'use strict';

const TABS = { home: viewHome, learn: viewLearn, practice: viewPractice, speak: viewSpeak, profile: viewProfile };
const NAV = [['home', 'home', 'Home'], ['learn', 'learn', 'Learn'], ['practice', 'practice', 'Practice'], ['speak', 'speak', 'Speak'], ['profile', 'user', 'Profile']];
const UI = {
  tab: 'home', scrollCur: false,
  go(tab) {
    if (!TABS[tab]) tab = 'home';
    const changed = tab !== this.tab; this.tab = tab;
    if (location.hash !== '#' + tab) { try { history.replaceState(null, '', '#' + tab); } catch (e) { location.hash = tab; } }
    if (tab === 'learn' && changed) this.scrollCur = true;
    this.render();
    if (changed) window.scrollTo(0, 0);
  },
  render() {
    if (!Store.has()) return;
    const app = $('#app');
    try { app.innerHTML = '<main class="view"></main>'; TABS[this.tab]($('.view', app)); }
    catch (e) { console.error(e); app.innerHTML = `<main class="view"><div class="empty"><h2>Something went wrong</h2><p class="mute">${esc(String(e && e.message || e))}</p><button class="btn pri" onclick="location.reload()">Reload</button></div></main>`; }
    $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === this.tab));
    document.body.classList.add('ready');
  },
  refresh() { if (Store.has() && !Sheets.length) this.render(); }
};

const App = {
  started: false,
  boot() {
    applyTheme();
    indexCourses();
    Store.init();
    Voice.init(); Mic.init(); AI.init();
    $('#nav').innerHTML = `<div class="in">${NAV.map(([t, i, l]) => `<button data-tab="${t}">${ic(i)}<span>${l}</span></button>`).join('')}</div>`;
    $$('#nav button').forEach(b => b.onclick = () => { closeAllSheets(); UI.go(b.dataset.tab); });
    window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS[h] && h !== UI.tab) UI.go(h); });
    Store.listeners.push(s => { const el = $('.syncline span'); if (el) el.textContent = syncNote()[1]; });
    Store.onRemote.push(() => this.remote());
    this.connect();
    if (Store.has()) this.start();
    else {
      $('#app').innerHTML = `<div class="boot"><div class="seal">${ic('star', 'fill')}<span class="ar">ف</span></div><h1>Fasih</h1><p class="mute">Loading your progress…</p><div class="spin"></div></div>`;
      this.waitT = setTimeout(() => { if (!this.started) this.start(); }, 9000);
    }
  },
  async connect() {
    const r = await Store.connect();
    clearTimeout(this.waitT);
    if (!this.started) { this.start(); return; }
    if (r.ok && r.adopted && r.adopted.length) {
      registerCustom();
      const inOb = Sheets.some(s => s.el.classList.contains('ob'));
      if (!inOb && Store.has() && document.body.classList.contains('in-app')) toast('Progress synced from your account', 'cloud');
      this.remote();
    }
  },
  /* Something changed on another device (or after reconnecting): show it. */
  remote() {
    if (!this.started) return;
    const inApp = document.body.classList.contains('in-app');
    if (!Store.has()) { if (inApp) { closeAllSheets(); this.start(); } return; }
    if (Sheets.some(s => s.el.classList.contains('ob'))) { closeAllSheets(); this.enter(); toast('Welcome back — your progress is loaded', 'cloud'); return; }
    if (inApp) UI.refresh(); else this.enter();
  },
  start() {
    this.started = true;
    if (!Store.has()) {
      document.body.classList.remove('in-app');
      $('#app').innerHTML = `<div class="boot"><div class="seal">${ic('star', 'fill')}<span class="ar">ف</span></div><h1>Fasih</h1><p class="mute">Your personal Arabic teacher.</p></div>`;
      if (!Sheets.some(s => s.el.classList.contains('ob'))) openOnboarding(() => this.enter());
      return;
    }
    this.enter();
  },
  enter() {
    document.body.classList.add('in-app');
    const h = location.hash.slice(1);
    UI.tab = TABS[h] ? h : 'home';
    UI.render();
    checkAch();
  }
};

function applyTheme() {
  const root = document.documentElement; const mq = matchMedia('(prefers-color-scheme: dark)');
  const set = () => { const t = root.getAttribute('data-theme'); root.classList.toggle('dk', t ? t === 'dark' : mq.matches); };
  set();
  try { mq.addEventListener('change', set); } catch (e) { try { mq.addListener(set); } catch (e2) {} }
  new MutationObserver(set).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

if (window.visualViewport) {
  const vv = window.visualViewport;
  const fit = () => { if (vv.height > 200) { document.documentElement.style.setProperty('--vvh', vv.height + 'px'); document.documentElement.style.setProperty('--vvt', vv.offsetTop + 'px'); } };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit();
}
window.addEventListener('error', e => console.error('Fasih error:', e.message));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (Act.ping()) Store.save('prog'); Store.flushAll(); }
  else Store.pull();
});
window.addEventListener('pagehide', () => { if (Act.ping()) Store.save('prog'); Store.flushAll(); });
window.addEventListener('focus', () => Store.pull());
window.addEventListener('online', () => Store.pull());
App.boot();

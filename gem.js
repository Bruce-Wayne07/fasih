/* Fasih — Google Gemini for the home-screen version.
   Your own free API key is kept only on this phone (localStorage) and is never written into the app's files.
   It gives the same three things the Claude version gets from Claude: AI (tutor, Levels 3–6, checks), a natural voice, and a microphone that understands Arabic. */
'use strict';
const Gem = {
  API: 'https://generativelanguage.googleapis.com/v1beta/models/',
  M: { text: ['gemini-flash-latest', 'gemini-3.7-flash', 'gemini-3.5-flash', 'gemini-2.5-flash'],
       tts: ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'] },
  VOICES: [['Charon', 'Male, calm'], ['Orus', 'Male, firm'], ['Kore', 'Female, clear'], ['Aoede', 'Female, warm']],
  ls(k, v) { try { if (v === undefined) return localStorage.getItem('fasih-gem-' + k); if (v === null) localStorage.removeItem('fasih-gem-' + k); else localStorage.setItem('fasih-gem-' + k, v); } catch (e) { return null; } },
  key() { return (this.ls('key') || '').trim(); },
  on() { return !!(window.FASIH_WEB && this.key()); },
  voice() { return this.ls('voice') || 'Charon'; },
  order(kind) { const good = this.ls('m-' + kind); const l = this.M[kind].slice(); if (good && l.includes(good)) { l.splice(l.indexOf(good), 1); l.unshift(good); } return l; },

  async post(kind, body, key) {
    let last = { code: 'unavailable' };
    for (const m of this.order(kind)) {
      let r;
      try { r = await fetch(this.API + m + ':generateContent', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key || this.key() }, body: JSON.stringify(body) }); }
      catch (e) { throw { code: 'network' }; }
      if (r.ok) { this.ls('m-' + kind, m); return r.json(); }
      let msg = ''; try { const j = await r.json(); msg = (j.error && (j.error.message || j.error.status)) || ''; } catch (e) {}
      if (/API key not valid|API_KEY_INVALID|PERMISSION_DENIED/i.test(msg) || r.status === 401) throw { code: 'bad_key', msg };
      if (r.status === 429) { last = { code: 'rate_limited', msg }; continue; }
      last = { code: r.status === 404 || /not found|not supported|unknown name|is not available/i.test(msg) ? 'no_model' : 'error', msg };
    }
    throw last;
  },
  textOf(j) { try { return j.candidates[0].content.parts.map(p => p.text || '').join(''); } catch (e) { return ''; } },
  contents(input) {
    if (typeof input === 'string') return [{ role: 'user', parts: [{ text: input }] }];
    const out = [];
    (input || []).forEach(m => { const role = m.role === 'assistant' ? 'model' : 'user'; const t = typeof m.content === 'string' ? m.content : JSON.stringify(m.content);
      if (out.length && out[out.length - 1].role === role) out[out.length - 1].parts[0].text += '\n\n' + t; else out.push({ role, parts: [{ text: t }] }); });
    return out;
  },

  /* ---- shaped like Claude's capabilities, so the rest of the app works unchanged ---- */
  cap(name) { return name === 'sample' ? this.sample() : name === 'tts' ? this.tts() : name === 'dictation' ? this.dictation() : null; },

  sample() {
    const s = async (input, opts = {}) => {
      const j = await this.post('text', { contents: this.contents(input), generationConfig: { temperature: 0.7 } });
      const text = this.textOf(j); if (opts.onText) try { opts.onText({ text }); } catch (e) {}
      return { text };
    };
    s.json = async (prompt) => {
      const j = await this.post('text', { contents: this.contents(prompt), generationConfig: { temperature: 0.5, responseMimeType: 'application/json' } });
      const t = this.textOf(j); const m = t.match(/[\{\[][\s\S]*[\}\]]/); if (!m) throw { code: 'parse' };
      try { return JSON.parse(m[0]); } catch (e) { throw { code: 'parse' }; }
    };
    return s;
  },

  /* ---- natural voice, saved on the phone after the first play ---- */
  ctx: null, src: null,
  audio() {
    if (!this.ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; this.ctx = new C(); }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  },
  db: null,
  idb() {
    if (this.db) return this.db;
    this.db = new Promise(res => { try { const r = indexedDB.open('fasih-audio', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } });
    return this.db;
  },
  async cget(k) { const d = await this.idb(); if (!d) return null; return new Promise(res => { try { const q = d.transaction('a').objectStore('a').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); },
  async cput(k, v) { const d = await this.idb(); if (!d) return; try { d.transaction('a', 'readwrite').objectStore('a').put(v, k); } catch (e) {} },
  async clip(text, slow) {
    const k = this.voice() + (slow ? '|slow|' : '|') + text;
    let c = await this.cget(k);
    if (!c) {
      const say = (slow ? 'Read the following Arabic aloud slowly and very clearly, word by word, for a beginner. ' : 'Read the following Arabic aloud clearly and naturally, like a friendly teacher. ')
        + 'Pronounce every vowel mark exactly as written. Say only the text, nothing else:\n' + text;
      const j = await this.post('tts', { contents: [{ parts: [{ text: say }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: this.voice() } } } } });
      const part = (((j.candidates || [])[0] || {}).content || {}).parts || []; const d = part.find(p => p.inlineData);
      if (!d) throw { code: 'error' };
      const rate = +(String(d.inlineData.mimeType || '').match(/rate=(\d+)/) || [])[1] || 24000;
      c = { b: d.inlineData.data, rate }; this.cput(k, c);
    }
    return c;
  },
  /* Plays through a normal <audio> element (media sound), so it works whether the ringer/silent switch is on or off. */
  el: null,
  sess(t) { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch (e) {} },
  wav(c) {
    const bin = atob(c.b), n = bin.length, buf = new ArrayBuffer(44 + n), v = new DataView(buf), w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, c.rate, true); v.setUint32(28, c.rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n, true);
    const u8 = new Uint8Array(buf, 44); for (let i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([buf], { type: 'audio/wav' });
  },
  player() { if (!this.el) { this.el = new Audio(); this.el.setAttribute('playsinline', ''); this.el.preload = 'auto'; } return this.el; },
  play(c, onEnd) {
    this.sess('playback');
    const a = this.player(); this.halt();
    const url = URL.createObjectURL(this.wav(c)); let done = false;
    const fin = () => { if (done) return; done = true; a.onended = a.onerror = null; URL.revokeObjectURL(url); if (this.src === a) this.src = null; onEnd(); };
    a.onended = fin; a.onerror = fin; a.src = url; this.src = a;
    const p = a.play(); if (p && p.catch) p.catch(fin);
  },
  halt() { try { if (this.src) { const a = this.src; this.src = null; a.onended && a.onended(); a.pause(); } } catch (e) {} },
  phone(text, rate) {
    return new Promise(res => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const v = Voice.voices()[0]; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'ar-SA'; u.rate = rate || 0.9; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); } catch (e) { res(); } });
  },
  tts() {
    let st = null; let gen = 0;
    return {
      onState(fn) { st = fn; },
      speak: async (text, opts = {}) => {
        const my = ++gen, slow = (opts.rate || 0.9) < 0.8;
        try {
          const c = await this.clip(text, slow);
          if (my !== gen) return;
          await new Promise((res, rej) => { try { this.play(c, res); } catch (e) { rej(e); } });
        } catch (e) {
          if (my !== gen) return;
          if (e && e.code === 'rate_limited' && !this.warned) { this.warned = 1; toast('Natural voice limit reached for now — using the phone voice'); }
          await this.phone(text, opts.rate);
        }
        st && st({ state: 'idle', reason: 'done' });
      },
      stop: () => { gen++; this.halt(); try { speechSynthesis.cancel(); } catch (e) {} st && st({ state: 'idle', reason: 'viewer_stopped' }); }
    };
  },

  /* ---- microphone: record, then Gemini writes down exactly what you said (with vowel marks) ---- */
  last: null,
  dictation() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)) return null;
    let p = null, f = null, st = null, rec = null, stream = null, stopT = null, raf = 0;
    const set = (state, reason) => st && st({ state, reason });
    const G = this;
    const cleanup = () => { cancelAnimationFrame(raf); clearTimeout(stopT); try { stream && stream.getTracks().forEach(t => t.stop()); } catch (e) {} stream = null; setTimeout(() => G.sess('playback'), 300); };
    return {
      onPartial(fn) { p = fn; }, onFinal(fn) { f = fn; }, onState(fn) { st = fn; },
      async start() {
        G.sess('play-and-record');
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
        catch (e) { throw { code: e && e.name === 'NotAllowedError' ? 'not_granted' : 'error' }; }
        const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
        rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
        const chunks = []; let heard = false;
        rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
        rec.onstop = async () => {
          cleanup();
          const mime = (rec.mimeType || type || 'audio/mp4').split(';')[0];
          const blob = new Blob(chunks, { type: mime });
          if (!heard || blob.size < 1500) { set('idle', 'no_speech'); return; }
          set('busy');
          try {
            const b64 = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
            G.last = { b64, mime };
            const j = await G.post('text', { contents: [{ role: 'user', parts: [{ inlineData: { mimeType: mime, data: b64 } }, { text: 'Write down exactly what the speaker says, in Arabic script, with the vowel marks (harakat) they actually pronounced — including their mistakes. Do not correct, translate or add anything. If they speak no Arabic, write what you hear in Arabic letters. Output only the transcript.' }] }], generationConfig: { temperature: 0 } });
            const t = G.textOf(j).replace(/["“”]/g, '').trim();
            if (t) f && f({ text: t });
            set('idle', 'stopped');
          } catch (e) { if (e && e.code === 'rate_limited') toast('AI limit reached for now — try again in a minute'); set('idle', 'error'); }
        };
        try { /* stop automatically after a short pause in speech */
          const ctx = G.audio(); const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
          const data = new Uint8Array(an.fftSize); let quietSince = performance.now(); const t0 = performance.now();
          const tick = () => {
            if (!rec || rec.state !== 'recording') return;
            an.getByteTimeDomainData(data); let peak = 0; for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i] - 128));
            const now = performance.now();
            if (peak > 14) { heard = true; quietSince = now; }
            if ((heard && now - quietSince > 1500) || (!heard && now - t0 > 6000)) { try { rec.stop(); } catch (e) {} return; }
            raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        } catch (e) { heard = true; }
        stopT = setTimeout(() => { try { rec && rec.state === 'recording' && rec.stop(); } catch (e) {} }, 15000);
        rec.start(250); set('listening');
      },
      async stop() { try { if (rec && rec.state === 'recording') rec.stop(); } catch (e) {} }
    };
  },

  /* detailed pronunciation feedback on your last recording, like a teacher listening */
  async assess(expected) {
    if (!this.last) throw { code: 'error' };
    const j = await this.post('text', { contents: [{ role: 'user', parts: [{ inlineData: { mimeType: this.last.mime, data: this.last.b64 } }, { text:
`You are a kind, precise Arabic pronunciation teacher. The learner (an English speaker) tried to say: "${expected}".
Listen carefully to the recording. Judge: each consonant (especially ح ع ق خ غ ص ض ط ظ ث ذ), the vowel marks and long vowels, shadda, and natural rhythm.
Reply as JSON only: {"score": 0-100, "heard": "what they said in Arabic with harakat", "summary": "one encouraging sentence in English", "tips": [{"ar": "the word or letter", "t": "short practical tip in English"}]} — at most 3 tips, only for real mistakes.` }] }],
      generationConfig: { temperature: 0.3, responseMimeType: 'application/json' } });
    const t = this.textOf(j); const m = t.match(/\{[\s\S]*\}/); if (!m) throw { code: 'parse' };
    return JSON.parse(m[0]);
  },

  async test(key) {
    const out = { text: false, tts: false };
    const j = await this.post('text', { contents: [{ role: 'user', parts: [{ text: 'Reply with the single Arabic word: مرحبا' }] }] }, key); out.text = !!this.textOf(j);
    try { await this.post('tts', { contents: [{ parts: [{ text: 'Say: مرحبا' }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: this.voice() } } } } }, key); out.tts = true; } catch (e) { out.ttsErr = e.code; }
    return out;
  }
};
/* iPhone only allows sound after a tap: prime the player (and the mic's audio engine) on the first touch. */
['touchend', 'click'].forEach(ev => document.addEventListener(ev, () => {
  if (!Gem.on() || Gem.unlocked) return; Gem.unlocked = 1; Gem.sess('playback');
  try { const a = Gem.player(); a.src = URL.createObjectURL(Gem.wav({ b: btoa(String.fromCharCode(0, 0, 0, 0)), rate: 24000 })); a.muted = true; const p = a.play(); const un = () => { a.pause(); a.muted = false; }; p && p.then ? p.then(un, un) : un(); } catch (e) {}
  try { Gem.audio(); } catch (e) {}
}, { capture: true, passive: true }));

/* Settings section for the key */
function gemSettingsHtml() {
  if (!window.FASIH_WEB) return '';
  const on = Gem.on();
  return `<div class="sect gems"><h3>AI, voice & mic (Gemini)</h3>
   <p class="mute">${on ? 'Connected — the AI tutor, Levels 3–6, writing checks, natural voice and smart mic are on.' : 'Add your free Google Gemini key to turn on the AI tutor, Levels 3–6, a natural voice and a mic that understands Arabic.'}</p>
   ${on ? '' : `<input class="inp gk" type="password" autocomplete="off" placeholder="Paste your Gemini API key"><p class="fine">Get it at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → copy your key. It stays only on this phone.</p>`}
   <div class="frow">${on ? `<button class="btn ghost gt">Test</button><button class="btn ghost gx">Remove key</button>` : `<button class="btn pri gs">Save key</button>`}</div>
   ${on ? `<div class="fld"><span>Natural voice</span><select class="inp gv">${Gem.VOICES.map(v => `<option value="${v[0]}" ${v[0] === Gem.voice() ? 'selected' : ''}>${v[0]} — ${v[1]}</option>`).join('')}</select></div>` : ''}
   <p class="fine">Free plan: Google may use what you send to improve its AI, and there are daily limits — when you hit one, the app quietly falls back to the phone’s voice and mic.</p></div>`;
}
function gemSettingsBind(root) {
  const q = s => root.querySelector(s);
  if (q('.gs')) q('.gs').onclick = async () => {
    const k = (q('.gk').value || '').trim(); if (k.length < 20) return toast('Paste the whole key');
    q('.gs').disabled = true; toast('Checking your key…');
    try { const r = await Gem.test(k); Gem.ls('key', k); toast(r.tts ? 'Connected — restarting the app' : 'AI connected (voice not available on this key) — restarting', 'check'); setTimeout(() => location.reload(), 1200); }
    catch (e) { q('.gs').disabled = false; toast(e.code === 'bad_key' ? 'That key didn’t work: ' + (e.msg || 'check you copied all of it').slice(0, 120) : e.code === 'network' ? 'No connection — try again' : 'Couldn’t check the key: ' + (e.msg || e.code)); }
  };
  if (q('.gt')) q('.gt').onclick = async () => { toast('Testing…'); try { const r = await Gem.test(); toast(`AI ${r.text ? 'works' : 'failed'} · voice ${r.tts ? 'works' : 'unavailable (' + (r.ttsErr || '') + ')'}`); } catch (e) { toast('Test failed: ' + (e.msg || e.code)); } };
  if (q('.gx')) q('.gx').onclick = async () => { if (!(await ask({ title: 'Remove the Gemini key?', body: 'AI features, the natural voice and smart mic will switch off on this phone.', ok: 'Remove', danger: true }))) return; Gem.ls('key', null); location.reload(); };
  if (q('.gv')) q('.gv').onchange = e => { Gem.ls('voice', e.target.value); Voice.say('السَّلَامُ عَلَيْكُمْ، كَيْفَ حَالُكَ؟'); };
}

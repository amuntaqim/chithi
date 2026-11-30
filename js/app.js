(() => {
'use strict';

/* ================= সেটিং ================= */
// পাসওয়ার্ড এখন সার্ভারে (Vercel-এর CHITHI_PASSWORD) থাকে — এই ফাইলে আর কিছু বদলাতে হবে না।
const LS_LETTERS = 'chithi.letters.v1';
const LS_DRAFT = 'chithi.draft.v1';
const LS_PENDING = 'chithi.pending.v1';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const bn = n => Number(n).toLocaleString('bn-BD');

/* ================= আইকন ================= */
const UI = {
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
  left:'<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>',
  center:'<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>',
  right:'<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>',
  justify:'<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
  ul:'<path d="M10 6h10M10 12h10M10 18h10"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>',
  ol:'<path d="M11 6h9M11 12h9M11 18h9"/><path d="M4 4.5 5.2 4v4M3.8 13.5c0-1.2 2.4-1.2 2.4 0 0 1-2.4 1.6-2.4 2.5h2.4M3.8 19.2h2.2l-1.1 1.2c1 0 1.4.5 1.4 1.1 0 .9-1.3 1.3-2.5.9"/>',
  eraser:'<path d="m7 21-4.3-4.3a1 1 0 0 1 0-1.4l9.6-9.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1 0 1.4L11 21"/><path d="M22 21H7M5 11l9 9"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  color:'<path d="M6 16 12 3l6 13M8.2 11.5h7.6"/><rect class="bar" x="4" y="19" width="16" height="3" rx="1"/>',
  mark:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
  paper:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',
  down:'<path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-8 9"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  back:'<path d="m15 18-6-6 6-6"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  inbox:'<path d="M4 13 6 5h12l2 8"/><path d="M4 13v6h16v-6h-5l-1 2h-4l-1-2z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  flame:'<path d="M12 3c.6 3.2 4.5 5 4.5 9.6a4.5 4.5 0 0 1-9 0c0-1.7.8-2.8 1.7-3.8.4 1.3 1.1 1.8 1.8 1.8C11 8.8 10.7 5.6 12 3z"/>',
  chevR:'<path d="m9 6 6 6-6 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${UI[n]}</svg>`;
$$('[data-ico]').forEach(el => el.insertAdjacentHTML('afterbegin', ico(el.dataset.ico)));

/* ================= ডার্ক মোড ================= */
const THEME_KEY = 'chithi.theme';
const themeMeta = document.querySelector('meta[name="theme-color"]');
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  $$('.theme-toggle').forEach(b => {
    const label = t === 'dark' ? 'লাইট মোড' : 'ডার্ক মোড';
    b.innerHTML = b.classList.contains('with-label')
      ? `<span class="nico">${ico(t === 'dark' ? 'sun' : 'moon')}</span><span class="nm">${label}</span>`
      : ico(t === 'dark' ? 'sun' : 'moon');
    b.title = label; b.setAttribute('aria-label', label);
  });
  syncThemeColor();
  try { applySettings(); } catch {}
}
function syncThemeColor() {
  if (!themeMeta) return;
  const inHome = !$('#home').hidden, dark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeMeta.content = inHome ? '#16301f' : (dark ? '#121214' : '#efeeeb');
}
$$('.theme-toggle').forEach(b => b.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  applyTheme(next);
}));
applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

// চিঠিতে বসানোর ২ডি আইকন (ফ্ল্যাট রঙিন)
const STICKERS = [
  ['হৃদয়','<path fill="#e0405a" d="M16 28C6 21 3 15 3 10.5 3 6.9 5.9 4 9.5 4c2.7 0 5 1.5 6.5 3.8C17.5 5.5 19.8 4 22.5 4 26.1 4 29 6.9 29 10.5 29 15 26 21 16 28z"/>'],
  ['তারা','<path fill="#f6b83d" stroke="#e39a12" stroke-width="1.2" stroke-linejoin="round" d="m16 3 3.8 8.6 9.2 1-6.9 6.2 2 9.2L16 23.3 7.9 28l2-9.2L3 12.6l9.2-1z"/>'],
  ['ফুল','<g fill="#f08fb0"><circle cx="16" cy="8.5" r="5.5"/><circle cx="24" cy="14" r="5.5"/><circle cx="21" cy="23" r="5.5"/><circle cx="11" cy="23" r="5.5"/><circle cx="8" cy="14" r="5.5"/></g><circle cx="16" cy="16.5" r="4.5" fill="#f6c744"/>'],
  ['সূর্য','<g stroke="#f6b83d" stroke-width="2.6" stroke-linecap="round"><path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.5 6.5l2.8 2.8M22.7 22.7l2.8 2.8M25.5 6.5l-2.8 2.8M9.3 22.7l-2.8 2.8"/></g><circle cx="16" cy="16" r="7" fill="#f9c846"/>'],
  ['মেঘ','<path fill="#8ec5f5" d="M9.5 25a6 6 0 0 1-.9-11.9 8 8 0 0 1 15.3-1.6A6.5 6.5 0 0 1 23 25z"/><path fill="#b9dcfa" d="M9.5 25a6 6 0 0 1-.9-11.9A8 8 0 0 1 14 7.2 9 9 0 0 0 10 16a6 6 0 0 0 3 9z" opacity=".6"/>'],
  ['চাঁদ','<path fill="#f3c75a" d="M22 4a12.5 12.5 0 1 0 6 22.5A10 10 0 0 1 22 4z"/>'],
  ['পাতা','<path fill="#6aa84f" d="M5 27C5 13 13 6 27 5c0 14-6 22-20 22z"/><path d="M5 27 20 12" stroke="#3f7a2f" stroke-width="1.8" stroke-linecap="round"/>'],
  ['খাম','<rect x="3" y="7" width="26" height="18" rx="2.5" fill="#fff" stroke="#c0392b" stroke-width="2"/><path d="m3.8 8.5 12.2 9.5 12.2-9.5" fill="none" stroke="#c0392b" stroke-width="2" stroke-linejoin="round"/>'],
  ['ডাকবাক্স','<path fill="#d62828" d="M10 28V12a6 6 0 0 1 12 0v16z"/><rect x="12" y="13.5" width="8" height="2.6" rx=".8" fill="#3a0d0d"/><rect x="8" y="27" width="16" height="2.6" rx="1" fill="#8f1d1d"/><circle cx="16" cy="4.2" r="1.6" fill="#8f1d1d"/>'],
  ['পাখি','<polygon fill="#6e4529" points="7,17 1.5,23 9,22"/><ellipse cx="15" cy="18" rx="9" ry="7.5" fill="#8a5a3c"/><circle cx="22" cy="12" r="5.2" fill="#8a5a3c"/><ellipse cx="20.5" cy="18.5" rx="5" ry="5.2" fill="#f2762e"/><polygon fill="#f2b84b" points="26.6,11.3 30.5,12.6 26.6,13.9"/><circle cx="23.6" cy="11" r="1" fill="#222"/><path d="M13 25v3M17 25v3" stroke="#6e4529" stroke-width="1.5" stroke-linecap="round"/>'],
  ['গান','<path d="M12 24V8l14-3v16" fill="none" stroke="#5b6ee1" stroke-width="2.6" stroke-linejoin="round"/><circle cx="9" cy="24" r="3.6" fill="#5b6ee1"/><circle cx="23" cy="21" r="3.6" fill="#5b6ee1"/>'],
  ['চা','<path d="M6 12h17v8a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7z" fill="#fff" stroke="#a0522d" stroke-width="2"/><path d="M23 14h2.5a3.5 3.5 0 0 1 0 7H22.5" fill="none" stroke="#a0522d" stroke-width="2"/><path d="M11 8c0-2 2-2 2-4M17 8c0-2 2-2 2-4" fill="none" stroke="#b8a89a" stroke-width="1.8" stroke-linecap="round"/>'],
  ['হাসি','<circle cx="16" cy="16" r="12.5" fill="#f9d65c"/><circle cx="11.5" cy="13" r="1.7" fill="#7a4b00"/><circle cx="20.5" cy="13" r="1.7" fill="#7a4b00"/><path d="M10 19c2 4.2 10 4.2 12 0" fill="none" stroke="#7a4b00" stroke-width="2" stroke-linecap="round"/>'],
  ['কলম','<path d="M26 4C14 5 8 13 8 22l-3 6 6-3c9 0 17-6 15-21z" fill="#7aa7e0"/><path d="M5 28 19 13" stroke="#2f5fa8" stroke-width="1.8" stroke-linecap="round"/>'],
  ['ঘুড়ি','<polygon points="16,3 26,14 16,26 6,14" fill="#e94f6a"/><path d="M16 3v23M6 14h20" stroke="#fff" stroke-width="1.3" opacity=".8"/><path d="M16 26c-3 1-1 3-4 4s0 2-1 2" fill="none" stroke="#6b7d3a" stroke-width="1.6" stroke-linecap="round"/>'],
  ['কাগজের বিমান','<polygon points="3,15 29,4 22,28 16,19" fill="#fff" stroke="#4a90d9" stroke-width="2" stroke-linejoin="round"/><path d="m29 4-13 15v7l3.5-5" fill="none" stroke="#4a90d9" stroke-width="2" stroke-linejoin="round"/>']
];
const svgWrap = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${inner}</svg>`;
const svgURI = inner => 'data:image/svg+xml;utf8,' + encodeURIComponent(svgWrap(inner));

/* ================= ছোট সহায়ক ================= */
const toastEl = $('#toast'); let toastT;
function toast(msg, ms = 2200) {
  clearTimeout(toastT); toastEl.textContent = msg; toastEl.classList.add('show');
  if (ms) toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
}
const hideToast = () => { clearTimeout(toastT); toastEl.classList.remove('show'); };

const dlg = $('#dlg');
function ask(text, okLabel = 'ঠিক আছে') {
  return new Promise(res => {
    $('#dlgText').textContent = text; $('#dlgOk').textContent = okLabel; dlg.returnValue = '';
    dlg.addEventListener('close', () => res(dlg.returnValue === 'ok'), { once: true });
    dlg.showModal();
  });
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ================= পাসওয়ার্ড ও লগইন ================= */
const TOKEN_KEY = 'chithi.token.v1';
function readToken() {
  for (const st of [sessionStorage, localStorage]) {
    try {
      const raw = st.getItem(TOKEN_KEY); if (!raw) continue;
      const o = JSON.parse(raw);
      if (o && o.token && o.exp > Date.now()) return o.token;
      st.removeItem(TOKEN_KEY);
    } catch {}
  }
  return null;
}
const hasAuth = () => !!readToken();
function clearToken() { try { sessionStorage.removeItem(TOKEN_KEY); localStorage.removeItem(TOKEN_KEY); } catch {} }
function saveToken(o, remember) {
  clearToken();
  try { (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, JSON.stringify({ token: o.token, exp: o.exp })); } catch {}
}

const gate = $('#gate'), pw = $('#pw'), gateMsg = $('#gateMsg');
function gateError(text, shake) {
  gateMsg.textContent = text;
  if (shake) { gate.classList.remove('shake'); void gate.offsetWidth; gate.classList.add('shake'); pw.select(); }
}
gate.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('button[type=submit]', gate); btn.disabled = true; gateMsg.textContent = '';
  try {
    const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw.value }) });
    const d = await r.json().catch(() => ({}));
    if (r.ok && d.token) { saveToken(d, $('#remember').checked); unlock(); syncNow(); }
    else if (r.status === 401) gateError('পাসওয়ার্ড মেলেনি। আবার চেষ্টা করুন।', true);
    else if (r.status === 429) gateError('অনেকবার ভুল হয়েছে। ১৫ মিনিট পরে চেষ্টা করুন।');
    else if (d.error === 'not_configured') gateError('সার্ভারের সেটআপ বাকি: Vercel-এ CHITHI_PASSWORD ও Upstash Redis যোগ করে আবার ডিপ্লয় করুন।');
    else if (r.status === 404) gateError('সার্ভার (API) পাওয়া যাচ্ছে না — Vercel-এ ডিপ্লয় করা সাইটে খুলুন।');
    else gateError('সার্ভারে সমস্যা হয়েছে, একটু পরে আবার চেষ্টা করুন।');
  } catch { gateError('সংযোগ পাওয়া যাচ্ছে না। ইন্টারনেট দেখে আবার চেষ্টা করুন।'); }
  finally { btn.disabled = false; }
});
function unlock() {
  gate.hidden = true; $('#homeNav').hidden = false; $('#lockBtn').hidden = false;
  pw.value = ''; gateMsg.textContent = ''; updateCount();
}
function lockUI() {
  closeDetail(); closePops(); showView('home');
  gate.hidden = false; $('#homeNav').hidden = true; $('#lockBtn').hidden = true;
}
// লক করা: বাকি পরিবর্তন সিঙ্ক করে, তারপর এই ডিভাইস থেকে চিঠিগুলো সরিয়ে ফেলে (সার্ভারে থেকে যায়)
async function lock() {
  if (hasAuth()) await syncNow();
  if ((getPending() || []).length && !await ask('কিছু পরিবর্তন এখনও সিঙ্ক হয়নি। লক করলে এই ডিভাইস থেকে সেগুলো মুছে যাবে। তবুও লক করবেন?', 'লক করুন')) return;
  wipeLock();
}
function wipeLock() {
  [LS_LETTERS, LS_DRAFT, LS_PENDING].forEach(k => { try { localStorage.removeItem(k); } catch {} });
  clearToken(); newLetter(); setSync('—'); updateCount(); lockUI();
}
function sessionExpired() {
  clearToken(); lockUI(); gateError('সেশন শেষ হয়েছে — আবার পাসওয়ার্ড দিন।');
}
$('#lockBtn').addEventListener('click', lock);

function showView(name) {
  if (name !== 'home' && !hasAuth()) name = 'home';
  $('#home').hidden = name !== 'home'; $('#app').hidden = name !== 'app'; $('#lib').hidden = name !== 'lib';
  syncThemeColor(); window.scrollTo(0, 0);
}

/* ================= সংরক্ষণ ================= */
const loadAll = () => { try { return JSON.parse(localStorage.getItem(LS_LETTERS)) || []; } catch { return []; } };
function storeAll(a) {
  try { localStorage.setItem(LS_LETTERS, JSON.stringify(a)); return true; }
  catch { toast('জায়গা ভরে গেছে — কিছু চিঠি মুছুন অথবা PDF করে রাখুন', 3500); return false; }
}
const isFolder = x => x && x.k === 'f';
const live = () => loadAll().filter(x => !x.del && !isFolder(x));           // শুধু চিঠি
const liveFolders = () => loadAll().filter(x => !x.del && isFolder(x));     // শুধু ফোল্ডার
const byName = (a, b) => (a.name || '').localeCompare(b.name || '', 'bn');
const updateCount = () => { $('#homeCount').textContent = bn(live().length); };

// যেসব চিঠি এই ডিভাইসে বদলেছে কিন্তু সার্ভারে যায়নি
const getPending = () => { try { return JSON.parse(localStorage.getItem(LS_PENDING)); } catch { return null; } };
const setPending = a => { try { localStorage.setItem(LS_PENDING, JSON.stringify([...new Set(a)])); } catch {} };
const addPending = id => setPending([...(getPending() || []), id]);

function deleteLetter(id) {
  const list = loadAll().filter(x => x.id !== id);
  list.push({ id, del: true, t: Date.now() }); // "মোছা" চিহ্ন — যাতে অন্য ডিভাইসেও মুছে যায়
  if (storeAll(list)) { addPending(id); syncNow(); return true; }
  return false;
}

/* ================= সিঙ্ক ================= */
const syncEl = $('#syncState');
const setSync = t => { syncEl.textContent = t; const l = $('#libSync'); if (l) l.textContent = t; };
let syncPromise = null, syncAgain = false;
function syncNow() {
  if (!hasAuth()) return Promise.resolve();
  if (syncPromise) { syncAgain = true; return syncPromise; }
  syncPromise = doSync().finally(() => { syncPromise = null; if (syncAgain) { syncAgain = false; syncNow(); } });
  return syncPromise;
}
async function doSync() {
  setSync('সিঙ্ক হচ্ছে…');
  try {
    const local = new Map(loadAll().map(x => [x.id, x]));
    const send = (getPending() || []).map(id => local.get(id)).filter(Boolean);
    const r = await fetch('/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + readToken() },
      body: JSON.stringify({ letters: send })
    });
    if (r.status === 401) { sessionExpired(); return; }
    if (!r.ok) { const d = await r.json().catch(() => ({})); setSync(d.error === 'not_configured' ? 'সার্ভার সেটআপ বাকি' : 'সিঙ্ক হয়নি'); return; }
    const d = await r.json();

    // সার্ভার ও এই ডিভাইসের মধ্যে যেটা নতুন, সেটাই থাকে
    const now = new Map(loadAll().map(x => [x.id, x])), merged = new Map(now), replaced = new Set();
    (d.letters || []).forEach(sv => {
      const lv = merged.get(sv.id);
      if (!lv || sv.t > lv.t) { merged.set(sv.id, sv); replaced.add(sv.id); }
    });
    if (!storeAll([...merged.values()])) { setSync('সিঙ্ক হয়নি'); return; }
    const sentT = new Map(send.map(x => [x.id, x.t]));
    setPending((getPending() || []).filter(id => {
      if (replaced.has(id)) return false;
      const l = now.get(id);
      return l && !(sentT.has(id) && sentT.get(id) === l.t);
    }));

    updateCount(); renderLibraryIfOpen(); refreshOrganize();
    // অন্য ডিভাইসে বদলানো চিঠিটি এখানে খোলা থাকলে (এবং এখানে কিছু না বদলালে) হালনাগাদ করা
    if (cur.id && !dirty && replaced.has(cur.id) && !FLDS.includes(document.activeElement)) {
      const sv = merged.get(cur.id);
      if (sv.del) { newLetter(); toast('এই চিঠিটি অন্য ডিভাইস থেকে মুছে ফেলা হয়েছে'); }
      else { restore(sv); refreshMeta(); }
    }
    setSync('সিঙ্ক হয়েছে');
  } catch {
    setSync(navigator.onLine ? 'সিঙ্ক হয়নি' : 'অফলাইন — পরে সিঙ্ক হবে');
  }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncNow(); });
window.addEventListener('online', syncNow);
window.addEventListener('offline', () => setSync('অফলাইন — পরে সিঙ্ক হবে'));
setInterval(() => { if (!document.hidden) syncNow(); }, 60000);

/* ================= এডিটর ================= */
const paper = $('#paper');
const fDate = $('#fDate'), fSal = $('#fSal'), fBody = $('#fBody'), fClose = $('#fClose');
const FLDS = [fDate, fSal, fBody, fClose];
let cur = { id: null, folder: '', fav: false, c: null, pc: {} }, dirty = false, paperStyle = 'letter';
let lastFld = fBody, savedRange = null;

const PERIODS = h => h < 4 ? 'রাত' : h < 6 ? 'ভোর' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকাল' : h < 20 ? 'সন্ধ্যা' : 'রাত';
function fmtDate(d = new Date()) {
  return new Intl.DateTimeFormat('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}
function fmtTime(d = new Date()) {
  const h = d.getHours(), m = d.getMinutes();
  return `${PERIODS(h)} ${bn(h % 12 || 12)}:${m < 10 ? '০' + bn(m) : bn(m)}`;
}

const PAPERS = [
 ['letter','আকাশি','#f3f8fd','#2a2220'],['plain','সাদা','#fffdf9','#2a2220'],
 ['lined','রুল টানা','#fffdf9','#2a2220','none','','lines'],['grid','গ্রিড','#fffdf9','#2a2220','none','','grid'],
 ['dots','বিন্দু','#fffdf9','#2a2220','none','','dots'],['notebook','খাতা','#fffef6','#243044','none','','lines'],
 ['vintage','পুরোনো','#f0e2bd','#3b2a18','single','#9c7a45'],['kraft','বাদামি','#d2ad7a','#2b1d0e'],
 ['rose','গোলাপি','#fdeef1','#4a2330','double','#e58aa3'],['leaf','সবুজ','#eef6ea','#1f3a26','single','#6aa84f'],
 ['airmail','এয়ারমেইল','#fbf9f3','#2a2220','airmail','#d62f3b'],['classic','দাপ্তরিক','#ffffff','#1a1a1a','double','#1a1a1a'],
 ['dusk','গোধূলি','#ffd9c0','#4a2a2a'],['rain','বৃষ্টি','#e3eaf2','#20303f','single','#7f9ab5'],
 ['gold','সোনালী','#15120d','#f0dfb0','double','#c9a34a'],['night','রাত','#1c2130','#ece7df']];
const SIZES_P = { a4: [794, '1055/1491'], a5: [600, '1055/1491'], letter: [794, '8.5/11'], card: [794, '3/2'], square: [640, '1/1'] };
const LS_SET = 'chithi.settings.v1';
const SD = { accent: '', defPaper: 'letter', name: '', autoDate: 1, autoClose: 0, closeP: 'ইতি', comma: 1, spell: 0, autosave: 60, pdfA4: 0, q: 2, lock: 0 };
const S = { ...SD }; try { Object.assign(S, JSON.parse(localStorage.getItem(LS_SET)) || {}); } catch {}
function setPaper(k) { paperStyle = PAPERS.some(p => p[0] === k) ? k : 'letter'; applyPaper(); }
function applyPaper() {
  const p = PAPERS.find(x => x[0] === paperStyle), c = cur.pc || {}, z = SIZES_P[c.size] || SIZES_P.a4, st = paper.style;
  const set = (k, v) => (v == null || v === '') ? st.removeProperty(k) : st.setProperty(k, v);
  paper.className = 'paper p-' + paperStyle;
  set('--pbg', c.bg || p[2]); set('--ink', c.ink || p[3]); set('--frameC', c.frameC || p[5] || p[3]);
  set('--pw', z[0] + 'px'); set('--ratio', z[1]); set('--fsm', c.fs ? c.fs / 100 : ''); set('--lhm', c.lh ? c.lh / 100 : ''); set('--mar', c.mar ? c.mar + '%' : '');
  paper.dataset.frame = c.frame || p[4] || 'none'; paper.dataset.rule = c.rule || p[6] || 'none';
  refreshPaperUI();
}
const snap = () => ({ id: cur.id, date: fDate.innerHTML, sal: fSal.innerHTML, body: fBody.innerHTML, close: fClose.innerHTML, paper: paperStyle, pc: cur.pc || {}, t: Date.now(), c: cur.c || Date.now(), folder: cur.folder || '', fav: !!cur.fav });
function cleanHTML(html) { // সার্ভার থেকে আসা লেখায় স্ক্রিপ্ট/ইভেন্ট অ্যাট্রিবিউট থাকলে বাদ
  const t = document.createElement('template'); t.innerHTML = html || '';
  t.content.querySelectorAll('script,iframe,object,embed,link,meta,style,form').forEach(n => n.remove());
  t.content.querySelectorAll('*').forEach(el => [...el.attributes].forEach(a => {
    const n = a.name.toLowerCase(), v = a.value.trim().toLowerCase();
    if (n.startsWith('on') || ((n === 'src' || n === 'href') && v.startsWith('javascript:'))) el.removeAttribute(a.name);
  }));
  return t.innerHTML;
}
function restore(s) {
  fDate.innerHTML = cleanHTML(s.date); fSal.innerHTML = cleanHTML(s.sal); fBody.innerHTML = cleanHTML(s.body); fClose.innerHTML = cleanHTML(s.close);
  cur.pc = { ...(s.pc || {}) }; setPaper(s.paper || 'letter'); cur.id = s.id || null;
  cur.folder = s.folder || ''; cur.fav = !!s.fav; cur.c = s.c || s.t || null; refreshOrganize();
}
const textOf = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.trim(); };
function isEmpty() {
  return !textOf(fSal.innerHTML) && !textOf(fBody.innerHTML) && !textOf(fClose.innerHTML) && !fBody.querySelector('img');
}
function newLetter(folder = '') {
  cur.id = null; cur.folder = folder; cur.fav = false; cur.c = null; refreshOrganize(); fDate.innerHTML = S.autoDate ? fmtDate() : ''; fSal.innerHTML = ''; fBody.innerHTML = ''; fClose.innerHTML = ''; cur.pc = {}; setPaper(S.defPaper); if (S.autoClose) setClose(S.closeP, false);
  dirty = false; refreshMeta(); saveDraft();
}
const saveDraft = () => { try { localStorage.setItem(LS_DRAFT, JSON.stringify({ ...snap(), dirty })); } catch {} };
let draftT; const queueDraft = () => { clearTimeout(draftT); draftT = setTimeout(saveDraft, 500); };

function refreshMeta() {
  $('#docTitle').textContent = isEmpty() ? 'নতুন চিঠি' : titleOf({ sal: fSal.innerHTML, body: fBody.innerHTML });
  const txt = [fSal, fBody, fClose].map(f => f.innerText).join(' ').trim();
  const n = txt ? txt.split(/\s+/).length : 0;
  $('#wordCount').textContent = `${bn(n)} শব্দ`;
  $('#status').textContent = dirty ? 'অসংরক্ষিত' : (cur.id ? 'সংরক্ষিত' : (isEmpty() ? 'নতুন' : 'অসংরক্ষিত'));
}
function markDirty() { dirty = true; refreshMeta(); queueDraft(); }

function titleOf(s) {
  let t = textOf(s.sal).replace(/[,،\s]+$/, '');
  if (!t) t = textOf(s.body).slice(0, 28);
  return t || 'শিরোনামহীন চিঠি';
}

async function save(silent) {
  if (isEmpty()) { if (!silent) toast('আগে কিছু লিখুন'); return; }
  const list = loadAll(), s = snap();
  if (!s.id) s.id = uid();
  s.c = cur.c || s.t;
  const i = list.findIndex(x => x.id === s.id);
  if (i >= 0) list[i] = s; else list.unshift(s);
  if (storeAll(list)) {
    addPending(s.id); cur.id = s.id; cur.c = s.c; dirty = false; saveDraft(); refreshMeta(); updateCount(); renderLibraryIfOpen(); if (!silent) toast('সংরক্ষিত হয়েছে'); syncNow();
  }
}
async function removeCurrent() {
  const saved = cur.id && live().some(x => x.id === cur.id);
  if (!saved && isEmpty()) { toast('মোছার মতো কিছু নেই'); return; }
  const ok = await ask(saved ? 'এই চিঠিটি মুছে ফেলবেন? আর ফিরে পাওয়া যাবে না।' : 'এই লেখাটুকু মুছে ফেলবেন?', 'মুছুন');
  if (!ok) return;
  if (saved) { deleteLetter(cur.id); updateCount(); renderLibraryIfOpen(); }
  newLetter(); toast('মুছে ফেলা হয়েছে');
}
async function confirmDiscard() {
  if (dirty && !isEmpty()) return ask('বর্তমান চিঠির অসংরক্ষিত পরিবর্তন হারিয়ে যাবে। এগিয়ে যাবেন?', 'এগিয়ে যান');
  return true;
}

/* ---------- ক্ষেত্রগুলোর আচরণ ---------- */
function normalize(f) { if (!f.textContent.trim() && !f.querySelector('img')) f.innerHTML = ''; }
FLDS.forEach((f, i) => {
  f.addEventListener('input', () => { normalize(f); markDirty(); });
  f.addEventListener('paste', e => {
    e.preventDefault();
    let t = (e.clipboardData || window.clipboardData).getData('text/plain');
    if (f === fSal) t = t.replace(/\s*\n+\s*/g, ' ');
    document.execCommand('insertText', false, t);
  });
  if (f === fSal) f.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); if (S.comma && f.textContent.trim() && !/[,،:!?]$/.test(f.textContent.trim())) f.textContent = f.textContent.trim() + ','; FLDS[i + 1].focus(); markDirty(); }
  });
});
document.addEventListener('selectionchange', () => {
  const sel = getSelection(); if (!sel.rangeCount) return;
  const r = sel.getRangeAt(0), f = FLDS.find(x => x.contains(r.commonAncestorContainer));
  if (f) { lastFld = f; savedRange = r.cloneRange(); updateToggles(); }
});
function focusFld() {
  if (!FLDS.includes(document.activeElement)) {
    lastFld.focus();
    if (savedRange) { const s = getSelection(); s.removeAllRanges(); s.addRange(savedRange); }
  }
}
function cmd(name, val = null) {
  focusFld(); document.execCommand('styleWithCSS', false, true); document.execCommand(name, false, val); markDirty();
}
const TOGGLES = ['bold', 'italic', 'underline', 'strikeThrough', 'justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull', 'insertUnorderedList', 'insertOrderedList'];
function updateToggles() {
  $$('[data-cmd]').forEach(b => {
    if (!TOGGLES.includes(b.dataset.cmd)) return;
    let on = false; try { on = document.queryCommandState(b.dataset.cmd); } catch {}
    b.setAttribute('aria-pressed', on);
  });
}
function insertText(t) { focusFld(); document.execCommand('insertText', false, t); markDirty(); }
function insertSticker(inner) {
  focusFld();
  document.execCommand('insertHTML', false, `<img class="ic" alt="" draggable="false" src="${svgURI(inner)}">`);
  markDirty();
}
function applySize(m) {
  focusFld();
  if (getSelection().isCollapsed) { toast('আগে লেখাটুকু বেছে নিন'); return; }
  document.execCommand('styleWithCSS', false, false);
  document.execCommand('fontSize', false, '7');
  $$('font[size="7"]', lastFld).forEach(f => {
    const s = document.createElement('span');
    s.style.fontSize = `calc(var(--fs) * ${m})`;
    while (f.firstChild) s.appendChild(f.firstChild);
    $$('[style*="font-size"]', s).forEach(x => { x.style.fontSize = ''; });
    f.replaceWith(s);
  });
  markDirty();
}

/* ---------- টুলবার ও পপওভার ---------- */
const COLORS = ['#2a2220', '#9b0008', '#d62828', '#e67e22', '#c9971c', '#6b7d3a', '#2e7d4f', '#1b8a8f', '#2f86e3', '#1a3f8f', '#7b3fa0', '#d6457a'];
const MARKS = ['#fff3a3', '#ffd6e1', '#cfe6ff', '#d8f0c8', '#ffe0b8', 'none'];
const SIZES = [['ছোট', .85], ['সাধারণ', 1], ['বড়', 1.3], ['আরও বড়', 1.7], ['শিরোনাম', 2.2]];

const SECTIONS = [
  ['লেখা', [
    { p: 'size', h: '<span class="tx">আ</span>', l: 'মাপ', t: 'লেখার মাপ' },
    { c: 'bold', h: '<span class="tx">B</span>', l: 'গাঢ়', t: 'গাঢ়' },
    { c: 'italic', h: '<span class="tx" style="font-style:italic">I</span>', l: 'বাঁকা', t: 'বাঁকা' },
    { c: 'underline', h: '<span class="tx" style="text-decoration:underline">U</span>', l: 'দাগ', t: 'নিচে দাগ' },
    { c: 'strikeThrough', h: '<span class="tx" style="text-decoration:line-through">S</span>', l: 'কাটা', t: 'মাঝ দাগ' }]],
  ['রঙ', [
    { p: 'color', i: 'color', l: 'লেখা', t: 'লেখার রঙ' },
    { p: 'mark', i: 'mark', l: 'হাইলাইট', t: 'হাইলাইট' }]],
  ['সাজানো', [
    { c: 'justifyLeft', i: 'left', l: 'বাঁয়ে', t: 'বাঁয়ে' }, { c: 'justifyCenter', i: 'center', l: 'মাঝে', t: 'মাঝে' },
    { c: 'justifyRight', i: 'right', l: 'ডানে', t: 'ডানে' }, { c: 'justifyFull', i: 'justify', l: 'সমান', t: 'দুই পাশে সমান' },
    { c: 'insertUnorderedList', i: 'ul', l: 'বুলেট', t: 'বুলেট তালিকা' }, { c: 'insertOrderedList', i: 'ol', l: 'ক্রমিক', t: 'ক্রমিক তালিকা' }]],
  ['যোগ করুন', [
    { a: 'date', i: 'calendar', l: 'তারিখ', t: 'আজকের তারিখ বসান' },
    { a: 'time', i: 'clock', l: 'সময়', t: 'এখনকার সময় বসান' },
    { p: 'icons', i: 'smile', l: 'আইকন', t: 'আইকন' }]],
  ['সম্পাদনা', [
    { c: 'undo', i: 'undo', l: 'আগে', t: 'পূর্বাবস্থা' }, { c: 'redo', i: 'redo', l: 'পরে', t: 'আবার করুন' },
    { c: 'removeFormat', i: 'eraser', l: 'সাফ', t: 'ফরম্যাট মুছুন' }]]
];
const toolbar = $('#toolbar');
SECTIONS.forEach(([title, items]) => {
  const sec = document.createElement('div'); sec.className = 'tsec';
  const h = document.createElement('h3'); h.className = 'tsec-h'; h.textContent = title;
  const grid = document.createElement('div'); grid.className = 'tgrid';
  items.forEach(it => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tool'; b.title = it.t; b.setAttribute('aria-label', it.t);
    b.innerHTML = `<span class="ti">${it.h || ico(it.i)}</span><span class="tl">${it.l}</span>`;
    if (it.c) b.dataset.cmd = it.c; if (it.p) b.dataset.pop = it.p; if (it.a) b.dataset.act = it.a;
    grid.appendChild(b);
  });
  sec.append(h, grid); toolbar.appendChild(sec);
});
toolbar.addEventListener('mousedown', e => { if (e.target.closest('.tool')) e.preventDefault(); });

const pops = {};
function makePop(id, cls, html) {
  const d = document.createElement('div');
  d.className = 'pop'; d.id = 'pop-' + id; d.hidden = true; d.innerHTML = `<div class="${cls}">${html}</div>`;
  d.addEventListener('mousedown', e => e.preventDefault());
  document.body.appendChild(d); pops[id] = d; return d;
}
makePop('size', 'pop-list', SIZES.map(([n, m]) => `<button type="button" data-m="${m}" style="font-size:${14 + m * 4}px">${n}</button>`).join(''));
makePop('color', 'pop-colors', COLORS.map(c => `<button type="button" class="swatch" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join(''));
makePop('mark', 'pop-colors', MARKS.map(c => c === 'none'
  ? `<button type="button" class="swatch none" data-c="none" aria-label="হাইলাইট নেই"></button>`
  : `<button type="button" class="swatch" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join(''));
makePop('icons', 'pop-icons', STICKERS.map(([n, s], i) => `<button type="button" data-i="${i}" title="${n}" aria-label="${n}">${svgWrap(s)}</button>`).join(''));

pops.size.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { applySize(+b.dataset.m); closePops(); } });
pops.color.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  cmd('foreColor', b.dataset.c); toolbar.querySelector('[data-pop="color"]').style.setProperty('--bar', b.dataset.c); closePops();
});
pops.mark.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  cmd('hiliteColor', b.dataset.c === 'none' ? 'transparent' : b.dataset.c); closePops();
});
pops.icons.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { insertSticker(STICKERS[+b.dataset.i][1]); closePops(); } });
setPaper('letter');

function closePops(except) {
  Object.entries(pops).forEach(([k, p]) => { if (k !== except) p.hidden = true; });
  $$('[data-pop]').forEach(b => { if (b.dataset.pop !== except) b.classList.remove('on'); });
}
toolbar.addEventListener('click', e => {
  const b = e.target.closest('.tool'); if (!b) return;
  if (b.dataset.cmd) { closePops(); cmd(b.dataset.cmd); updateToggles(); }
  else if (b.dataset.act) {
    closePops(); focusFld();
    // তারিখের ঘরে সময় বসালে আগের লেখার পরে নতুন লাইনে বসবে
    if (b.dataset.act === 'time' && lastFld === fDate && fDate.textContent.trim()) document.execCommand('insertLineBreak');
    insertText(b.dataset.act === 'date' ? fmtDate() : fmtTime());
  }
  else if (b.dataset.pop) {
    const id = b.dataset.pop, p = pops[id], wasOpen = !p.hidden;
    closePops(id); p.hidden = wasOpen; b.classList.toggle('on', !wasOpen);
    if (!wasOpen) {
      const r = b.getBoundingClientRect(), side = matchMedia('(min-width:1180px)').matches;
      const left = side ? r.right + 10 : r.left, top = side ? r.top : r.bottom + 6;
      p.style.left = Math.max(8, Math.min(left, innerWidth - p.offsetWidth - 8)) + 'px';
      p.style.top = Math.max(8, Math.min(top, innerHeight - p.offsetHeight - 8)) + 'px';
    }
  }
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('.pop,[data-pop]')) closePops(); });
window.addEventListener('scroll', () => closePops(), { passive: true });
window.addEventListener('resize', () => closePops());

/* ================= ছোট DOM সহায়ক ================= */
function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
    else if (k === 'style') e.style.cssText = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  kids.flat().forEach(c => { if (c != null) e.append(c); });
  return e;
}

/* ================= ফোল্ডার ================= */
const FOLDER_COLORS = ['#8a8f98', '#d6584d', '#e29a35', '#54a574', '#2f9aa0', '#4a86dd', '#8f6bd6', '#d9608f'];
function saveFolder(f) {
  const list = loadAll(), i = list.findIndex(x => x.id === f.id);
  const rec = { id: f.id, k: 'f', name: f.name, color: f.color, t: Date.now() };
  if (i >= 0) list[i] = rec; else list.push(rec);
  if (!storeAll(list)) return null;
  addPending(f.id); syncNow(); return rec;
}
function deleteFolder(id) {
  const now = Date.now();
  const list = loadAll().map(x => {
    if (!isFolder(x) && !x.del && x.folder === id) { addPending(x.id); return { ...x, folder: '', t: now }; } // ভেতরের চিঠি মোছে না
    return x;
  }).filter(x => x.id !== id);
  list.push({ id, k: 'f', del: true, t: now });
  if (storeAll(list)) { addPending(id); syncNow(); }
}
function patchLetter(id, patch) {
  const list = loadAll(), i = list.findIndex(x => x.id === id && !x.del && !isFolder(x));
  if (i < 0) return false;
  list[i] = { ...list[i], ...patch, t: Date.now() };
  if (!storeAll(list)) return false;
  addPending(id);
  if (cur.id === id) { if ('folder' in patch) cur.folder = patch.folder; if ('fav' in patch) cur.fav = patch.fav; refreshOrganize(); }
  syncNow(); return true;
}
function duplicateLetter(id) {
  const src = live().find(x => x.id === id); if (!src) return null;
  const now = Date.now(), copy = { ...src, id: uid(), t: now, c: now, fav: false };
  const list = loadAll(); list.push(copy);
  if (!storeAll(list)) return null;
  addPending(copy.id); syncNow(); return copy;
}

const dlgName = $('#dlgName'), nameInput = $('#nameInput'), nameColors = $('#nameColors');
let pickedColor = FOLDER_COLORS[0];
function paintColors() {
  nameColors.innerHTML = '';
  FOLDER_COLORS.forEach(c => nameColors.append(h('button', {
    type: 'button', class: 'swatch' + (c === pickedColor ? ' sel' : ''), style: `background:${c}`, 'aria-label': c,
    onclick: () => { pickedColor = c; paintColors(); }
  })));
}
function askFolder(title, name, color) {
  return new Promise(res => {
    $('#nameTitle').textContent = title; nameInput.value = name; pickedColor = color || FOLDER_COLORS[0]; paintColors(); dlgName.returnValue = '';
    dlgName.addEventListener('close', () => {
      const v = nameInput.value.trim();
      res(dlgName.returnValue === 'ok' && v ? { name: v.slice(0, 40), color: pickedColor } : null);
    }, { once: true });
    dlgName.showModal(); setTimeout(() => nameInput.select(), 30);
  });
}
async function createFolderFlow() {
  const r = await askFolder('নতুন ফোল্ডার', '', FOLDER_COLORS[0]); if (!r) return null;
  const f = saveFolder({ id: uid(), name: r.name, color: r.color });
  renderLibraryIfOpen(); refreshOrganize(); return f;
}

/* ---------- লেখার পাতার "গুছিয়ে রাখুন" ---------- */
const folderSel = $('#folderSel'), favBtn = $('#favBtn');
function refreshOrganize() {
  const fs = liveFolders().sort(byName);
  if (cur.folder && !fs.some(f => f.id === cur.folder)) cur.folder = '';
  folderSel.innerHTML = '';
  folderSel.append(new Option('ফোল্ডারহীন', ''));
  fs.forEach(f => folderSel.append(new Option(f.name, f.id)));
  folderSel.append(new Option('+ নতুন ফোল্ডার…', '__new'));
  folderSel.value = cur.folder || '';
  favBtn.setAttribute('aria-pressed', !!cur.fav); favBtn.classList.toggle('on', !!cur.fav);
}
folderSel.addEventListener('change', async () => {
  if (folderSel.value === '__new') {
    const f = await createFolderFlow(); if (f) cur.folder = f.id;
    refreshOrganize(); if (f) markDirty(); return;
  }
  cur.folder = folderSel.value; markDirty();
});
favBtn.addEventListener('click', () => { cur.fav = !cur.fav; refreshOrganize(); markDirty(); });

/* ================= লাইব্রেরি: গোছানো চিঠির তালিকা ================= */
const lib = { f: 'all', q: '', sort: 'new', sel: null, foldersOpen: true };
let from = 'home';
const libVisible = () => !$('#lib').hidden;
function renderLibraryIfOpen() { if (libVisible()) renderLibrary(); }

const plainCache = new Map();
function plain(s) {
  const key = s.id + ':' + s.t; let p = plainCache.get(key);
  if (!p) {
    const sal = textOf(s.sal || ''), body = textOf(s.body || ''), close = textOf(s.close || ''), date = textOf(s.date || '');
    const all = [sal, body, close].join(' ').trim();
    p = { sal, body, close, date, all, words: all ? all.split(/\s+/).length : 0, title: titleOf(s) };
    if (plainCache.size > 800) plainCache.clear();
    plainCache.set(key, p);
  }
  return p;
}
function folderSVG(c) {
  return `<svg viewBox="0 0 72 58" aria-hidden="true"><path fill="${c}" opacity=".5" d="M4 9a5 5 0 0 1 5-5h18l6 6h30a5 5 0 0 1 5 5v36a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path fill="${c}" d="M4 21a5 5 0 0 1 5-5h54a5 5 0 0 1 5 5v31a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/></svg>`;
}
const effFolder = (x, fm) => (fm.has(x.folder) ? x.folder : '');

function visibleLetters(fm) {
  let L = live();
  if (lib.f === 'fav') L = L.filter(x => x.fav);
  else if (lib.f === 'none') L = L.filter(x => !effFolder(x, fm));
  else if (lib.f !== 'all') L = L.filter(x => effFolder(x, fm) === lib.f);
  const q = lib.q.trim().toLowerCase();
  if (q) L = L.filter(x => (plain(x).all + ' ' + (fm.get(effFolder(x, fm))?.name || '')).toLowerCase().includes(q));
  if (lib.sort === 'old') L.sort((a, b) => a.t - b.t);
  else if (lib.sort === 'title') L.sort((a, b) => plain(a).title.localeCompare(plain(b).title, 'bn'));
  else L.sort((a, b) => b.t - a.t);
  return L;
}

function setFilter(f) { if (f === 'dash') closeDetail(); lib.f = f; renderLibrary(); }
function navItem({ f, icon, label, count, color, onMore }) {
  const row = h('div', {
    class: 'nav-item' + (lib.f === f ? ' active' : ''), role: 'button', tabindex: '0',
    onclick: () => setFilter(f),
    onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFilter(f); } }
  },
    color ? h('span', { class: 'fdot', style: `background:${color}` }) : h('span', { class: 'nico', html: ico(icon) }),
    h('span', { class: 'nm', text: label }), count == null ? null : h('span', { class: 'n', text: bn(count) }));
  if (onMore) row.append(h('button', { class: 'more', type: 'button', 'aria-label': 'আরও', html: ico('more'), onclick: e => { e.stopPropagation(); onMore(e.currentTarget); } }));
  return row;
}

/* ছোট মেনু (নাম বদলান / মুছুন) */
let menuEl = null;
function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
function openMenu(anchor, items) {
  closeMenu();
  menuEl = h('div', { class: 'pop menu' }, h('div', { class: 'pop-list' }, items.map(it =>
    h('button', { type: 'button', class: it.danger ? 'danger' : '', text: it.label, onclick: () => { closeMenu(); it.fn(); } }))));
  document.body.appendChild(menuEl);
  const r = anchor.getBoundingClientRect();
  menuEl.style.left = Math.max(8, Math.min(r.left, innerWidth - menuEl.offsetWidth - 8)) + 'px';
  menuEl.style.top = Math.min(r.bottom + 6, innerHeight - menuEl.offsetHeight - 8) + 'px';
}
document.addEventListener('pointerdown', e => { if (menuEl && !menuEl.contains(e.target)) closeMenu(); });

function folderMenu(f, anchor) {
  openMenu(anchor, [
    { label: 'নাম ও রঙ বদলান', fn: async () => {
        const r = await askFolder('ফোল্ডার বদলান', f.name, f.color); if (!r) return;
        saveFolder({ id: f.id, name: r.name, color: r.color }); renderLibrary(); refreshOrganize(); } },
    { label: 'ফোল্ডার মুছুন', danger: true, fn: async () => {
        if (!await ask(`“${f.name}” ফোল্ডারটি মুছবেন? ভেতরের চিঠি মুছবে না, ফোল্ডারহীন হয়ে যাবে।`, 'মুছুন')) return;
        deleteFolder(f.id); if (lib.f === f.id) lib.f = 'all'; if (cur.folder === f.id) cur.folder = '';
        renderLibrary(); refreshOrganize(); toast('ফোল্ডার মুছে ফেলা হয়েছে'); } }
  ]);
}

function renderLibrary() {
  const L = live(), folders = liveFolders().sort(byName), fm = new Map(folders.map(f => [f.id, f]));
  if (!['all', 'fav', 'none', 'dash'].includes(lib.f) && !fm.has(lib.f)) lib.f = 'all';
  const counts = new Map(); L.forEach(x => { const k = effFolder(x, fm); counts.set(k, (counts.get(k) || 0) + 1); });

  // বাঁ পাশের মেনু
  const navMain = $('#navMain'); navMain.innerHTML = '';
  navMain.append(
    navItem({ f: 'dash', icon: 'grid', label: 'ড্যাশবোর্ড', count: null }),
    navItem({ f: 'all', icon: 'layers', label: 'সব চিঠি', count: L.length }),
    navItem({ f: 'fav', icon: 'star', label: 'প্রিয়', count: L.filter(x => x.fav).length }),
    navItem({ f: 'none', icon: 'inbox', label: 'ফোল্ডারহীন', count: counts.get('') || 0 }));
  const fn = $('#folderNav'); fn.innerHTML = ''; fn.hidden = !lib.foldersOpen;
  $('#foldToggle').setAttribute('aria-expanded', lib.foldersOpen);
  folders.forEach(f => fn.append(navItem({ f: f.id, label: f.name, count: counts.get(f.id) || 0, color: f.color, onMore: a => folderMenu(f, a) })));
  if (!folders.length) fn.append(h('p', { class: 'side-empty', text: 'এখনও কোনো ফোল্ডার নেই' }));

  // ছোট স্ক্রিনের চিপ
  const chips = $('#chips'); chips.innerHTML = '';
  [['dash', 'ড্যাশবোর্ড'], ['all', 'সব চিঠি'], ['fav', 'প্রিয়'], ['none', 'ফোল্ডারহীন'], ...folders.map(f => [f.id, f.name])].forEach(([k, l]) =>
    chips.append(h('button', { type: 'button', class: 'chip' + (lib.f === k ? ' on' : ''), text: l, onclick: () => setFilter(k) })));
  chips.append(h('button', { type: 'button', class: 'chip add', text: '+ ফোল্ডার', onclick: createFolderFlow }));

  // ড্যাশবোর্ড মোড
  const dash = lib.f === 'dash';
  $('#lib').dataset.mode = dash ? 'dash' : 'list';
  $('#dashView').hidden = !dash; $('#listView').hidden = dash;
  if (dash) { renderDashboard(L, folders, fm, counts); return; }

  // শিরোনাম
  $('#libTitle').textContent = lib.f === 'all' ? 'সব চিঠি' : lib.f === 'fav' ? 'প্রিয় চিঠি' : lib.f === 'none' ? 'ফোল্ডারহীন চিঠি' : fm.get(lib.f).name;
  $('#libCrumb').textContent = fm.has(lib.f) ? 'ফোল্ডার' : 'লাইব্রেরি';

  renderCards(visibleLetters(fm), fm, L.length);
  renderDetail();
}

function renderCards(list, fm, total) {
  const box = $('#cards'); box.innerHTML = '';
  $('#listTitle').textContent = lib.q.trim() ? 'খোঁজার ফল' : 'চিঠিসমূহ';
  $('#listCount').textContent = `${bn(list.length)} টি`;
  if (!list.length) {
    const msg = !total ? ['এখনও কোনো চিঠি নেই', 'প্রথম চিঠিটি লিখে সংরক্ষণ করুন।', true]
      : lib.q.trim() ? ['কিছু পাওয়া যায়নি', 'অন্য শব্দ দিয়ে খুঁজে দেখুন।', false]
      : ['এখানে এখনও কোনো চিঠি নেই', 'লেখার পাতা থেকে চিঠিকে এই ফোল্ডারে বা প্রিয়তে রাখতে পারেন।', false];
    box.append(h('div', { class: 'empty' }, h('b', { text: msg[0] }), h('span', { text: msg[1] }),
      msg[2] ? h('button', { class: 'hbtn dark', type: 'button', text: 'চিঠি লিখুন', onclick: () => startNew('') }) : null));
    return;
  }
  list.forEach(s => {
    const p = plain(s), f = fm.get(effFolder(s, fm));
    const card = h('article', { class: 'card' + (lib.sel === s.id ? ' sel' : ''), 'data-id': s.id, tabindex: '0',
      onclick: () => selectLetter(s.id), onkeydown: e => { if (e.key === 'Enter') selectLetter(s.id); } },
      h('div', { class: 'c-top' },
        h('span', { class: 'c-ico', html: ico('mail') }),
        h('button', { class: 'c-star' + (s.fav ? ' on' : ''), type: 'button', 'aria-label': 'প্রিয়', 'aria-pressed': !!s.fav, html: ico('star'),
          onclick: e => { e.stopPropagation(); patchLetter(s.id, { fav: !s.fav }); renderLibrary(); } })),
      h('h3', { class: 'c-t', text: p.title }),
      h('p', { class: 'c-s', text: p.body || p.close || '—' }),
      h('div', { class: 'c-f' },
        f ? h('span', { class: 'badge' }, h('i', { style: `background:${f.color}` }), f.name) : h('span', { class: 'badge muted', text: 'ফোল্ডারহীন' }),
        h('span', { class: 'c-d', text: fmtDate(new Date(s.t)) })),
      h('button', { class: 'mini', type: 'button', text: 'খুলুন', onclick: e => { e.stopPropagation(); openLetter(s.id); } }));
    box.append(card);
  });
}

/* ডান পাশের বিবরণ */
const detail = $('#detail'), detailScrim = $('#detailScrim');
function selectLetter(id) {
  lib.sel = id;
  $$('.card').forEach(c => c.classList.toggle('sel', c.dataset.id === id));
  renderDetail();
  detail.classList.add('open'); detailScrim.hidden = false; requestAnimationFrame(() => detailScrim.classList.add('open'));
}
function closeDetail() {
  lib.sel = null; detail.classList.remove('open'); detailScrim.classList.remove('open');
  setTimeout(() => { if (!detail.classList.contains('open')) detailScrim.hidden = true; }, 220);
  $$('.card.sel').forEach(c => c.classList.remove('sel')); renderDetail();
}
detailScrim.addEventListener('click', closeDetail);

function renderDetail() {
  const body = $('#detailBody'); body.innerHTML = '';
  const s = lib.sel && live().find(x => x.id === lib.sel);
  if (!s) {
    body.append(h('div', { class: 'd-empty' }, h('span', { html: ico('mail') }), h('b', { text: 'একটি চিঠি বেছে নিন' }),
      h('small', { text: 'এখানে চিঠির বিবরণ, ফোল্ডার ও দ্রুত কাজ দেখা যাবে।' })));
    return;
  }
  const p = plain(s), folders = liveFolders().sort(byName), fm = new Map(folders.map(f => [f.id, f]));
  const sel = h('select', { class: 'sel', 'aria-label': 'ফোল্ডার' }, new Option('ফোল্ডারহীন', ''), ...folders.map(f => new Option(f.name, f.id)));
  sel.value = effFolder(s, fm);
  sel.addEventListener('change', () => { patchLetter(s.id, { folder: sel.value }); renderLibrary(); toast('সরানো হয়েছে'); });
  const row = (k, v) => h('div', { class: 'meta-r' }, h('span', { text: k }), v instanceof Node ? v : h('b', { text: v }));
  const stamp = d => `${fmtDate(new Date(d))}, ${fmtTime(new Date(d))}`;

  body.append(
    h('div', { class: 'd-tools' },
      h('button', { class: 'ibtn' + (s.fav ? ' on' : ''), type: 'button', title: 'প্রিয়', 'aria-label': 'প্রিয়', 'aria-pressed': !!s.fav, html: ico('star'),
        onclick: () => { patchLetter(s.id, { fav: !s.fav }); renderLibrary(); } }),
      h('button', { class: 'ibtn', type: 'button', title: 'খুলুন', 'aria-label': 'খুলুন', html: ico('pen'), onclick: () => openLetter(s.id) }),
      h('button', { class: 'ibtn', type: 'button', title: 'মুছুন', 'aria-label': 'মুছুন', html: ico('trash'),
        onclick: async () => {
          if (!await ask(`“${p.title}” মুছে ফেলবেন? আর ফিরে পাওয়া যাবে না।`, 'মুছুন')) return;
          deleteLetter(s.id); if (cur.id === s.id) newLetter(); updateCount(); lib.sel = null; renderLibrary(); toast('মুছে ফেলা হয়েছে');
        } }),
      h('span', { class: 'sp' }),
      h('button', { class: 'ibtn d-close', type: 'button', title: 'বন্ধ', 'aria-label': 'বন্ধ', html: ico('x'), onclick: closeDetail })),
    h('h3', { class: 'd-title', text: p.title }),
    h('div', { class: 'd-prev' },
      p.date ? h('small', { text: p.date }) : null,
      p.sal ? h('b', { text: p.sal }) : null,
      h('p', { text: p.body.length > 520 ? p.body.slice(0, 520) + '…' : (p.body || '—') }),
      p.close ? h('em', { text: p.close }) : null),
    h('div', { class: 'meta' },
      row('ফোল্ডার', sel), row('শব্দ', bn(p.words) + ' টি'), row('সর্বশেষ বদল', stamp(s.t)), row('লেখা শুরু', stamp(s.c || s.t))),
    h('div', { class: 'd-act' },
      h('button', { class: 'abtn primary', type: 'button', html: ico('pen') + '<span>খুলুন</span>', onclick: () => openLetter(s.id) }),
      h('button', { class: 'abtn', type: 'button', html: ico('copy') + '<span>কপি করুন</span>',
        onclick: () => { const c = duplicateLetter(s.id); if (c) { updateCount(); lib.sel = c.id; renderLibrary(); toast('কপি তৈরি হয়েছে'); } } })));
}

/* ================= ড্যাশবোর্ড (কাজের) ================= */
function greeting(d = new Date()) {
  const hr = d.getHours();
  return hr < 5 ? 'শুভ রাত্রি' : hr < 12 ? 'শুভ সকাল' : hr < 15 ? 'শুভ দুপুর' : hr < 18 ? 'শুভ বিকেল' : hr < 20 ? 'শুভ সন্ধ্যা' : 'শুভ রাত্রি';
}
function renderDashboard(L, folders, fm) {
  const box = $('#dashView'); box.innerHTML = ''; const now = new Date();
  box.append(h('header', { class: 'dash-head' },
    h('div', { class: 'dash-title' }, h('small', { text: fmtDate(now) }), h('h1', { text: greeting(now) })),
    h('button', { class: 'hbtn dark', type: 'button', html: ico('plus') + '<span class="lbl">নতুন চিঠি</span>', onclick: () => startNew('') })));

  const last = [...L].sort((a, b) => b.t - a.t)[0];
  const rs = !isEmpty() ? { tag: dirty ? 'অসংরক্ষিত খসড়া' : 'চলমান লেখা', t: titleOf({ sal: fSal.innerHTML, body: fBody.innerHTML }), s: textOf(fBody.innerHTML), go: () => { from = 'lib'; showView('app'); } }
    : last ? { tag: 'সর্বশেষ চিঠি', t: plain(last).title, s: plain(last).body, go: () => openLetter(last.id) } : null;
  box.append(rs
    ? h('section', { class: 'panel resume' }, h('small', { text: rs.tag }), h('h2', { text: rs.t }), h('p', { text: rs.s.slice(0, 180) || '—' }),
        h('button', { class: 'hbtn dark', type: 'button', html: ico('pen') + '<span>চালিয়ে লিখুন</span>', onclick: rs.go }))
    : h('section', { class: 'panel resume' }, h('h2', { text: 'প্রথম চিঠিটি লিখুন' }), h('p', { text: 'নিচের টেমপ্লেট থেকে শুরু করুন, অথবা ফাঁকা পাতায় নিজের মতো লিখুন।' })));

  box.append(h('section', { class: 'panel dcard' }, h('div', { class: 'sec-h' }, h('h2', { text: 'টেমপ্লেট থেকে শুরু' }), h('span', { text: 'কাগজসহ সাজানো' })),
    h('div', { class: 'tpls' }, TPLS.map(t => { const p = PAPERS.find(x => x[0] === t.paper);
      return h('button', { class: 'tpl', type: 'button', onclick: () => startTpl(t) },
        h('span', { class: 'sw-t', style: `background:${p[2]};color:${p[3]}`, text: 'আ' }), h('b', { text: t.name }), h('small', { text: t.d })); }))));

  const row = s => { const p = plain(s), f = fm.get(effFolder(s, fm));
    return h('button', { class: 'rec', type: 'button', onclick: () => openLetter(s.id) },
      h('span', { class: 'rec-ico', html: ico('mail') }), h('span', { class: 'rec-t' }, h('b', { text: p.title }), h('small', { text: p.body || p.close || '—' })),
      h('span', { class: 'rec-m' }, f ? h('span', { class: 'badge' }, h('i', { style: `background:${f.color}` }), f.name) : null, h('small', { text: fmtDate(new Date(s.t)) })),
      h('span', { class: 'rec-go', html: ico('chevR') })); };
  const card = (title, more, go, arr, empty) => h('section', { class: 'panel dcard' },
    h('div', { class: 'sec-h' }, h('h2', { text: title }), h('button', { class: 'link', type: 'button', text: more, onclick: go })),
    arr.length ? h('div', { class: 'rec-list' }, arr.map(row)) : h('p', { class: 'dash-note', text: empty }));
  box.append(h('div', { class: 'dash-grid' },
    card('সাম্প্রতিক চিঠি', 'সব দেখুন', () => setFilter('all'), [...L].sort((a, b) => b.t - a.t).slice(0, 5), 'এখনও কোনো চিঠি সংরক্ষণ করা হয়নি।'),
    card('প্রিয় চিঠি', 'সব দেখুন', () => setFilter('fav'), L.filter(x => x.fav).sort((a, b) => b.t - a.t).slice(0, 5), 'চিঠিতে তারা চাপলে এখানে থাকবে।')));
  box.append(h('section', { class: 'panel dcard' }, h('div', { class: 'sec-h' }, h('h2', { text: 'ফোল্ডার' }), h('button', { class: 'link', type: 'button', text: '+ নতুন', onclick: createFolderFlow })),
    folders.length ? h('div', { class: 'chips-row' }, folders.map(f => h('button', { class: 'chip', type: 'button', onclick: () => setFilter(f.id) }, h('i', { class: 'fd', style: `background:${f.color}` }), f.name)))
      : h('p', { class: 'dash-note', text: 'চিঠি গুছিয়ে রাখতে ফোল্ডার বানান — যেমন “বন্ধুদের”, “পুরোনো দিন”।' })));
}

/* খোলা / নতুন */
async function openLetter(id) {
  const s = live().find(x => x.id === id); if (!s) return;
  if (s.id !== cur.id && !await confirmDiscard()) return;
  restore(s); dirty = false; refreshMeta(); saveDraft(); from = 'lib'; closeDetail(); showView('app');
}
async function startNew(folder) {
  if (!await confirmDiscard()) return;
  newLetter(folder || ''); from = 'lib'; closeDetail(); showView('app'); fSal.focus();
}
function openLibrary() {
  closePops(); showView('lib'); renderLibrary(); syncNow();
}
function openDashboard() { lib.f = 'dash'; openLibrary(); }
function openLetters() { if (lib.f === 'dash') lib.f = 'all'; openLibrary(); }

/* লাইব্রেরির বোতাম ও শর্টকাট */
$('#libSearch').addEventListener('input', e => { lib.q = e.target.value; renderLibrary(); });
$('#libSort').addEventListener('change', e => { lib.sort = e.target.value; renderLibrary(); });
$('#libNew').addEventListener('click', () => startNew(['all', 'fav', 'none'].includes(lib.f) ? '' : lib.f));
$('#addFolder').addEventListener('click', createFolderFlow);
$('#foldToggle').addEventListener('click', () => { lib.foldersOpen = !lib.foldersOpen; renderLibrary(); });
$('#libHome').addEventListener('click', () => { closeDetail(); showView('home'); });
$('#libBack').addEventListener('click', () => { closeDetail(); showView('home'); });
$('#libLock').addEventListener('click', lock);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { exitFocus(); closePops(); closeMenu(); if (libVisible() && detail.classList.contains('open')) closeDetail(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && !$('#app').hidden) { e.preventDefault(); save(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && libVisible()) { e.preventDefault(); $('#libSearch').focus(); $('#libSearch').select(); }
});

/* ================= এক্সপোর্ট (PDF / JPG) ================= */
// ছবি তোলার নতুন পদ্ধতি: লেখাটিকে SVG-র ভেতরে বসানো হয় এবং ফন্ট ও ছবি সরাসরি (base64) ভেতরে ঢুকিয়ে দেওয়া হয়।
// ফলে ব্রাউজার যেভাবে লেখা আঁকে (Noto Serif Bengali, যুক্তাক্ষরসহ) ঠিক সেভাবেই ছবি/PDF হয়।
const BLANK_PNG = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
let exportCSS = null;
function fileToDataURL(url) {
  return fetch(url).then(r => { if (!r.ok) throw new Error('asset'); return r.blob(); })
    .then(b => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = rej; fr.readAsDataURL(b); }));
}
async function getExportCSS() {
  if (exportCSS) return exportCSS;
  const r = await fetch('css/style.css'); if (!r.ok) throw new Error('asset');
  let css = await r.text();
  const urls = [...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]))], map = {};
  await Promise.all(urls.map(async u => {
    const clean = u.replace(/['"]/g, '');
    map[u] = /letterhead|fonts\//.test(clean) ? await fileToDataURL('css/' + clean) : BLANK_PNG;
  }));
  return (exportCSS = css.replace(/url\(([^)]+)\)/g, (m, u) => `url(${map[u]})`));
}
const wait = ms => new Promise(r => setTimeout(r, ms));
async function renderCanvas() {
  closePops(); getSelection().removeAllRanges(); document.activeElement && document.activeElement.blur();
  const css = await getExportCSS();
  const W = paper.offsetWidth, H = paper.offsetHeight, fs = getComputedStyle(paper).fontSize;

  const clone = paper.cloneNode(true);
  clone.removeAttribute('id'); clone.classList.add('exporting');
  clone.style.cssText += `width:${W}px;height:${H}px;--fs:${fs};margin:0;`;
  $$('.fld', clone).forEach(f => {
    f.removeAttribute('contenteditable'); f.removeAttribute('data-ph'); f.removeAttribute('id');
    const empty = !f.textContent.trim() && !f.querySelector('img');
    if (empty) { if (f.classList.contains('f-body')) f.innerHTML = ''; else f.remove(); } // খালি ঘর (প্রিয়…, ইতি…) ছবিতে আসবে না
  });

  const xhtml = new XMLSerializer().serializeToString(clone);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<foreignObject x="0" y="0" width="${W}" height="${H}">`
    + `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${H}px;--font:'Noto Serif Bengali';font-family:'Noto Serif Bengali';color:#2a2220">`
    + `<style><![CDATA[${css}]]></style>${xhtml}</div></foreignObject></svg>`;

  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res; img.onerror = () => rej(new Error('svg'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  const scale = Math.max(1, Math.min(Math.max(+S.q, 1800 / W), 3, 16000 / H));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * scale); canvas.height = Math.round(H * scale);
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 2; i++) { // প্রথমবার ফন্ট ঢুকিয়ে নেয়, দ্বিতীয়বার পাকা ছবি
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (i === 0) await wait(350);
  }
  return { canvas, w: W, h: H };
}
const stamp = () => new Date().toISOString().slice(0, 10);
function download(url, name) {
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
async function exportAs(kind) {
  const btn = $(kind === 'pdf' ? '#pdfBtn' : '#jpgBtn'); btn.disabled = true; toast('তৈরি হচ্ছে…', 0);
  try {
    const { canvas, w, h } = await renderCanvas();
    if (kind === 'jpg') {
      canvas.toBlob(b => { const u = URL.createObjectURL(b); download(u, `chithi-${stamp()}.jpg`); setTimeout(() => URL.revokeObjectURL(u), 4000); }, 'image/jpeg', 0.95);
    } else {
      if (!window.jspdf) throw new Error('lib');
      const wp = w * 0.75, hp = h * 0.75, data = canvas.toDataURL('image/jpeg', 0.93);
      if (S.pdfA4) { // A4 পাতা; লেখা লম্বা হলে একাধিক পাতা
        const pw = 595.28, ph = 841.89, th = hp * pw / wp, n = Math.max(1, Math.ceil(th / ph - 0.02));
        const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
        for (let i = 0; i < n; i++) { if (i) pdf.addPage(); pdf.addImage(data, 'JPEG', 0, -i * ph, pw, th); }
        pdf.save(`chithi-${stamp()}.pdf`);
      } else {
        const pdf = new window.jspdf.jsPDF({ unit: 'pt', format: [wp, hp], orientation: hp >= wp ? 'p' : 'l', compress: true });
        pdf.addImage(data, 'JPEG', 0, 0, wp, hp);
        pdf.save(`chithi-${stamp()}.pdf`);
      }
    }
    hideToast(); toast('ডাউনলোড শুরু হয়েছে');
  } catch (err) {
    console.error(err); hideToast();
    toast(err.message === 'lib' ? 'PDF লাইব্রেরি লোড হয়নি — ইন্টারনেট দেখে আবার চেষ্টা করুন' : 'এক্সপোর্ট করা যায়নি, আবার চেষ্টা করুন', 3500);
  } finally { btn.disabled = false; }
}

/* ================= বোতামের সংযোগ ================= */
$('#goWrite').addEventListener('click', async () => {
  if (!await confirmDiscard()) return;
  newLetter(''); from = 'home'; showView('app'); fSal.focus();
});
$('#goDash').addEventListener('click', openDashboard);
$('#goList').addEventListener('click', openLetters);
$('#backBtn').addEventListener('click', () => { if (from === 'lib') openLibrary(); else showView('home'); });
$('#listBtn').addEventListener('click', openLetters);
$('#newBtn').addEventListener('click', async () => {
  if (!await confirmDiscard()) return;
  newLetter(cur.folder); fSal.focus(); toast('নতুন চিঠি');
});
$('#saveBtn').addEventListener('click', () => save());
$('#delBtn').addEventListener('click', removeCurrent);
$('#pdfBtn').addEventListener('click', () => exportAs('pdf'));
$('#jpgBtn').addEventListener('click', () => exportAs('jpg'));


/* ================= লেখার সহায়ক · টেমপ্লেট · সেটিংস ================= */
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const SALS = ['প্রিয়', 'স্নেহের', 'শ্রদ্ধেয়', 'প্রিয়তম', 'জনাব', 'মান্যবর'];
const CLOSES = ['ইতি', 'তোমারই', 'শুভকামনায়', 'ভালোবাসাসহ', 'বিনীত নিবেদক', 'প্রণামান্তে'];
const PHRASES = {
  'শুরু': ['কেমন আছো? অনেকদিন তোমার খবর পাইনি।', 'আশা করি ভালো আছো, আমিও ভালো আছি।', 'আজ হঠাৎ তোমার কথা খুব মনে পড়ল।', 'দীর্ঘদিন পর কলম ধরলাম।'],
  'ধন্যবাদ': ['তোমার পাশে থাকার জন্য অসংখ্য ধন্যবাদ।', 'তোমার সহযোগিতার কথা আমি কখনও ভুলব না।', 'কৃতজ্ঞতার শেষ নেই।'],
  'ক্ষমা': ['আমার ভুলের জন্য আমি সত্যিই দুঃখিত।', 'আমাকে ক্ষমা করে দিও।', 'তোমাকে কষ্ট দেওয়ার কোনো ইচ্ছা আমার ছিল না।'],
  'শুভকামনা': ['তোমার জন্য রইল অনেক শুভকামনা।', 'ভালো থেকো, সুস্থ থেকো।', 'সবসময় হাসিখুশি থেকো।'],
  'শেষ': ['সময় পেলে চিঠি লিখো।', 'তোমার উত্তরের অপেক্ষায় রইলাম।', 'সবাইকে আমার ভালোবাসা জানিও।']
};
const TPLS = [
  { name: 'প্রিয়জনকে', d: 'কুশল ও মনের কথা', paper: 'letter', sal: 'প্রিয় …,', body: ['কেমন আছো? অনেকদিন তোমার খবর পাইনি, তাই মনটা একটু অস্থির ছিল।', 'আমরা এখানে মোটামুটি ভালো আছি। …', 'তোমার কথা খুব মনে পড়ে। সময় পেলে চিঠি লিখো।'], close: 'ইতি' },
  { name: 'বন্ধুকে', d: 'হালকা মেজাজে', paper: 'notebook', sal: 'দোস্ত …,', body: ['কী খবর? অনেকদিন কথা হয় না। …', 'সেই দিনগুলোর কথা মনে পড়ে? …', 'দেখা হবে খুব শিগগিরই।'], close: 'তোর বন্ধু' },
  { name: 'ভালোবাসার', d: 'হৃদয়ের কথা', paper: 'rose', sal: 'প্রিয়তম …,', body: ['আজ কলম ধরেছি তোমাকে কিছু কথা বলব বলে, যা মুখে বলা হয়ে ওঠে না।', '…', 'তুমি পাশে আছো বলেই সবকিছু এত সুন্দর।'], close: 'ভালোবাসাসহ' },
  { name: 'ধন্যবাদ', d: 'কৃতজ্ঞতা জানাতে', paper: 'leaf', sal: 'শ্রদ্ধেয় …,', body: ['আপনার সাহায্যের জন্য আন্তরিক ধন্যবাদ।', '…', 'এই উপকারের কথা আমি কখনও ভুলব না।'], close: 'বিনীত' },
  { name: 'ক্ষমা চাওয়া', d: 'ভুল স্বীকার', paper: 'rain', sal: 'প্রিয় …,', body: ['আমার ব্যবহারে তুমি কষ্ট পেয়েছ, সেজন্য আমি সত্যিই দুঃখিত।', '…', 'আমাকে ক্ষমা করে দিও।'], close: 'ইতি' },
  { name: 'জন্মদিনের শুভেচ্ছা', d: 'উষ্ণ কামনা', paper: 'dusk', sal: 'প্রিয় …,', body: ['জন্মদিনের অনেক অনেক শুভেচ্ছা!', '…', 'সুস্থ থেকো, হাসিখুশি থেকো — এই কামনা।'], close: 'শুভকামনায়' },
  { name: 'অভিনন্দন', d: 'সাফল্যের খবরে', paper: 'gold', sal: 'প্রিয় …,', body: ['তোমার সাফল্যের খবর শুনে খুবই আনন্দিত হলাম।', '…'], close: 'শুভেচ্ছান্তে' },
  { name: 'ভবিষ্যতের নিজেকে', d: 'সময়ের কাছে চিঠি', paper: 'vintage', sal: 'ভবিষ্যতের আমি,', body: ['এখন আমার জীবনে যা চলছে: …', 'আমার স্বপ্ন: …', 'জানি না তুমি সেগুলো পেরেছ কি না। তবু আশা করি, তুমি ভালো আছো।'], close: 'তোমার অতীত' },
  { name: 'আবেদনপত্র', d: 'দাপ্তরিক নিয়মে', paper: 'classic', sal: 'জনাব,', body: ['বিষয়: …', 'সবিনয় নিবেদন এই যে, …', 'অতএব, মহোদয় অনুগ্রহপূর্বক … ব্যবস্থা করলে বাধিত থাকব।'], close: 'বিনীত নিবেদক' },
  { name: 'নিমন্ত্রণ', d: 'অনুষ্ঠানে ডাকতে', paper: 'airmail', sal: 'প্রিয় …,', body: ['আগামী … তারিখে আমাদের বাড়িতে একটি ছোট আয়োজন করেছি।', 'তুমি এলে আমরা খুব খুশি হব।', 'সময়: …   স্থান: …'], close: 'আন্তরিক আমন্ত্রণসহ' }
];
function focusEnd(el) { el.focus(); const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
function setSal(p) {
  const w = fSal.textContent.trim().replace(/[,،]\s*$/, '').split(/\s+/).filter(Boolean); if (SALS.includes(w[0])) w.shift();
  const n = w.join(' '); fSal.textContent = p + ' ' + n + (n && S.comma ? ',' : ''); markDirty(); focusEnd(fSal);
}
function setClose(p, focus = true) {
  fClose.innerHTML = esc(p) + ',' + (S.name ? `<div>${esc(S.name)}</div>` : '<div><br></div>'); markDirty(); if (focus && !S.name) focusEnd(fClose);
}
function addPhrase(t) { focusEnd(fBody); insertText(t + ' '); }
function useTpl(t, withPaper) {
  fSal.textContent = t.sal; fBody.innerHTML = t.body.map(p => `<div>${esc(p)}</div>`).join('<div><br></div>'); setClose(t.close, false);
  if (withPaper) { cur.pc = {}; setPaper(t.paper); } markDirty();
}
async function startTpl(t) {
  if (!await confirmDiscard()) return;
  newLetter(''); useTpl(t, true); from = 'lib'; closeDetail(); showView('app'); focusEnd(fSal);
}
function buildHelpers() {
  const hp = $('#helpers'), chips = (a, id) => `<div class="chipset" id="${id}">${a.map(x => `<button type="button" class="chip" data-v="${x}">${x}</button>`).join('')}</div>`;
  hp.innerHTML = `<h3 class="panel-h">লেখার সহায়ক</h3><div class="hl">সম্বোধন</div>${chips(SALS, 'hSal')}<div class="hl">সমাপ্তি</div>${chips(CLOSES, 'hClose')}
    <div class="hl">বাক্যভাণ্ডার</div><select class="sel" id="hCat">${Object.keys(PHRASES).map(k => `<option>${k}</option>`).join('')}</select><div class="phr" id="hPhr"></div>
    <div class="hl">টেমপ্লেট বসান</div><select class="sel" id="hTpl"><option value="">বেছে নিন…</option>${TPLS.map((t, i) => `<option value="${i}">${t.name}</option>`).join('')}</select>`;
  const phr = () => { $('#hPhr').innerHTML = PHRASES[$('#hCat').value].map(t => `<button type="button">${t}</button>`).join(''); };
  phr(); $('#hCat').onchange = phr;
  hp.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  $('#hSal').onclick = e => { const b = e.target.closest('.chip'); if (b) setSal(b.dataset.v); };
  $('#hClose').onclick = e => { const b = e.target.closest('.chip'); if (b) setClose(b.dataset.v); };
  $('#hPhr').onclick = e => { const b = e.target.closest('button'); if (b) addPhrase(b.textContent); };
  $('#hTpl').onchange = async e => {
    const t = TPLS[e.target.value]; e.target.value = ''; if (!t) return;
    if (!isEmpty() && !await ask('বর্তমান লেখার জায়গায় টেমপ্লেটের লেখা বসবে। এগোবেন?', 'বসান')) return;
    useTpl(t, false);
  };
}

/* কাগজের ছাঁচ ও নিজের মতো সাজানো */
function buildPaperUI() {
  const tiles = $('#tiles');
  tiles.innerHTML = PAPERS.map(p => `<button class="paper-tile" type="button" data-k="${p[0]}" aria-pressed="false"><span class="sw-t" style="background:${p[2]};color:${p[3]}">আ</span><span class="tl">${p[1]}</span></button>`).join('');
  tiles.onclick = e => { const b = e.target.closest('.paper-tile'); if (b) { setPaper(b.dataset.k); markDirty(); } };
  const o = a => a.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  $('#custom').innerHTML = `
    <label class="cf"><span>কাগজের রঙ</span><input type="color" data-pc="bg"></label>
    <label class="cf"><span>লেখার রঙ</span><input type="color" data-pc="ink"></label>
    <label class="cf"><span>ফ্রেমের রঙ</span><input type="color" data-pc="frameC"></label>
    <label class="cf"><span>ফ্রেম</span><select class="sel" data-pc="frame">${o([['', 'কাগজের মতো'], ['none', 'নেই'], ['single', 'একরেখা'], ['double', 'দুই রেখা'], ['dotted', 'বিন্দু'], ['thick', 'মোটা'], ['airmail', 'এয়ারমেইল']])}</select></label>
    <label class="cf"><span>দাগ</span><select class="sel" data-pc="rule">${o([['', 'কাগজের মতো'], ['none', 'নেই'], ['lines', 'লাইন'], ['grid', 'গ্রিড'], ['dots', 'বিন্দু']])}</select></label>
    <label class="cf"><span>আকার</span><select class="sel" data-pc="size">${o([['a4', 'A4'], ['a5', 'A5'], ['letter', 'লেটার'], ['card', 'পোস্টকার্ড'], ['square', 'চৌকো']])}</select></label>
    <label class="cf"><span>লেখার মাপ</span><input type="range" min="80" max="140" step="5" data-pc="fs"></label>
    <label class="cf"><span>লাইনের ফাঁক</span><input type="range" min="150" max="260" step="10" data-pc="lh"></label>
    <label class="cf"><span>মার্জিন</span><input type="range" min="5" max="14" step="1" data-pc="mar"></label>
    <button class="abtn" id="pcReset" type="button">কাগজ আগের মতো করুন</button>`;
  $('#custom').addEventListener('input', e => {
    const el = e.target.closest('[data-pc]'); if (!el) return; const k = el.dataset.pc; let v = el.value;
    if (['fs', 'lh', 'mar'].includes(k)) v = +v;
    if (v === '' || (k === 'size' && v === 'a4')) delete cur.pc[k]; else cur.pc[k] = v;
    applyPaper(); markDirty();
  });
  $('#pcReset').onclick = () => { cur.pc = {}; applyPaper(); markDirty(); };
  refreshPaperUI();
}
function refreshPaperUI() {
  const t = $('#tiles'); if (!t || !t.children.length) return;
  $$('.paper-tile').forEach(b => { const on = b.dataset.k === paperStyle; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const p = PAPERS.find(x => x[0] === paperStyle), c = cur.pc || {}, d = { bg: p[2], ink: p[3], frameC: p[5] || p[3], fs: 100, lh: 190, mar: 9, size: 'a4' };
  $$('[data-pc]').forEach(el => { const k = el.dataset.pc; el.value = c[k] != null && c[k] !== '' ? c[k] : (k in d ? d[k] : ''); });
}

/* ফোকাস মোড · কপি */
function exitFocus() { $('#app').classList.remove('focus'); $('#focusOff').hidden = true; }
$('#focusBtn').addEventListener('click', () => { $('#app').classList.add('focus'); $('#focusOff').hidden = false; focusEnd(fBody); });
$('#focusOff').addEventListener('click', exitFocus);
$('#copyBtn').addEventListener('click', async () => {
  const t = FLDS.map(f => f.innerText.trim()).filter(Boolean).join('\n\n'); if (!t) { toast('কপি করার মতো কিছু নেই'); return; }
  try { await navigator.clipboard.writeText(t); toast('লেখা কপি হয়েছে'); } catch { toast('কপি করা যায়নি'); }
});

/* সেটিংস */
const ACC = { '': [null, null, '#17171a'], forest: ['#2f6b4a', '#7fcf9f'], ocean: ['#2a5ea8', '#8fb8f5'], plum: ['#7a3f8f', '#cfa0e0'], rose: ['#b8456a', '#f19ab8'], clay: ['#9a5a32', '#e0a77c'] };
const SCHEMA = [
  ['রূপ', [['theme', 'রঙের ধরন', 'sel', [['auto', 'স্বয়ংক্রিয়'], ['light', 'লাইট'], ['dark', 'ডার্ক']]], ['accent', 'থিম রঙ', 'sw', Object.keys(ACC)]]],
  ['লেখা', [['defPaper', 'নতুন চিঠির কাগজ', 'sel', PAPERS.map(p => [p[0], p[1]])], ['name', 'আমার নাম (সমাপ্তির নিচে বসবে)', 'txt'],
    ['autoDate', 'নতুন চিঠিতে আজকের তারিখ', 'chk'], ['autoClose', 'নতুন চিঠিতে সমাপ্তি-লাইন', 'chk'], ['closeP', 'সমাপ্তির শব্দ', 'sel', CLOSES.map(x => [x, x])],
    ['comma', 'সম্বোধনের শেষে কমা নিজে বসান', 'chk'], ['spell', 'বানান যাচাই', 'chk'],
    ['autosave', 'স্বয়ংক্রিয় সংরক্ষণ', 'sel', [[0, 'বন্ধ'], [30, '৩০ সেকেন্ড'], [60, '১ মিনিট'], [180, '৩ মিনিট']]]]],
  ['এক্সপোর্ট', [['pdfA4', 'PDF সবসময় A4 পাতায়', 'chk'], ['q', 'ছবির মান', 'sel', [[2, 'সাধারণ'], [3, 'উচ্চ']]]]],
  ['নিরাপত্তা', [['lock', 'নিষ্ক্রিয় থাকলে নিজে লক হবে', 'sel', [[0, 'কখনও না'], [5, '৫ মিনিট'], [15, '১৫ মিনিট'], [30, '৩০ মিনিট']]]]]
];
function setThemePref(v) {
  try { v === 'auto' ? localStorage.removeItem(THEME_KEY) : localStorage.setItem(THEME_KEY, v); } catch {}
  applyTheme(v === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : v);
}
let asT, idleT;
function resetIdle() {
  clearTimeout(idleT); if (!S.lock) return;
  idleT = setTimeout(async () => {
    if (!hasAuth()) return;
    if (dirty && !isEmpty()) await save(true);
    await syncNow(); if ((getPending() || []).length) { resetIdle(); return; }
    wipeLock();
  }, S.lock * 6e4);
}
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, resetIdle, { passive: true }));
function applySettings() {
  const d = document.documentElement, a = ACC[S.accent] || ACC[''], dark = d.dataset.theme === 'dark';
  ['--primary', '--on-primary', '--accent'].forEach(p => d.style.removeProperty(p));
  if (a[0]) { const c = dark ? a[1] : a[0]; d.style.setProperty('--primary', c); d.style.setProperty('--on-primary', dark ? '#141414' : '#fff'); d.style.setProperty('--accent', c); }
  FLDS.forEach(f => { f.spellcheck = !!S.spell; });
  clearInterval(asT);
  if (S.autosave) asT = setInterval(() => { if (dirty && !isEmpty() && hasAuth() && !$('#app').hidden) save(true); }, S.autosave * 1000);
  resetIdle();
}
function backupOut() {
  const u = URL.createObjectURL(new Blob([JSON.stringify(loadAll().filter(x => !x.del))], { type: 'application/json' }));
  download(u, `chithi-backup-${stamp()}.json`); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
async function backupIn(e) {
  try {
    const a = JSON.parse(await e.target.files[0].text()); if (!Array.isArray(a)) throw 0;
    const m = new Map(loadAll().map(x => [x.id, x])); let n = 0;
    a.forEach(x => { if (x && x.id && (!m.has(x.id) || m.get(x.id).t < x.t)) { m.set(x.id, x); addPending(x.id); n++; } });
    if (storeAll([...m.values()])) { updateCount(); renderLibraryIfOpen(); refreshOrganize(); syncNow(); toast(`${bn(n)} টি ফিরে এসেছে`); }
  } catch { toast('ফাইলটি পড়া যায়নি'); }
  e.target.value = '';
}
function buildSettings() {
  const body = $('#setBody'); body.innerHTML = '';
  const commit = () => { try { localStorage.setItem(LS_SET, JSON.stringify(S)); } catch {} applySettings(); };
  SCHEMA.forEach(([title, rows]) => {
    body.append(h('h4', { class: 'sh', text: title }));
    rows.forEach(([k, label, type, opts]) => {
      const num = typeof SD[k] === 'number', val = k === 'theme' ? (localStorage.getItem(THEME_KEY) || 'auto') : S[k]; let ctl;
      if (type === 'chk') ctl = h('input', { type: 'checkbox', ...(S[k] ? { checked: '' } : {}), onchange: e => { S[k] = e.target.checked ? 1 : 0; commit(); } });
      else if (type === 'txt') ctl = h('input', { type: 'text', class: 'txt', maxlength: '30', value: S[k], oninput: e => { S[k] = e.target.value.trim(); commit(); }, onkeydown: e => { if (e.key === 'Enter') e.preventDefault(); } });
      else if (type === 'sw') ctl = h('div', { class: 'swr' }, opts.map(o => h('button', { type: 'button', class: 'swatch' + (S[k] === o ? ' sel' : ''), style: `background:${ACC[o][0] || ACC[''][2]}`, 'aria-label': o || 'ডিফল্ট',
        onclick: () => { S[k] = o; commit(); buildSettings(); } })));
      else { ctl = h('select', { class: 'sel', onchange: e => { if (k === 'theme') setThemePref(e.target.value); else { S[k] = num ? +e.target.value : e.target.value; commit(); } } }, opts.map(([v, l]) => new Option(l, v))); ctl.value = String(val); }
      body.append(h(type === 'sw' ? 'div' : 'label', { class: 'sr' }, h('span', { text: label }), ctl));
    });
  });
  body.append(h('h4', { class: 'sh', text: 'তথ্য' }),
    h('div', { class: 'sr' }, h('span', { text: 'ব্যাকআপ (JSON)' }), h('div', { class: 'swr' },
      h('button', { class: 'abtn', type: 'button', text: 'নামান', onclick: backupOut }),
      h('label', { class: 'abtn' }, 'ফিরিয়ে আনুন', h('input', { type: 'file', accept: 'application/json,.json', hidden: '', onchange: backupIn })))),
    h('div', { class: 'sr' }, h('span', { text: 'সেটিংস এই ডিভাইসেই থাকে' }),
      h('button', { class: 'abtn danger', type: 'button', text: 'আগের অবস্থায় ফেরান', onclick: () => { Object.assign(S, SD); try { localStorage.removeItem(LS_SET); } catch {} applySettings(); buildSettings(); } })));
}
$$('.open-set').forEach(b => b.addEventListener('click', () => { closePops(); buildSettings(); $('#dlgSet').showModal(); }));

/* ================= শুরু ================= */
(function init() {
  buildPaperUI(); buildHelpers(); applySettings();
  let d = null; try { d = JSON.parse(localStorage.getItem(LS_DRAFT)); } catch {}
  if (d && (d.id || textOf(d.sal || '') || textOf(d.body || '') || textOf(d.close || ''))) { restore(d); dirty = !!d.dirty; refreshMeta(); }
  else newLetter();
  refreshOrganize();
  if (getPending() === null) setPending(loadAll().map(x => x.id)); // আগের সংস্করণের চিঠিগুলো প্রথমবার সার্ভারে যাবে
  if (hasAuth()) { unlock(); syncNow(); }
  updateCount();
})();

})();

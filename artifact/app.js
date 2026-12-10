/* DRAWER$ app: router, screens and interactions. */
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = () => Me.data().settings;
const t = (k, vars) => { let s = (I18N[S().lang] || I18N.en)[k] || I18N.en[k] || k; for (const v in vars || {}) s = s.replace('{' + v + '}', vars[v]); return s; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const shortName = it => (it.model && it.model.length < 22 ? it.model : it.name);
let after = [];          // hooks to run after each render
let ui = { room: 'All', range: 6, mcat: 'All', q: '', scan: null, edit: null, texts: {}, post: null, lastWorth: 0 };

/* ---------- Icons ---------- */
const I = {
  stuff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 12h18M10 8h4M10 16h4"/></svg>',
  market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.5"/></svg>',
  deals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3M17 17H5l3 3"/></svg>',
  impact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-5-3-8-6.5-8-11a8 8 0 0 1 16 0c0 4.5-3 8-8 11z"/><path d="M12 8v6M9 11h6"/></svg>',
  back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
  speak: '🔊', mic: '🎤',
};

/* ---------- Photos & crops ---------- */
const urlCache = {};
function photoURL(id) {
  if (!id) return null;
  if (urlCache[id]) return urlCache[id];
  const d = Photos.get(id); if (!d) return null;
  if (d.startsWith('data:image/svg')) return (urlCache[id] = d);
  try { const [h, b] = d.split(','); const bin = atob(b); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); urlCache[id] = URL.createObjectURL(new Blob([a], { type: h.slice(5, h.indexOf(';')) })); } catch { urlCache[id] = d; }
  return urlCache[id];
}
function cropStyle(it, S) {
  const src = photoURL(it.photo); if (!src || it.w == null) return '';
  const W = it.pw || 1000, H = it.ph || 750, region = Math.max(it.w * W, it.h * H) * 1.25, z = S / region;
  return `background-image:url('${src}');background-size:${W * z}px ${H * z}px;background-position:${S / 2 - it.x * W * z}px ${S / 2 - it.y * H * z}px;`;
}
function thumb(it, cls = '', S = 60) {
  const st = cropStyle(it, S);
  if (st) return `<div class="thumb ${cls}" style="${st}" role="img" aria-label="${esc(it.name)}"></div>`;
  return `<div class="thumb ${cls}" style="background:${(CAT_COLOR[it.cat] || '#7B5CFF')}22" role="img" aria-label="${esc(it.name)}">${CAT_ICON[it.cat] || '📦'}</div>`;
}
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
async function makeCrop(it, size = 480) {
  const src = photoURL(it.photo); if (!src) return null;
  const img = await loadImg(src); const W = it.pw || img.naturalWidth, H = it.ph || img.naturalHeight;
  const r = Math.max(it.w * W, it.h * H) * 1.25, c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, size, size);
  const sx = img.naturalWidth / W, sy = img.naturalHeight / H;
  g.drawImage(img, (it.x * W - r / 2) * sx, (it.y * H - r / 2) * sy, r * sx, r * sy, 0, 0, size, size);
  return c.toDataURL('image/jpeg', .82);
}
function pickPhoto() {
  return new Promise(res => {
    const inp = $('#fileIn'); inp.value = '';
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return res(null);
      const img = await loadImg(URL.createObjectURL(f)).catch(() => null);
      if (!img) { toast("Couldn't open that photo. Try another one."); return res(null); }
      const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      res({ url: c.toDataURL('image/jpeg', .82), w: c.width, h: c.height });
    };
    inp.click();
  });
}

/* ---------- Feedback: toast, confetti, sound, speech ---------- */
let toastT;
function toast(msg, ms = 2600) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), ms); }
function coin() {
  if (!S().sound) return;
  try { const a = new (window.AudioContext || window.webkitAudioContext)(); [[988, 0], [1319, .09]].forEach(([f, d]) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.08, a.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d + .35); o.connect(g).connect(a.destination); o.start(a.currentTime + d); o.stop(a.currentTime + d + .4); }); } catch {}
}
function confetti() {
  if (reduced) return;
  const c = $('#confetti'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#00C27A', '#FF5A5F', '#FFC83D', '#7B5CFF', '#2FA8FF', '#FF4FA3'];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .55, vx: (Math.random() - .5) * 14, vy: -Math.random() * 16 - 6, s: Math.random() * 8 + 5, r: Math.random() * 6, c: cols[Math.floor(Math.random() * 6)] }));
  let f = 0; (function tick() { g.clearRect(0, 0, c.width, c.height); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .5; p.r += .2; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); }); if (++f < 110) requestAnimationFrame(tick); else g.clearRect(0, 0, c.width, c.height); })();
}
function speak(text) {
  if (!('speechSynthesis' in window)) return toast('Read aloud is not supported on this browser.');
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(Tr.tr(text));
  u.lang = Tr.locale(); const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith(u.lang.slice(0, 2))); if (v) u.voice = v; u.rate = .95; speechSynthesis.speak(u);
}
function listen(input) {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!R) return toast('Voice input is not supported on this browser. Try Chrome.');
  const r = new R(); r.lang = Tr.locale(); r.interimResults = false;
  toast('Listening… say the brand or model'); r.onresult = e => { input.value = e.results[0][0].transcript; input.dispatchEvent(new Event('input')); }; r.onerror = () => toast("Didn't catch that. Try again."); r.start();
}
function rollUp(el, to, from) {
  if (!el) return; if (reduced || from === to) { el.textContent = money(to); return; }
  const t0 = performance.now(), d = 900; (function f(now) { const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = money(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(f); })(t0);
}
function sheet(html) { const s = $('#sheet'); s.innerHTML = `<div class="scrim" data-act="closeSheet"></div><div class="panel" role="dialog" aria-modal="true">${html}</div>`; s.classList.add('open'); setTimeout(() => { const f = s.querySelector('input,button.btn,select'); f && f.focus(); }, 50); }
function closeSheet() { $('#sheet').classList.remove('open'); $('#sheet').innerHTML = ''; }

/* ---------- Data helpers ---------- */
const items = () => Me.data().items;
const active = () => items().filter(i => !i.done);
const getItem = id => items().find(i => i.id === id);
function saveItem(it) { Me.patch(d => { const i = d.items.findIndex(x => x.id === it.id); if (i >= 0) d.items[i] = it; }); }
function choiceOf(it) { return it.choice || decide(it, S().tv); }
function loadExample() {
  Me.patch(d => {
    if (d.items.some(i => i.example)) return;
    SAMPLE_ITEMS.forEach(s => d.items.push({ ...s, id: uid(), photo: 'sample', pw: 1000, ph: 750, example: true, added: Date.now() }));
    d.onboarded = true;
  });
}
function notifCount() {
  const me = Users.current().id, m = Market.data();
  const mine = m.listings.filter(l => l.sellerId === me && l.status === 'open').map(l => l.id);
  const waiting = m.offers.filter(o => mine.includes(o.listingId) && o.status === 'waiting').length;
  return waiting + m.notifs.filter(n => n.uid === me && !n.read).length;
}
function sellWindow(it) {
  const rules = { phone: [8, 1], console: [11, 15], laptop: [0, 31], fan: [4, 31] }, r = rules[it.cat]; if (!r || it.hazard) return null;
  const now = new Date(); let d = new Date(now.getFullYear(), r[0], r[1]); if (d < now) d = new Date(now.getFullYear() + 1, r[0], r[1]);
  const days = Math.ceil((d - now) / 864e5); if (days > 60) return null;
  return `Your ${shortName(it)}'s best selling window closes in ${days < 14 ? days + ' day' + (days === 1 ? '' : 's') : Math.round(days / 7) + ' weeks'}.`;
}

/* ---------- Chrome: top bar, tab bar ---------- */
const ROOT_TABS = ['home', 'market', 'scan', 'deals', 'impact'];
function chrome(route, title) {
  const u = Users.current();
  $('#topbar').innerHTML = ROOT_TABS.includes(route)
    ? `<div class="logo" aria-label="DRAWER$">DRAWER$</div>
       ${S().downsize ? '<button class="iconbtn" data-go="downsize">🧓 Simple mode</button>' : ''}
       <button class="iconbtn" data-go="settings" aria-label="Settings and account">${esc(u.name.slice(0, 12))} ⚙️</button>`
    : `<button class="iconbtn back" data-act="back" aria-label="Go back">${I.back} Back</button><div class="grow" style="font-weight:800;text-align:center">${esc(title || '')}</div><div style="width:44px"></div>`;
  const n = notifCount();
  const tab = (r, label, icon) => `<button class="tab ${route === r ? 'on' : ''}" data-go="${r}" aria-current="${route === r ? 'page' : 'false'}">${icon}<span>${label}</span>${r === 'deals' && n ? `<span class="badge" aria-label="${n} things need attention">${n}</span>` : ''}</button>`;
  $('#tabbar').innerHTML = route === 'welcome' || route === 'login' ? '' : tab('home', t('stuff'), I.stuff) + tab('market', t('market'), I.market) +
    `<div><button class="scanbtn" data-go="scan" aria-label="${t('scan')}">${I.scan}${t('scan')}</button></div>` + tab('deals', t('deals'), I.deals) + tab('impact', t('impact'), I.impact);
  $('#tabbar').style.display = route === 'welcome' || route === 'login' ? 'none' : '';
}

/* ---------- Router ---------- */
const routes = {};
let lastRoute = '', lastTitle = '';
function go(p) { const h = '#/' + p; if (location.hash === h) { closeSheet(); render(); } else location.hash = h; }
function render(keepScroll) {
  const [r, ...args] = (location.hash.slice(2) || '').split('/').map(decodeURIComponent);
  const d = Me.data();
  let route = r || (d.onboarded || d.items.length ? 'home' : 'welcome');
  if (!routes[route]) route = 'home';
  if (Cloud.guest && SIGNIN_ROUTES[route]) return renderSignInWall(route);
  after = []; $('#sticky').innerHTML = '';
  const top = view.scrollTop;
  const out = routes[route](...args);
  chrome(route, out.title); lastTitle = out.title;
  view.innerHTML = (navigator.onLine ? (Cloud.offline ? '<div class="offline">Can\'t reach the server. Showing your last saved copy.</div>' : '') : '<div class="offline">You\'re offline. Saved stuff still works; AI and new posts will wait.</div>') + out.html;
  if (out.sticky) $('#sticky').innerHTML = out.sticky;
  after.forEach(f => f());
  if (keepScroll && route === lastRoute) view.scrollTop = top; else { view.scrollTop = 0; if (route !== lastRoute) view.focus({ preventScroll: true }); }
  lastRoute = route;
}
window.addEventListener('hashchange', () => { closeSheet(); render(); });
onRemote(() => {
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && view.contains(a)) { chrome(lastRoute, lastTitle); return; }
  if ($('#sheet').classList.contains('open') || ui.scan?.loading) { chrome(lastRoute, lastTitle); return; }
  render(true);
});
addEventListener('online', () => render(true)); addEventListener('offline', () => render(true));

/* ---------- Onboarding ---------- */
routes.welcome = () => {
  after.push(() => { const s = $('.slides'); s && s.addEventListener('scroll', () => { const i = Math.round(s.scrollLeft / s.clientWidth); document.querySelectorAll('.dots span').forEach((d, j) => d.classList.toggle('on', i === j)); }); });
  const slide = (bg, em, h, p) => `<div class="slide"><div class="art" style="background:${bg}">${em}</div><h1>${h}</h1><p class="muted">${p}</p></div>`;
  return { html: `<div class="onb">
    <div class="row between"><div class="logo">DRAWER$</div>
      <select class="input" style="width:auto;min-height:44px" data-act="lang" aria-label="Language">${Object.entries({ en: 'English', zh: '中文', ms: 'Bahasa Melayu', ta: 'தமிழ்' }).map(([k, v]) => `<option value="${k}" ${S().lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
    <p class="muted small" style="margin-top:4px">Your home is a portfolio. Stop letting it depreciate.</p>
    <div class="slides" aria-roledescription="carousel">
      ${slide('var(--hero)', '📸', 'Snap a photo of your stuff', 'A room, a shelf or a messy drawer. We spot every item for you.')}
      ${slide('linear-gradient(135deg,#00C27A,#2FA8FF)', '💰', "See what it's worth and what you're losing", 'Real Singapore second-hand prices, and how much waiting costs you.')}
      ${slide('linear-gradient(135deg,#FFC83D,#FF8A3D)', '🎁', 'Sell, fix, swap or give away in one tap', 'We pick the best next life for each thing, and track the good you do.')}
    </div>
    <div class="dots" aria-hidden="true"><span class="on"></span><span></span><span></span></div>
    <button class="btn grad full" data-act="tryExample">✨ Try an example home</button>
    <div style="height:10px"></div>
    <button class="btn ghost full" data-act="startScan">📸 Scan my room</button>
    <p class="muted small" style="text-align:center">No sign-up needed. Your stuff stays on this device.</p></div>` };
};

/* ---------- Home: My stuff ---------- */
function chartBlock(list, months, id = 'chart', small = false) {
  const now = list.reduce((s, i) => s + value(i), 0);
  const pts = []; for (let m = 0; m <= months; m += months / 24) pts.push([m, list.reduce((s, i) => s + keepValue(i, m), 0)]);
  const end = pts[pts.length - 1][1], lo = Math.min(end, now) * .85, hi = now * 1.04 || 1;
  const W = 340, H = small ? 130 : 170, X = m => 8 + (m / months) * (W - 16), Y = v => 14 + (1 - (v - lo) / (hi - lo || 1)) * (H - 40);
  const path = pts.map(([m, v], i) => (i ? 'L' : 'M') + X(m).toFixed(1) + ' ' + Y(v).toFixed(1)).join(' ');
  const until = new Date(); until.setMonth(until.getMonth() + months);
  return `<div class="chart" id="${id}" data-months="${months}" data-now="${now}" aria-label="Chart: sell today for ${money(now)}, or keep it and it drops to ${money(end)} in ${months} months">
    <svg viewBox="0 0 ${W} ${H}" style="height:auto">
      <line x1="8" x2="${W - 8}" y1="${Y(now)}" y2="${Y(now)}" stroke="var(--green)" stroke-width="4" stroke-linecap="round"/>
      <path d="${path}" fill="none" stroke="var(--coral)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${small ? 0 : 0}"/>
      <path d="${path} L ${X(months)} ${H - 22} L 8 ${H - 22} Z" fill="var(--coral)" opacity=".07"/>
      <text class="lbl" x="10" y="${Y(now) - 8}" fill="var(--green-d)">Sell today: ${money(now)}</text>
      <text class="lbl" x="${W - 10}" y="${Math.min(H - 26, Y(end) + 18)}" text-anchor="end" fill="var(--coral-d)">Keep it: ${money(end)}</text>
      <text x="8" y="${H - 4}" font-size="12" fill="var(--ink2)">Today</text><text x="${W - 8}" y="${H - 4}" font-size="12" text-anchor="end" fill="var(--ink2)">${MONTHS[until.getMonth()].slice(0, 3)} ${until.getFullYear()}</text>
      <g class="cursor" style="display:none"><line y1="10" y2="${H - 22}" stroke="var(--ink2)" stroke-dasharray="4 4"/><circle r="7" fill="var(--coral)" stroke="#fff" stroke-width="3"/></g>
    </svg></div>`;
}
function bindChart(id, list, onMove, onEnd) {
  const el = document.getElementById(id); if (!el) return;
  const svg = el.querySelector('svg'), cur = el.querySelector('.cursor'), months = +el.dataset.months, vb = svg.viewBox.baseVal;
  const now = list.reduce((s, i) => s + value(i), 0), end = list.reduce((s, i) => s + keepValue(i, months), 0), lo = Math.min(end, now) * .85, hi = now * 1.04 || 1, H = vb.height;
  const move = e => {
    const r = svg.getBoundingClientRect(), fx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), m = fx * months;
    const v = list.reduce((s, i) => s + keepValue(i, m), 0), x = 8 + fx * (vb.width - 16), y = 14 + (1 - (v - lo) / (hi - lo || 1)) * (H - 40);
    cur.style.display = ''; cur.querySelector('line').setAttribute('x1', x); cur.querySelector('line').setAttribute('x2', x); cur.querySelector('circle').setAttribute('cx', x); cur.querySelector('circle').setAttribute('cy', y);
    const d = new Date(); d.setDate(d.getDate() + Math.round(m * 30.4)); onMove(v, d);
  };
  const end_ = () => { cur.style.display = 'none'; onEnd(); };
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); move(e); });
  el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || el.hasPointerCapture(e.pointerId)) move(e); });
  el.addEventListener('pointerup', end_); el.addEventListener('pointerleave', end_); el.addEventListener('pointercancel', end_);
}
function itemRow(it) {
  const s = it.done ? { t: `Done: ${ACTION[it.done.type]?.past || 'finished'}`, c: 'st-ok' } : statusLine(it), a = ACTION[choiceOf(it)];
  return `<button class="item press ${it.done ? 'done' : ''}" data-go="item/${it.id}" data-id="${it.id}">
    ${thumb(it)}<div class="grow"><div class="name">${esc(it.name)}</div><div class="status ${s.c}">${esc(s.t)}</div></div>
    <div><div class="price">${it.hazard ? '–' : money(value(it))}</div>${it.done ? '' : `<span class="pill ${a.cls}">${a.tag}</span>`}</div></button>`;
}
routes.home = () => {
  const d = Me.data(), act = d.items.filter(i => !i.done);
  if (!d.items.length) return { html: `<div class="empty"><div class="em">🗄️</div><h1>Nothing here yet</h1><p>Snap a room, shelf or drawer and we'll find what your stuff is worth.</p></div>
      <button class="btn grad full" data-go="scan">📸 Scan my room</button><div style="height:10px"></div><button class="btn ghost full" data-act="tryExample">✨ Try an example home</button>` };
  const worth = act.reduce((s, i) => s + value(i), 0), loss = act.reduce((s, i) => s + monthlyLoss(i), 0);
  const hazards = act.filter(i => i.hazard);
  const top = act.filter(i => !i.hazard).sort((a, b) => monthlyLoss(b) - monthlyLoss(a))[0];
  const rooms = {}; d.items.forEach(i => { if (!i.done) rooms[i.room || 'Other'] = (rooms[i.room || 'Other'] || 0) + value(i); });
  const shown = d.items.filter(i => ui.room === 'All' || (i.room || 'Other') === ui.room).sort((a, b) => (!!a.done - !!b.done) || (!!b.hazard - !!a.hazard) || monthlyLoss(b) - monthlyLoss(a));
  const windows = act.map(sellWindow).filter(Boolean);
  const from = ui.lastWorth; ui.lastWorth = worth;
  after.push(() => {
    rollUp($('#worth'), Math.round(worth), Math.round(from));
    bindChart('chart', act, (v, dt) => { $('#heroLabel').textContent = `If you keep it all until ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}:`; $('#worth').textContent = money(Math.round(v)); $('#worth').style.opacity = .92; },
      () => { $('#heroLabel').textContent = t('worth'); $('#worth').textContent = money(Math.round(worth)); $('#worth').style.opacity = 1; });
  });
  const tf = top && choiceOf(top);
  return { html: `
    ${d.items.some(i => i.example) ? '<span class="examplechip">Example data: try things out freely</span>' : ''}
    <section class="hero" aria-live="polite"><div class="label" id="heroLabel">${t('worth')}</div><div class="big" id="worth">${money(Math.round(from))}</div>
      ${loss > .005 ? `<span class="lose">${t('waiting', { x: money(loss, 2) })}</span>` : ''}</section>
    ${hazards.map(h => `<div class="warn" role="alert"><div class="wi">!</div><div class="grow"><b>Safety warning: ${esc(h.name)}</b><p class="small">${esc(h.hazard)}</p><button class="link" data-go="item/${h.id}">What to do →</button></div></div>`).join('')}
    ${top ? `<div class="card press" data-go="item/${top.id}" style="border:3px solid var(--green)"><div class="row"><span class="pill ${ACTION[tf].cls}">${t('doFirst')}</span></div>
      <h3 style="margin-top:10px">${ACTION[tf].title}: your ${esc(shortName(top))} (about ${money(value(top))})</h3>
      <p class="muted">It loses about ${money(monthlyLoss(top), 2)} every month you wait.</p><span class="link">${t('showHow')}</span></div>` : ''}
    ${windows.map(w => `<div class="tip">⏰ ${esc(w)}</div>`).join('')}
    <h2>Keep it vs sell today</h2>
    <div class="card">${chartBlock(act, ui.range)}
      <div class="chips" role="group" aria-label="Time range">${[[1, '1 month'], [3, '3 months'], [6, '6 months'], [12, '1 year']].map(([m, l]) => `<button class="chip ${ui.range === m ? 'on' : ''}" data-act="range" data-v="${m}">${l}</button>`).join('')}</div>
      <p class="muted small">Drag across the chart to see the future.</p></div>
    <h2>Rooms</h2>
    <div class="chips"><button class="roomchip ${ui.room === 'All' ? 'on' : ''}" data-act="room" data-v="All">Everything<b>${money(worth)}</b></button>
      ${Object.entries(rooms).map(([r, v]) => `<button class="roomchip ${ui.room === r ? 'on' : ''}" data-act="room" data-v="${esc(r)}">${esc(r)}<b>${money(v)}</b></button>`).join('')}</div>
    <div class="row between"><h2>Your stuff</h2><button class="btn ghost sm" data-go="scan">+ Add more</button></div>
    ${shown.map(itemRow).join('')}
    <div class="row wrap" style="margin-top:14px"><button class="btn ghost sm" data-go="buysmart">🛒 Buy-Smart check</button><button class="btn ghost sm" data-go="places">📍 Where to take it</button></div>` };
};

/* ---------- Scan ---------- */
// The AI accepts JPEG/PNG/WebP/GIF only. Draw anything else (e.g. the SVG example room) onto a canvas first.
async function aiImage(photo) {
  if (/^data:image\/(jpeg|png|webp|gif)/.test(photo.url)) return photo.url;
  const img = await loadImg(photo.url), c = document.createElement('canvas');
  c.width = photo.w || img.naturalWidth || 1000; c.height = photo.h || img.naturalHeight || 750;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .88);
}
async function runScan(photo, room) {
  ui.scan = { photo, room, loading: true, ids: [], error: null, demo: false }; render();
  const ready = await AI.status();
  let found, summary;
  try {
    if (!ready) throw Object.assign(new Error('demo'), { demo: true });
    const r = await AI.call('scan', { image: await aiImage(photo), room });
    found = r.items; summary = r.summary;
    if (!found.length) { ui.scan = { ...ui.scan, loading: false, error: "We couldn't spot any items. Try a brighter photo, a bit closer." }; return render(); }
    const pid = Photos.put(photo.url);
    found = found.map(f => ({ ...f, id: uid(), photo: pid, pw: photo.w, ph: photo.h, room: room || f.room || 'Other', added: Date.now() }));
  } catch (e) {
    if (!e.demo) { ui.scan = { ...ui.scan, loading: false, error: e.message }; return render(); }
    await new Promise(r => setTimeout(r, 1600));
    const has = items().filter(i => i.example && !i.done);
    found = has.length ? has : SAMPLE_ITEMS.map(s => ({ ...s, id: uid(), photo: 'sample', pw: 1000, ph: 750, example: true, added: Date.now() }));
    ui.scan.photo = { url: SAMPLE_PHOTO, w: 1000, h: 750 }; ui.scan.demo = true; ui.scan.userPhoto = photo.url !== SAMPLE_PHOTO;
    if (has.length) { ui.scan = { ...ui.scan, loading: false, ids: has.map(i => i.id), summary: 'Example room' }; return render(); }
  }
  Me.patch(d => { d.items.push(...found); d.onboarded = true; });
  ui.scan = { ...ui.scan, loading: false, ids: found.map(f => f.id), summary };
  render();
}
async function runLabel(targetId) {
  const p = await pickPhoto(); if (!p) return;
  if (!(await AI.status())) return toast('Reading labels needs the AI connection. Type the brand and model instead.', 3500);
  toast('Reading the label…', 8000);
  try {
    const r = await AI.call('label', { image: p.url });
    if (!r.brand && !r.model) return toast("Couldn't read it. Try a sharper, closer photo.");
    if (targetId) { ui.edit = { id: targetId, brand: r.brand, model: r.model, details: r.details }; go('item/' + targetId); render(true); toast(`Found: ${r.brand} ${r.model}. Tap Update price.`); }
    else sheet(`<h2>We read: ${esc(r.brand)} ${esc(r.model)}</h2><p class="muted">${esc(r.details)}</p><p>Which item is this?</p>${active().map(i => `<button class="item" data-act="applyLabel" data-id="${i.id}" data-b="${esc(r.brand)}" data-m="${esc(r.model)}" data-d="${esc(r.details)}">${thumb(i)}<div class="grow name">${esc(i.name)}</div></button>`).join('') || '<p>Scan a room first.</p>'}`);
  } catch (e) { toast(e.message); }
}
routes.scan = () => {
  const sc = ui.scan;
  if (!sc) return { html: `<h1>Scan your stuff</h1>
    <p class="muted">Take a photo of a room, shelf or drawer. We'll find each thing and what it's worth.</p>
    <label class="f">Which room is this?</label>
    <div class="chips">${ROOMS.map(r => `<button class="chip ${ui.scanRoom === r ? 'on' : ''}" data-act="scanRoom" data-v="${r}">${r}</button>`).join('')}</div>
    <button class="btn grad full" data-act="pickScan" style="min-height:64px;margin-top:10px">📸 Take or upload a photo</button>
    <div style="height:10px"></div>
    <button class="btn ghost full" data-act="exampleScan">🏠 Use the example room photo</button>
    <div class="card flat" style="margin-top:18px"><h3>🏷️ Scan a label or sticker</h3><p class="muted small">Take a close-up of a model sticker or box. We'll fill in the brand and model for a better price.</p><button class="btn ghost sm" data-act="labelScan">Scan a label</button></div>
    <div class="card flat"><h3>🛒 Thinking of buying something?</h3><p class="muted small">Check what it will be worth in 2 years, and if you already own something like it.</p><button class="btn ghost sm" data-go="buysmart">Buy-Smart check</button></div>
    <p class="muted small">Tip: good light, step back so everything fits. Photos are sent to the AI only to find your items.</p>` };
  const its = sc.ids.map(getItem).filter(Boolean);
  if (!sc.loading) after.push(bindDots);
  const total = its.reduce((s, i) => s + (i.hazard ? 0 : value(i)), 0);
  return { title: 'Scan', html: `
    ${sc.demo ? `<div class="info">🧪 <b>Practice scan.</b> ${sc.userPhoto ? "The AI isn't connected right now, so here's" : "Here's"} the example room to show how it works.</div>` : ''}
    <div class="scanbox" id="scanbox"><img src="${sc.photo.url}" alt="Your photo">
      ${sc.loading ? '<div class="sweep"></div>' : its.map((i, n) => `<button class="dot ${i.hazard ? 'hz' : ''}" data-dot="${i.id}" style="left:${i.x * 100}%;top:${i.y * 100}%;animation-delay:${n * 160}ms" aria-label="${esc(i.name)}, ${i.hazard ? 'not safe' : money(value(i))}"></button>`).join('')}</div>
    ${sc.loading ? `<div class="card"><div class="row"><span class="spinner dk"></span><b>Looking at your stuff…</b></div><div class="skel"></div><div class="skel" style="width:70%"></div><div class="skel" style="width:85%"></div></div>`
      : sc.error ? `<div class="warn"><div class="wi">!</div><div><b>Scan didn't work</b><p>${esc(sc.error)}</p><button class="btn primary sm" data-act="newScan">Try again</button></div></div>`
      : `<h2 aria-live="polite">Found ${its.length} things worth ${money(total)}</h2>${sc.summary && !sc.demo ? `<p class="muted">${esc(sc.summary)}</p>` : ''}
        <div id="scanlist">${its.map(itemRow).join('')}</div>
        <p class="muted small">Added to My stuff${sc.room ? ' in ' + esc(sc.room) : ''}. Prices are estimates.</p>
        <div class="row"><button class="btn ghost grow" data-act="newScan">📸 Scan another</button><button class="btn primary grow" data-go="home">See my stuff</button></div>`}` };
};
function bindDots() {
  const box = $('#scanbox'); if (!box) return;
  let lbl;
  const show = id => {
    const it = getItem(id); if (!it) return; lbl && lbl.remove();
    document.querySelectorAll('.dot,.item').forEach(e => e.classList.toggle('hl', e.dataset.dot === id || e.dataset.id === id));
    lbl = document.createElement('div'); lbl.className = 'dotlbl' + (it.x > .7 ? ' left' : it.x < .3 ? ' right' : '') + (it.y < .22 ? ' below' : '');
    lbl.style.left = it.x * 100 + '%'; lbl.style.top = it.y * 100 + '%';
    lbl.innerHTML = `<b>${esc(it.name)}</b><br>${it.hazard ? '<span class="st-danger">Not safe to keep</span>' : money(value(it))} · <a href="#/item/${it.id}">Tap for details →</a>`;
    box.appendChild(lbl);
  };
  box.querySelectorAll('.dot').forEach(d => { d.addEventListener('mouseenter', () => show(d.dataset.dot)); d.addEventListener('focus', () => show(d.dataset.dot)); d.addEventListener('click', e => { e.stopPropagation(); show(d.dataset.dot); }); });
  document.querySelectorAll('#scanlist .item').forEach(r => { r.addEventListener('mouseenter', () => show(r.dataset.id)); });
}

/* ---------- Item detail ---------- */
const CONF = { sure: ['Recognised by AI', 'a-swap'], guess: ['AI guess, please check', 'a-donate'], unknown: ['Not recognised, add it for a better price', 'a-recycle'], user: ['Confirmed by you', 'a-sell'] };
function bundleTip(it) {
  const others = active().filter(o => o.id !== it.id && !o.hazard);
  const pair = others.find(o => (CAT_GROUP[o.cat] || o.cat) === (CAT_GROUP[it.cat] || it.cat) || (o.room === it.room && ['console', 'tv', 'laptop', 'phone', 'books'].includes(o.cat) && ['console', 'tv', 'laptop', 'phone', 'books'].includes(it.cat)));
  if (it.cat === 'console' && /controller/i.test(it.name)) return `Sell the ${shortName(it)} and controllers together, with any games you have: bundles usually go for about +$25 more and sell faster.`;
  if (!pair) return null;
  const up = Math.max(5, Math.round((value(it) + value(pair)) * .06 / 5) * 5);
  return `Sell your ${shortName(it)} + ${shortName(pair)} together: about +${money(up)} and one meet-up instead of two.`;
}
routes.item = id => {
  const it = getItem(id); if (!it) return { title: 'Item', html: '<div class="empty"><div class="em">🤷</div><p>This item is gone.</p><button class="btn primary" data-go="home">Back to my stuff</button></div>' };
  const tv = S().tv, best = decide(it, tv), ch = choiceOf(it), A = ACTION[ch], opts = options(it, tv);
  const reason = it.hazard ? it.hazard : ch === 'sell' ? `It's worth about ${money(value(it))} now and loses ${money(monthlyLoss(it), 2)} every month.` : ch === 'fix' ? `A ${money(it.fixCost)} fix turns it into about ${money(it.fixedValue)}.` : ch === 'swap' ? 'Trade it for something you need instead of cash.' : ch === 'donate' ? "It's not worth your time to sell, but someone will love it." : "It can't be used again, so let's keep it out of the rubbish.";
  const conf = CONF[it.conf] || CONF.unknown, ed = ui.edit && ui.edit.id === id ? ui.edit : null, tx = ui.texts[id] || {};
  const bt = bundleTip(it), places = PLACES.filter(p => p.for.includes(it.cat) || p.for.includes(ch));
  if (!it.done) after.push(() => bindChart('ichart', [it], () => {}, () => {}));
  return {
    title: 'Item',
    sticky: it.done ? '' : `<button class="btn ${ch === 'recycle' ? 'coral' : 'green'} full" data-act="done" data-id="${id}" style="min-height:58px">✅ ${A.done}</button>`,
    html: `
    <div class="row" style="margin-top:6px">${thumb(it, 'lg', 92)}<div class="grow"><h1 style="margin:0 0 4px;font-size:22px">${esc(it.name)}</h1><div class="muted">${esc(it.sub || '')}</div><div class="muted small">${esc(it.room || '')} · ${esc(it.cond)} condition</div></div></div>
    ${it.example ? '<span class="examplechip">Example item</span>' : ''}
    ${it.done ? `<div class="info">✅ You ${ACTION[it.done.type].past} this. <button class="link" data-act="undoItem" data-id="${id}">Undo</button></div>` : ''}
    ${it.hazard ? `<div class="warn" role="alert"><div class="wi">!</div><div><b>Not safe to keep</b><p>${esc(it.hazard)}</p><p class="small">Don't put it in the rubbish chute. Drop it at an e-waste battery bin.</p></div></div>` : ''}
    <div class="card flat">
      <div class="row between"><b>Brand & model</b><span class="pill ${conf[1]}">${conf[0]}</span></div>
      ${ed ? `<label class="f" for="eb">Brand</label><div class="row"><input id="eb" class="input" value="${esc(ed.brand)}" data-edit="brand"><button class="iconbtn" data-act="mic" data-for="eb" aria-label="Say the brand">${I.mic}</button></div>
        <label class="f" for="em">Model</label><div class="row"><input id="em" class="input" value="${esc(ed.model)}" data-edit="model"><button class="iconbtn" data-act="mic" data-for="em" aria-label="Say the model">${I.mic}</button></div>
        <label class="f" for="ex">Extra details</label><input id="ex" class="input" placeholder="e.g. 256GB, bought 2022, with box" value="${esc(ed.details)}" data-edit="details">
        <div class="row" style="margin-top:12px"><button class="btn primary grow" data-act="reprice" data-id="${id}">Update price</button><button class="btn ghost sm" data-act="labelFor" data-id="${id}">🏷️ Scan label</button></div>
        <button class="link" data-act="cancelEdit">Cancel</button>`
      : `<div class="row between" style="margin-top:6px"><div>${esc([it.brand, it.model].filter(Boolean).join(' ') || 'Unknown')}${it.details ? `<div class="muted small">${esc(it.details)}</div>` : ''}</div><button class="btn ghost sm" data-act="edit" data-id="${id}">Edit</button></div>`}
      ${it.note ? `<p class="muted small">💡 ${esc(it.note)}</p>` : ''}
    </div>
    <div class="advice ${ch}"><div class="row between"><div class="small" style="font-weight:800;opacity:.9">${t('advice')}</div><button class="iconbtn" style="background:rgba(255,255,255,.25);color:inherit" data-act="speak" data-text="${esc(A.title + '. ' + reason)}" aria-label="Read aloud">${I.speak}</button></div>
      <div class="t">${A.em} ${A.title}</div><p style="font-weight:600">${esc(reason)}</p></div>
    ${it.hazard ? '' : `<div class="tiles"><div class="tile"><div class="k">Worth today</div><div class="v" style="color:var(--green-d)">${money(value(it))}</div><div class="e muted">${money(it.low)} to ${money(it.high)}</div></div>
      <div class="tile"><div class="k">Lose each month</div><div class="v" style="color:var(--coral-d)">${money(monthlyLoss(it), 2)}</div><div class="e muted">if you keep it</div></div></div>`}
    ${it.hazard || it.done ? '' : `<h2>If you keep it</h2><div class="card">${chartBlock([it], 12, 'ichart', true)}</div>`}
    ${it.timing ? `<div class="tip">📅 <b>Best time to sell:</b> ${esc(it.timing)}</div>` : ''}
    ${it.done ? '' : `<h2>Your choices</h2>
    <div role="radiogroup" aria-label="Your choices">${opts.filter(o => !it.hazard || o.key === 'recycle').map(o => `<label class="choice ${ch === o.key ? 'on' : ''}"><input type="radio" name="ch" data-act="choose" data-id="${id}" value="${o.key}" ${ch === o.key ? 'checked' : ''}>
      <div class="grow"><b>${o.label}</b>${o.key === best ? '<span class="best">Best</span>' : ''}<div class="muted small">${o.cash > 0 ? (o.goods ? `About ${money(o.cash)} in goods` : `You get about ${money(o.cash)}`) : 'No cash, but it gets a second life'} · ~${o.hours >= 1 ? Math.floor(o.hours) + ' hr ' : ''}${o.hours % 1 ? '30 min' : ''}</div></div></label>`).join('')}</div>
    <details ${ui.tvOpen ? 'open' : ''}><summary>How much is an hour of your time worth?</summary><p class="muted small">We take away time spent from the cash you'd get.</p>
      <div class="row"><input type="range" min="0" max="60" step="1" value="${tv}" data-act="tv" aria-label="Your time value per hour"><b id="tvv" style="min-width:64px">${money(tv)}/h</b></div></details>`}
    ${it.fix ? `<h2>🔧 How to fix it</h2><div class="card flat"><p><b>${esc(it.fix)}</b>: parts about ${money(it.fixCost)}.</p>${tx.repair ? `<div class="pre">${esc(tx.repair)}</div>` : `<button class="btn ghost sm" data-act="gen" data-k="repair" data-id="${id}">Show me step by step</button>`}</div>` : ''}
    ${!it.hazard && ch !== 'recycle' ? `<h2>📝 Ready-made ad</h2><div class="card flat">${tx.listing ? `<div class="pre" id="adtext">${esc(tx.listing)}</div><div class="row wrap" style="margin-top:10px"><button class="btn ghost sm" data-act="copy">Copy</button><button class="btn ghost sm" data-act="gen" data-k="improve" data-id="${id}">✨ Make it better with AI</button></div>`
      : `<p class="muted small">We'll write a Carousell-style ad for you.</p><button class="btn ghost sm" data-act="gen" data-k="listing" data-id="${id}">Write my ad</button>`}
      <button class="btn primary full" style="margin-top:12px" data-go="post/${id}">🏪 Post it on the DRAWER$ Market</button></div>` : ''}
    ${bt && !it.hazard ? `<div class="tip">📦 <b>Bundle tip:</b> ${esc(tx.bundle || bt)}</div>` : ''}
    ${places.length ? `<h2>📍 Where to take it</h2>${places.slice(0, 3).map(p => `<a class="card flat press" style="display:block;text-decoration:none;color:inherit" href="${p.url}" target="_blank" rel="noopener"><span class="pill a-swap">${p.kind}</span><h3 style="margin-top:8px">${esc(p.name)} ↗</h3><p class="muted small">${esc(p.what)}</p></a>`).join('')}` : ''}
    <details><summary>More details</summary>
      <p>Condition: <b>${esc(it.cond)}</b></p><p>Weight: <b>${(+it.kg).toFixed(1)} kg</b></p><p>CO₂ to make a new one: <b>${Math.round(it.co2)} kg</b> (like driving ${Math.round(it.co2 * KM_PER_KG)} km)</p>
      ${it.hazard ? '' : `<p>Value in 1 year: <b>${money(keepValue(it, 12))}</b></p>`}<p class="muted small">Prices are AI estimates for the Singapore second-hand market.</p>
      <button class="link" style="color:var(--coral-d)" data-act="removeItem" data-id="${id}">Remove from my stuff</button></details>
    <div style="height:70px"></div>` };
};

/* ---------- Mark done ---------- */
function markDone(it, type, amount, extra = {}) {
  const e = { id: uid(), ts: Date.now(), type: ACTION[type].past, act: type, itemId: it.id, name: it.name, money: type === 'recycle' || type === 'donate' ? 0 : (amount != null ? amount : type === 'fix' ? it.fixedValue - it.fixCost : type === 'swap' ? 0 : value(it)), goods: type === 'swap' ? value(it) * .8 : 0, kg: +it.kg || 0, co2: (+it.co2 || 0) * (type === 'recycle' ? .2 : 1), monthly: monthlyLoss(it), hazard: !!it.hazard, ...extra };
  Me.patch(d => { d.log.unshift(e); const x = d.items.find(i => i.id === it.id); if (x) x.done = { type, ts: e.ts, logId: e.id }; });
  confetti(); coin();
  toast(`🎉 Nice! ${e.money ? money(e.money) + ' made. ' : ''}Added to your Impact.`, 3200);
  return e;
}
function undoLog(logId) {
  Me.patch(d => { const e = d.log.find(x => x.id === logId); if (!e) return; d.log = d.log.filter(x => x.id !== logId); const it = d.items.find(i => i.id === e.itemId); if (it) delete it.done; });
  toast('Undone.');
}

/* ---------- Market ---------- */
function lPhoto(l) { return l.photo ? `background-image:url('${l.photo}')` : `background:${(CAT_COLOR[l.cat] || '#7B5CFF')}22`; }
function ratingOf(userId) { const r = Market.data().ratings.filter(x => x.to === userId); return r.length ? { avg: r.reduce((s, x) => s + x.stars, 0) / r.length, n: r.length, list: r } : null; }
routes.market = () => {
  const m = Market.data(), me = Users.current().id;
  const q = ui.q.toLowerCase();
  const list = m.listings.filter(l => l.status !== 'sold' || l.sellerId === me).filter(l => (ui.mcat === 'All' || (CAT_GROUP[l.cat] || 'Other') === ui.mcat) && (!q || (l.title + ' ' + l.desc).toLowerCase().includes(q))).sort((a, b) => b.created - a.created);
  const wishes = m.wishes.filter(w => w.uid === me);
  after.push(() => { const s = $('#q'); s && s.addEventListener('input', () => { ui.q = s.value; clearTimeout(s._t); s._t = setTimeout(() => { render(true); const n = $('#q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); }); });
  return { html: `<div class="row between"><h1>Market</h1><button class="btn primary sm" data-go="post/new">+ Sell</button></div>
    <div class="search"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Search second-hand stuff" value="${esc(ui.q)}" aria-label="Search listings"></div>
    <div class="chips" style="margin-top:8px">${MARKET_CATS.map(c => `<button class="chip ${ui.mcat === c ? 'on' : ''}" data-act="mcat" data-v="${c}">${c}</button>`).join('')}</div>
    <div class="card flat" style="padding:12px 14px"><div class="row between"><div><b>💭 I'm looking for…</b><div class="muted small">${wishes.length ? wishes.map(w => esc(w.text)).join(', ') : "We'll tell you when it's posted."}</div></div><button class="btn ghost sm" data-act="wish">${wishes.length ? 'Edit' : 'Add'}</button></div></div>
    ${list.length ? `<div class="grid2">${list.map(l => `<button class="lcard press" data-go="listing/${l.id}">
      <div class="ph" style="${lPhoto(l)}">${l.photo ? '' : CAT_ICON[l.cat] || '📦'}</div>
      ${l.status !== 'open' ? `<span class="ribbon ${l.status === 'sold' ? 'sold' : ''}">${l.status === 'sold' ? 'Sold' : 'Reserved'}</span>` : ''}
      <div class="b"><div class="p">${money(l.price)}</div><div class="n">${esc(l.title)}</div><div class="muted small">${esc(Users.name(l.sellerId))}${l.sellerId === me ? ' (you)' : ''}</div><span class="eco">🌱 Saves ${Math.round(l.co2)} kg CO₂</span></div></button>`).join('')}</div>`
      : '<div class="empty"><div class="em">🔍</div><p>Nothing matches yet. Try another word, or add it to "I\'m looking for".</p></div>'}
    <p class="muted small" style="margin-top:16px">👀 Listings, offers and names are visible to all DRAWER$ users. No payments in the app: pay in person after you check the item.</p>` };
};
routes.post = itemId => {
  const it = itemId !== 'new' ? getItem(itemId) : null;
  if (!ui.post || ui.post.itemId !== itemId) {
    ui.post = { itemId, title: it ? it.name : '', price: it ? Math.round(value(it)) : '', cond: it ? it.cond : 'good', cat: it ? it.cat : 'other', desc: it ? (ui.texts[it.id]?.listing || `${it.sub || ''}. Self-collect near MRT.`) : '', photo: null };
    if (it) makeCrop(it).then(p => { if (ui.post && ui.post.itemId === itemId) { ui.post.photo = p; const el = $('#postph'); el && (el.style.cssText += `;background:url('${p}') center/cover`, el.textContent = ''); } }).catch(() => {});
  }
  const p = ui.post;
  return { title: 'Post a listing', html: `<h1>Sell it on the Market</h1>
    <button class="thumb xl" id="postph" data-act="postPhoto" style="${p.photo ? `background-image:url('${p.photo}');background-size:cover;background-position:center` : 'background:var(--tint-v)'};border:0;width:100%;cursor:pointer" aria-label="Change photo">${p.photo ? '' : '📷'}</button>
    <p class="muted small">${it ? 'Photo cropped from your scan. Tap to use another.' : 'Tap to add a photo.'}</p>
    <label class="f" for="pt">What is it?</label><input id="pt" class="input" data-post="title" value="${esc(p.title)}" maxlength="80">
    <label class="f" for="pp">Price (SGD)</label><input id="pp" class="input" type="number" min="0" inputmode="decimal" data-post="price" value="${esc(p.price)}">
    ${it ? `<p class="muted small">We suggest ${money(it.low)}–${money(it.high)}.</p>` : ''}
    <div class="row"><div class="grow"><label class="f" for="pc">Condition</label><select id="pc" class="input" data-post="cond">${['good', 'fair', 'worn', 'broken'].map(c => `<option ${p.cond === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="grow"><label class="f" for="pk">Category</label><select id="pk" class="input" data-post="cat">${Object.keys(CAT_ICON).map(c => `<option ${p.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <label class="f" for="pd">Description</label><textarea id="pd" class="input" data-post="desc" maxlength="800">${esc(p.desc)}</textarea>
    <div class="info">👀 Your listing, offers and name are visible to everyone on DRAWER$. Never share your address; meet at an MRT station.</div>
    <button class="btn green full" data-act="postIt" style="min-height:58px">Post it</button><div style="height:30px"></div>` };
};
routes.listing = id => {
  const m = Market.data(), l = m.listings.find(x => x.id === id), me = Users.current().id;
  if (!l) return { title: 'Listing', html: '<div class="empty"><div class="em">🫥</div><p>This listing was removed.</p></div>' };
  const mine = l.sellerId === me, offers = m.offers.filter(o => o.listingId === id).sort((a, b) => b.price - a.price);
  const myOffer = offers.find(o => o.buyerId === me), acc = offers.find(o => o.status === 'accepted');
  const rt = ratingOf(l.sellerId), help = ui.texts['neg_' + id];
  const canRate = l.status === 'sold' && acc && (mine || acc.buyerId === me) && !m.ratings.some(r => r.listingId === id && r.from === me);
  return { title: 'Listing', html: `
    <div class="thumb xl" style="${lPhoto(l)};background-size:cover;background-position:center">${l.photo ? '' : CAT_ICON[l.cat] || '📦'}</div>
    ${l.example ? '<span class="examplechip" style="margin-top:8px">Example listing</span>' : ''}
    <div class="row between" style="margin-top:10px"><div class="big" style="font-size:40px">${money(l.price)}</div>${l.status !== 'open' ? `<span class="pill ${l.status === 'sold' ? 'a-recycle' : 'a-donate'}">${l.status === 'sold' ? 'Sold' : 'Reserved'}</span>` : ''}</div>
    <h1 style="margin-top:4px">${esc(l.title)}</h1>
    <p class="muted">Condition: <b>${esc(l.cond)}</b> · Seller: <b>${esc(Users.name(l.sellerId))}</b> ${rt ? `· ⭐ ${rt.avg.toFixed(1)} (${rt.n})` : '· No ratings yet'}</p>
    <p style="white-space:pre-wrap">${esc(l.desc)}</p>
    <div class="card" style="background:var(--tint-g);box-shadow:none"><b>🌱 Buying this second-hand saves about ${Math.round(l.co2)} kg CO₂</b><p class="small">Like not driving ${Math.round(l.co2 * KM_PER_KG)} km.</p></div>
    <div class="tip">🛡️ <b>Check the item before you pay.</b> Meet in a public place like an MRT station. Never share OTPs or pay outside a meet-up.</div>
    ${mine ? sellerPanel(l, offers, acc) : buyerPanel(l, myOffer, acc, help)}
    ${canRate ? `<div class="card"><h3>How did it go with ${esc(Users.name(mine ? acc.buyerId : l.sellerId))}?</h3><div class="stars" role="radiogroup" aria-label="Stars">${[1, 2, 3, 4, 5].map(n => `<button data-act="star" data-v="${n}" aria-label="${n} stars" class="${(ui.stars || 0) >= n ? 'on' : ''}">★</button>`).join('')}</div>
      <input class="input" id="rc" placeholder="A short comment (optional)" maxlength="140"><button class="btn primary sm" style="margin-top:10px" data-act="rate" data-id="${id}">Send rating</button></div>` : ''}
    ${rt ? `<h2>What people say about ${esc(Users.name(l.sellerId))}</h2>${rt.list.slice(-5).reverse().map(r => `<div class="card flat" style="padding:10px 14px">${'⭐'.repeat(r.stars)} <span class="muted small">by ${esc(Users.name(r.from))}</span>${r.comment ? `<p>${esc(r.comment)}</p>` : ''}</div>`).join('')}` : ''}
    <div style="height:30px"></div>` };
};
function sellerPanel(l, offers, acc) {
  const chats = [...new Set(Market.data().chats.filter(c => c.listingId === l.id).map(c => c.buyerId))];
  if (l.status === 'sold') return `<div class="info">🎉 Sold to ${esc(Users.name(acc?.buyerId))} for ${money(acc?.price)}.</div>`;
  return `<h2>Offers (${offers.length})</h2>
    ${acc ? `<div class="card" style="border:3px solid var(--green)"><b>Deal agreed with ${esc(acc.buyerName)} for ${money(acc.price)}</b><p>Meet at: ${esc(acc.meet)}</p>
      <div class="row wrap"><button class="btn green sm" data-act="sold" data-id="${l.id}">Mark as sold</button><button class="btn ghost sm" data-go="chat/${l.id}/${acc.buyerId}">💬 Chat</button></div></div>` : ''}
    ${offers.filter(o => o !== acc).map(o => `<div class="card flat"><div class="row between"><b>${money(o.price)} from ${esc(o.buyerName)}</b><span class="pill ${o.status === 'waiting' ? 'a-donate' : 'a-recycle'}">${o.status === 'waiting' ? 'New' : 'Closed'}</span></div>${o.msg ? `<p class="muted">"${esc(o.msg)}"</p>` : ''}
      ${o.status === 'waiting' && !acc ? `<div class="row wrap"><button class="btn green sm" data-act="accept" data-id="${o.id}">Accept</button><button class="btn ghost sm" data-go="chat/${l.id}/${o.buyerId}">💬 Chat</button><button class="btn ghost sm" data-act="counter" data-id="${o.id}">🤖 Suggest a counter</button></div>` : ''}
      ${ui.texts['ctr_' + o.id] ? `<div class="tip">🤖 ${esc(ui.texts['ctr_' + o.id])}</div>` : ''}</div>`).join('') || '<p class="muted">No offers yet. We\'ll put a badge on My deals when one comes in.</p>'}
    ${chats.length ? `<h3>Chats</h3>${chats.map(b => `<button class="btn ghost sm" data-go="chat/${l.id}/${b}">💬 ${esc(Users.name(b))}</button> `).join('')}` : ''}
    <button class="link" style="color:var(--coral-d)" data-act="unlist" data-id="${l.id}">Remove listing</button>`;
}
function buyerPanel(l, my, acc, help) {
  if (my && my.status === 'accepted') return `<div class="card" style="border:3px solid var(--green)"><h3>🎉 The seller accepted your offer!</h3><p>Meet at: <b>${esc(my.meet)}</b></p><p class="muted small">Bring cash or PayNow. Check it works before you pay.</p>
    <div class="row wrap">${my.collected ? '<span class="pill a-sell">✅ Collected</span>' : `<button class="btn green sm" data-act="collected" data-id="${my.id}">I collected it</button>`}<button class="btn ghost sm" data-go="chat/${l.id}/${my.buyerId}">💬 Chat with seller</button></div></div>`;
  if (my && my.status === 'lost') return '<div class="info">This one went to another buyer. Add it to "I\'m looking for" and we\'ll tell you when a similar one appears.</div>';
  if (l.status !== 'open') return '<div class="info">This item is reserved for another buyer.</div>';
  return `<h2>${my ? 'Your offer' : 'Make an offer'}</h2>
    ${my ? `<div class="info">You offered <b>${money(my.price)}</b>. Waiting for the seller.</div>` : ''}
    <div class="card flat"><label class="f" for="op">Your price (SGD)</label><input id="op" class="input" type="number" min="1" inputmode="decimal" value="${my ? my.price : Math.round(l.price * .9)}">
      <label class="f" for="om">Message</label><input id="om" class="input" maxlength="200" placeholder="Hi! Can meet at Tampines MRT this weekend." value="${my ? esc(my.msg) : ''}">
      ${help ? `<div class="tip">🤖 ${esc(help)}</div>` : ''}
      <div class="row wrap" style="margin-top:10px"><button class="btn primary grow" data-act="offer" data-id="${l.id}">${my ? 'Update offer' : 'Send offer'}</button><button class="btn ghost sm" data-act="negotiate" data-id="${l.id}">🤖 Fair price?</button></div></div>
    <button class="btn ghost full" data-go="chat/${l.id}/${Users.current().id}">💬 Ask the seller a question</button>`;
}
const SUSPICIOUS = /\botp\b|one[- ]?time (pass|code)|verification code|pay (first|before|outside|upfront)|deposit first|bank transfer first|paynow (first|before)|send (me )?(the )?link|gift ?card|crypto|bitcoin|courier fee|whatsapp me at|click (this|the) link/i;
routes.chat = (lid, buyerId) => {
  const m = Market.data(), l = m.listings.find(x => x.id === lid), me = Users.current().id;
  if (!l) return { title: 'Chat', html: '<p>Listing gone.</p>' };
  const other = me === l.sellerId ? buyerId : l.sellerId, msgs = m.chats.filter(c => c.listingId === lid && c.buyerId === buyerId);
  if (me !== l.sellerId && me !== buyerId) return { title: 'Chat', html: '<p>This chat is private.</p>' };
  after.push(() => { const c = $('.chatlog'); c && (c.scrollTop = c.scrollHeight); });
  return { title: 'Chat with ' + Users.name(other), html: `<div class="row" style="margin:8px 0"><div class="thumb" style="${lPhoto(l)};background-size:cover">${l.photo ? '' : CAT_ICON[l.cat]}</div><div><b>${esc(l.title)}</b><div class="muted">${money(l.price)}</div></div></div>
    <div class="tip small">🛡️ Never share OTPs, bank logins or pay before you see the item. We flag messages that look like scams.</div>
    <div class="chatlog" aria-live="polite">${msgs.map(c => `<div class="msg ${c.from === me ? 'me' : ''}">${esc(c.text)}${c.flagged ? '<span class="flag">⚠️ Careful: this looks like a scam pattern. Only pay in person.</span>' : ''}</div>`).join('') || '<p class="muted">Say hi 👋</p>'}</div>
    <form class="row" data-act="send" data-l="${lid}" data-b="${buyerId}" style="margin-top:10px"><input class="input grow" id="cm" placeholder="Type a message" maxlength="300" autocomplete="off" aria-label="Message"><button class="btn primary sm">Send</button></form>` };
};

/* ---------- My deals ---------- */
routes.deals = () => {
  const m = Market.data(), me = Users.current().id;
  const selling = m.listings.filter(l => l.sellerId === me).sort((a, b) => b.created - a.created);
  const buying = m.offers.filter(o => o.buyerId === me).sort((a, b) => b.created - a.created);
  const notifs = m.notifs.filter(n => n.uid === me).sort((a, b) => b.ts - a.ts).slice(0, 8);
  const unread = notifs.filter(n => !n.read).length;
  if (unread) setTimeout(() => Market.patch(d => d.notifs.forEach(n => { if (n.uid === me) n.read = true; })), 1500);
  const st = l => { const os = m.offers.filter(o => o.listingId === l.id); const w = os.filter(o => o.status === 'waiting').length, a = os.find(o => o.status === 'accepted');
    return l.status === 'sold' ? ['Sold', 'a-recycle'] : a ? ['Deal agreed with ' + a.buyerName, 'a-sell'] : w ? [w + ' offer' + (w > 1 ? 's' : '') + ' waiting', 'a-donate'] : ['Waiting for offers', 'a-swap']; };
  const bst = o => { const l = m.listings.find(x => x.id === o.listingId);
    return o.status === 'accepted' ? (o.collected ? ['Collected ✅', 'a-recycle'] : ['Accepted, tap to see where to meet', 'a-sell']) : o.status === 'lost' ? ['Went to another buyer', 'a-recycle'] : l && l.status !== 'open' ? ['Went to another buyer', 'a-recycle'] : ['Waiting', 'a-donate']; };
  const row = (l, [s, c], link) => `<button class="item press" data-go="${link}"><div class="thumb" style="${l ? lPhoto(l) : ''};background-size:cover;background-position:center">${l && !l.photo ? CAT_ICON[l.cat] || '📦' : ''}</div><div class="grow"><div class="name">${esc(l ? l.title : 'Removed listing')}</div><span class="pill ${c}" style="white-space:normal">${esc(s)}</span></div><div class="price">${l ? money(l.price) : ''}</div></button>`;
  return { html: `<h1>My deals</h1>
    ${notifs.length ? `<div class="card flat">${notifs.map(n => `<a href="#/${n.link}" style="display:block;padding:8px 0;color:inherit;text-decoration:none;${n.read ? 'opacity:.6' : 'font-weight:700'}">${n.read ? '' : '🔴 '}${esc(n.text)}</a>`).join('')}</div>` : ''}
    <h2>Selling</h2>${selling.map(l => row(l, st(l), 'listing/' + l.id)).join('') || '<p class="muted">Nothing for sale yet. Open an item and tap "Post it on the DRAWER$ Market".</p>'}
    <h2>Buying</h2>${buying.map(o => { const l = m.listings.find(x => x.id === o.listingId); return row(l, bst(o), 'listing/' + o.listingId).replace('</div><div class="price">', `<div class="muted small">Your offer: ${money(o.price)}</div></div><div class="price">`); }).join('') || '<p class="muted">No offers yet. Find something on the Market.</p>'}
    <div class="info small">💡 ${Cloud.on ? 'Try it with a friend: open DRAWER$ on another phone, make an offer, and watch both screens update live.' : 'Try it with two accounts: open DRAWER$ in a second tab, switch user in ⚙️ Settings, and make an offer. Both tabs update live.'}</div>` };
};

/* ---------- Impact ---------- */
routes.impact = () => {
  const d = Me.data(), T = totals(d.log), B = badges(d.log), streak = streakWeeks(d.log), u = Users.current();
  const from = ui.lastMade || 0; ui.lastMade = T.money; after.push(() => rollUp($('#made'), Math.round(T.money), Math.round(from)));
  return { html: `<h1>Your impact</h1>
    <section class="hero" style="background:linear-gradient(135deg,#00A867,#00C27A 60%,#2FA8FF)"><div class="label">${t('made')}</div><div class="big" id="made">${money(from)}</div>
      ${T.monthly > .005 ? `<span class="lose" style="color:var(--green-d)">You stopped losing ${money(T.monthly, 2)} a month</span>` : ''}</section>
    <div class="tiles">
      <div class="tile"><div class="k">Kept out of the rubbish</div><div class="v">${T.kg.toFixed(1)} kg</div><div class="e muted">${T.kg < 1.5 ? "less than 1 rubbish bag" : "about " + Math.round(T.kg / 1.5) + " rubbish bags"}</div></div>
      <div class="tile"><div class="k">CO₂ avoided</div><div class="v">${Math.round(T.co2)} kg</div><div class="e muted">like not driving ${Math.round(T.co2 * KM_PER_KG)} km</div></div>
      <div class="tile"><div class="k">Things given a second life</div><div class="v">${T.count}</div><div class="e muted">${T.deals} through the Market</div></div>
      <div class="tile"><div class="k">No longer losing</div><div class="v">${money(T.monthly, 2)}</div><div class="e muted">every month</div></div></div>
    <div class="row between"><h2>Badges</h2><span class="pill a-donate">🔥 ${streak}-week streak</span></div>
    <div class="badgegrid">${B.map(b => `<div class="bdg ${b.lv ? '' : 'off'}"><div class="em">${b.em}</div><div class="small" style="font-weight:800">${b.name}</div><div class="lv">${b.lv ? ['', 'Bronze', 'Silver', 'Gold'][b.lv] : esc(b.hint)}</div></div>`).join('')}</div>
    <button class="btn grad full" style="margin-top:18px" data-act="wrapped">🎁 My Impact Wrapped</button>
    <h2>Block leaderboard</h2>${leaderboard(u)}
    <h2>History</h2>${d.log.length ? d.log.map(e => `<div class="lb"><span class="rk">${(ACTION[e.act] || { em: '🛍️' }).em}</span><div class="grow"><b>${esc(e.name)}</b><div class="muted small">${esc(e.type)} · ${new Date(e.ts).toLocaleDateString('en-SG', { day: 'numeric', month: 'short' })}${e.money ? ' · ' + money(e.money) : ''}</div></div>${e.market ? '' : `<button class="link" data-act="undo" data-id="${e.id}">Undo</button>`}</div>`).join('')
      : '<div class="empty"><div class="em">🌱</div><p>Nothing yet. Open an item and tap "Done!" when you sell, fix, swap or give it away.</p></div>'}
    <div style="height:20px"></div>` };
};
function leaderboard(u) {
  if (!u.leaderboard || !u.block) return `<div class="card flat"><p>See how your HDB block or condo is doing together. Only totals are shown, never what you sold.</p>
    <label class="f" for="blk">Your block or condo</label><input id="blk" class="input" list="blocks" placeholder="e.g. Blk 123 Tampines St 11" value="${esc(u.block)}"><datalist id="blocks">${BLOCKS.map(b => `<option value="${b}">`).join('')}</datalist>
    <button class="btn primary sm" style="margin-top:10px" data-act="joinBoard">Join the leaderboard</button></div>`;
  const all = Users.all(), by = {};
  Object.values(all).filter(x => x.leaderboard && x.block && !x.example).forEach(x => { const d = Me.dataOf(x.id); const T = x.stats && Cloud.on && x.id !== Cloud.uid ? { kg: x.stats.kg || 0, count: x.stats.count || 0 } : totals(d ? d.log : []); const b = by[x.block] || (by[x.block] = { kg: 0, n: 0, people: 0 }); b.kg += T.kg; b.n += T.count; b.people++; });
  const rows = Object.entries(by).sort((a, b) => b[1].kg - a[1].kg);
  return `<div class="card">${rows.map(([b, v], i) => `<div class="lb ${b === u.block ? 'me' : ''}"><span class="rk">${i + 1}</span><div class="grow">${esc(b)}<div class="muted small">${v.people} neighbour${v.people > 1 ? 's' : ''} · ${v.n} things</div></div><b>${v.kg.toFixed(1)} kg</b></div>`).join('')}
    <div class="tip" style="margin-top:12px">🏘️ <b>Idea:</b> hold a void-deck swap day at ${esc(u.block)}. Everyone brings 3 things and takes 3 home.</div>
    <button class="link" data-act="leaveBoard">Leave the leaderboard</button></div>`;
}
function wrappedCanvas() {
  const d = Me.data(), now = new Date(), log = d.log.filter(e => new Date(e.ts).getMonth() === now.getMonth()), T = totals(log.length ? log : d.log);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d'), ft = g.fillText.bind(g); g.fillText = (s, x, y) => ft(Tr.tr(String(s)), x, y);
  const gr = g.createLinearGradient(0, 0, 1080, 1350); gr.addColorStop(0, '#7B5CFF'); gr.addColorStop(.55, '#FF4FA3'); gr.addColorStop(1, '#FF8A3D'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(950, 120, 260, 0, 7); g.fill(); g.beginPath(); g.arc(100, 1250, 220, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.font = '800 64px "Plus Jakarta Sans", sans-serif'; g.fillText('DRAWER$', 80, 140);
  g.font = '700 46px "Plus Jakarta Sans", sans-serif'; g.fillText(`My Impact Wrapped · ${MONTHS[now.getMonth()]}`, 80, 220);
  const box = (y, big, small, col) => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(80, y, 920, 210, 48); g.fill(); g.fillStyle = col; g.font = '800 96px "Plus Jakarta Sans", sans-serif'; g.fillText(big, 130, y + 115); g.fillStyle = '#5B5670'; g.font = '600 38px "Plus Jakarta Sans", sans-serif'; g.fillText(small, 130, y + 172); };
  box(300, money(T.money), 'money made from my clutter', '#00A867');
  box(540, Math.round(T.co2) + ' kg CO₂', `avoided · like not driving ${Math.round(T.co2 * KM_PER_KG)} km`, '#7B5CFF');
  box(780, T.count + ' things', `given a second life · ${T.kg.toFixed(1)} kg saved from the bin`, '#FF5A5F');
  g.fillStyle = '#fff'; g.font = '700 40px "Plus Jakarta Sans", sans-serif'; g.fillText('Your home is a portfolio.', 80, 1130); g.fillText('Stop letting it depreciate. 💸', 80, 1190);
  return c;
}

/* ---------- Extras: settings, places, buy-smart, downsizing ---------- */
routes.settings = () => {
  const u = Users.current(), s = S(), all = Object.values(Users.all()).filter(x => !x.example);
  return { title: 'Settings', html: `<h1>Settings</h1>
    <div class="card"><h3>Account</h3>
      ${Cloud.guest ? '' : `<label class="f" for="un">Your name (shown on the Market)</label><div class="row"><input id="un" class="input" value="${esc(u.name)}" maxlength="24"><button class="btn primary sm" data-act="rename">Save</button></div>`}
      ${Cloud.on || Cloud.guest ? cloudAccount() : `<p class="muted small">Each browser tab can use a different account. Open a second tab to test buying and selling.</p>
      <label class="f">Switch account</label><div class="row wrap">${all.map(x => `<button class="chip ${x.id === u.id ? 'on' : ''}" data-act="switchUser" data-id="${x.id}">${esc(x.name)}</button>`).join('')}<button class="chip" data-act="newUser">+ New</button></div>`}</div>
    <div class="card"><h3>Make it easier</h3>
      <label class="switch">Large text<input type="checkbox" data-act="set" data-k="large" ${s.large ? 'checked' : ''}></label>
      <label class="switch">Dark mode<input type="checkbox" data-act="set" data-k="dark" ${s.dark ? 'checked' : ''}></label>
      <label class="switch">Read advice aloud automatically<input type="checkbox" data-act="set" data-k="autoSpeak" ${s.autoSpeak ? 'checked' : ''}></label>
      <label class="switch"><span>Downsizing mode<div class="muted small">For moving home: one thing at a time, big buttons.</div></span><input type="checkbox" data-act="set" data-k="downsize" ${s.downsize ? 'checked' : ''}></label>
      <label class="switch">Sounds<input type="checkbox" data-act="set" data-k="sound" ${s.sound ? 'checked' : ''}></label>
      <label class="f" for="lg">Language</label><select id="lg" class="input" data-act="lang">${Object.entries({ en: 'English', zh: '中文', ms: 'Bahasa Melayu', ta: 'தமிழ்' }).map(([k, v]) => `<option value="${k}" ${s.lang === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
    <div class="card"><h3>AI</h3><p id="aist" class="muted">Checking…</p></div>
    <div class="card"><h3>Your data</h3><p class="muted small">${Cloud.on ? 'Your stuff, photos and history are private to your account and sync to your other devices. Market listings are shared with other users.' : 'Your stuff and history stay on this device. Market listings are shared with other users.'}</p>
      <div class="row wrap"><button class="btn ghost sm" data-act="replayOnb">Show the intro again</button><button class="btn ghost sm" data-act="clearExample">Remove example items</button><button class="btn coral sm" data-act="reset">Delete my stuff & history</button></div></div>` };
};
routes.places = cat => ({ title: 'Where to take it', html: `<h1>Where to take it</h1><p class="muted">Repair cafés, e-waste points and charities in Singapore. Check their websites for opening hours.</p>
  ${PLACES.filter(p => !cat || p.for.includes(cat)).map(p => `<a class="card press" style="display:block;text-decoration:none;color:inherit" href="${p.url}" target="_blank" rel="noopener"><span class="pill a-swap">${p.kind}</span><h3 style="margin-top:8px">${esc(p.name)} ↗</h3><p class="muted">${esc(p.what)}</p></a>`).join('')}` });
routes.buysmart = () => {
  const b = ui.buy || {}, r = b.result;
  let res = '';
  if (r) {
    const dep = r.dep, in2 = (r.price || value(r)) * Math.pow(1 - dep, 24), keep = Math.round(in2 / (r.price || value(r)) * 100);
    const score = Math.max(1, Math.min(10, Math.round(keep / 10)));
    const similar = active().filter(i => i.cat === r.cat);
    res = `<div class="card"><div class="row between"><h3>${esc(r.name)}</h3><span class="pill ${score >= 6 ? 'a-sell' : score >= 4 ? 'a-donate' : 'a-recycle'}">Buy-Smart ${score}/10</span></div>
      <p>If you pay <b>${money(r.price || value(r))}</b>, it will be worth about <b>${money(in2)}</b> in 2 years (${keep}% of the price).</p>
      ${similar.length ? `<div class="warn"><div class="wi">!</div><div><b>You already own something like this</b><p class="small">${similar.map(i => esc(i.name)).join(', ')}. Sell it first to pay for the new one?</p></div></div>` : '<p class="st-ok">✅ You don\'t own anything like this yet.</p>'}
      <p class="muted small">${r.demo ? 'Rough estimate based on the category.' : 'AI estimate.'} Things that hold value better are easier to resell later.</p></div>`;
  }
  return { title: 'Buy-Smart', html: `<h1>Buy-Smart check</h1><p class="muted">Before you buy, see how much it'll be worth later.</p>
    <button class="btn grad full" data-act="buyScan">📸 Snap the product</button>
    <p class="muted small" style="text-align:center">or type it in</p>
    <label class="f" for="bn">What is it?</label><input id="bn" class="input" placeholder="e.g. Sony WH-1000XM5 headphones" value="${esc(b.name || '')}">
    <div class="row"><div class="grow"><label class="f" for="bp">Price (SGD)</label><input id="bp" class="input" type="number" value="${esc(b.price || '')}"></div>
    <div class="grow"><label class="f" for="bc">Type</label><select id="bc" class="input">${Object.keys(CAT_ICON).map(c => `<option ${b.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <button class="btn primary full" style="margin-top:12px" data-act="buyCheck">Check it</button>${res}` };
};
const CAT_DEP = { phone: .03, laptop: .025, tablet: .028, audio: .02, tv: .02, console: .02, camera: .015, appliance: .015, furniture: .01, lamp: .01, fan: .015, books: .005, clothes: .03, toys: .02, kitchen: .015, bike: .01, battery: .05, other: .02 };
routes.downsize = () => {
  const list = active().filter(i => !(ui.skipped || []).includes(i.id));
  const it = list[0];
  if (!it) return { title: 'Simple mode', html: `<div class="empty"><div class="em">🎉</div><h1>All done!</h1><p>You've gone through everything.</p><button class="btn primary" data-act="resetSkip">Start again</button></div>` };
  const ch = choiceOf(it), A = ACTION[ch];
  if (S().autoSpeak) setTimeout(() => speak(`${it.name}. ${A.title}.`), 300);
  return { title: `Simple mode · ${list.length} left`, html: `<div style="font-size:1.1em">
    <div class="row" style="justify-content:center;margin:10px 0">${thumb(it, 'lg', 92)}</div>
    <h1 style="text-align:center">${esc(it.name)}</h1>
    <div class="advice ${ch}" style="text-align:center"><div class="t">${A.em} ${A.title}</div><p>${it.hazard ? esc(it.hazard) : 'Worth about ' + money(value(it))}</p>
      <button class="btn" style="background:rgba(255,255,255,.3);color:inherit" data-act="speak" data-text="${esc(it.name + '. ' + A.title)}">🔊 Read it to me</button></div>
    <button class="btn green full" style="min-height:64px;font-size:20px" data-act="done" data-id="${it.id}">✅ ${A.done}</button><div style="height:10px"></div>
    <button class="btn ghost full" style="min-height:64px;font-size:20px" data-act="keep" data-id="${it.id}">🏠 Keep it for now</button><div style="height:10px"></div>
    <button class="btn ghost full" data-go="item/${it.id}">See all the details</button></div>` };
};

/* ---------- Actions ---------- */
const A = {
  back: () => history.length > 1 ? history.back() : go('home'),
  closeSheet,
  tryExample: () => { loadExample(); Market.seed(); go('home'); toast('Example home loaded: 9 things to explore'); },
  startScan: () => { Me.patch(d => d.onboarded = true); go('scan'); },
  replayOnb: () => go('welcome'),
  range: el => { ui.range = +el.dataset.v; render(true); },
  room: el => { ui.room = el.dataset.v; render(true); },
  scanRoom: el => { ui.scanRoom = el.dataset.v; render(true); },
  pickScan: async () => { const p = await pickPhoto(); if (p) runScan(p, ui.scanRoom); },
  exampleScan: () => runScan({ url: SAMPLE_PHOTO, w: 1000, h: 750 }, 'Living room'),
  newScan: () => { ui.scan = null; render(); },
  labelScan: () => runLabel(null),
  labelFor: el => runLabel(el.dataset.id),
  applyLabel: el => { const it = getItem(el.dataset.id); closeSheet(); ui.edit = { id: it.id, brand: el.dataset.b, model: el.dataset.m, details: el.dataset.d }; go('item/' + it.id); },
  edit: el => { const it = getItem(el.dataset.id); ui.edit = { id: it.id, brand: it.brand || '', model: it.model || '', details: it.details || '' }; render(true); },
  cancelEdit: () => { ui.edit = null; render(true); },
  mic: el => listen(document.getElementById(el.dataset.for)),
  reprice: async el => {
    const it = getItem(el.dataset.id), e = ui.edit; if (!e.brand && !e.model) return toast('Add a brand or model first.');
    el.disabled = true; el.innerHTML = '<span class="spinner"></span> Updating…';
    const old = value(it);
    try {
      if (!(await AI.status())) { Object.assign(it, { brand: e.brand, model: e.model, details: e.details, conf: 'user', name: [e.brand, e.model].filter(Boolean).join(' ') || it.name }); saveItem(it); ui.edit = null; render(true); return toast('Saved. Connect the AI to re-price this exact model.', 3200); }
      const crop = await makeCrop(it, 384).catch(() => null);
      const r = await AI.call('reprice', { brand: e.brand, model: e.model, details: e.details, name: it.name, cond: it.cond, crop });
      Object.assign(it, { name: r.name || it.name, low: r.low, high: r.high, dep: r.dep, kg: r.kg || it.kg, co2: r.co2 || it.co2, timing: r.timing || it.timing, note: r.note, brand: e.brand, model: e.model, details: e.details, conf: 'user' });
      delete it.choice; saveItem(it); ui.edit = null; delete ui.texts[it.id]; render(true);
      const dlt = value(it) - old; toast(`Updated: now about ${money(value(it))}${Math.abs(dlt) >= 1 ? ` (${dlt > 0 ? 'up' : 'down'} ${money(Math.abs(dlt))})` : ''}`, 3500);
    } catch (err) { toast(err.message); el.disabled = false; el.textContent = 'Update price'; }
  },
  choose: el => { const it = getItem(el.dataset.id); it.choice = el.value; saveItem(it); render(true); },
  speak: el => speak(el.dataset.text),
  gen: async el => {
    const it = getItem(el.dataset.id), k = el.dataset.k; ui.texts[it.id] = ui.texts[it.id] || {};
    el.disabled = true; el.innerHTML = '<span class="spinner dk"></span> Writing…';
    const ctx = k === 'improve' ? ui.texts[it.id].listing : `${it.name} (${it.brand} ${it.model}), ${it.cond} condition, ${it.sub}. ${k === 'repair' ? 'Problem: ' + (it.fix || it.sub) + '. Fix cost about $' + it.fixCost : 'Asking about $' + Math.round(value(it)) + ' (range $' + it.low + '-$' + it.high + ')'}`;
    let text;
    try { text = (await AI.status()) ? (await AI.call(k, { ctx })).text : AI.demoText(k, { item: it }); }
    catch (e) { toast(e.message); text = AI.demoText(k, { item: it }); }
    ui.texts[it.id][k === 'improve' ? 'listing' : k] = text; render(true);
  },
  copy: () => { navigator.clipboard?.writeText($('#adtext').textContent).then(() => toast('Copied! Paste it into Carousell or Telegram.'), () => toast('Select the text and copy it.')); },
  done: el => {
    const it = getItem(el.dataset.id), ch = choiceOf(it);
    if (['sell', 'fix'].includes(ch)) {
      const est = ch === 'fix' ? it.fixedValue - it.fixCost : value(it);
      sheet(`<h2>${ACTION[ch].em} How much did you get?</h2><p class="muted">We estimated ${money(est)}${ch === 'fix' ? ' after the fix cost' : ''}.</p><label class="f" for="amt">Amount (SGD)</label><input id="amt" class="input" type="number" min="0" inputmode="decimal" value="${Math.round(est)}"><button class="btn green full" style="margin-top:14px" data-act="confirmDone" data-id="${it.id}" data-ch="${ch}">🎉 Add to my impact</button>`);
    } else { markDone(it, ch); finishDone(); }
  },
  confirmDone: el => { const it = getItem(el.dataset.id), v = Math.max(0, +$('#amt').value || 0); closeSheet(); markDone(it, el.dataset.ch, v); finishDone(); },
  keep: el => { ui.skipped = [...(ui.skipped || []), el.dataset.id]; render(); },
  resetSkip: () => { ui.skipped = []; render(); },
  undoItem: el => { const it = getItem(el.dataset.id); undoLog(it.done.logId); render(true); },
  undo: el => { undoLog(el.dataset.id); render(true); },
  removeItem: el => { if (!confirm('Remove this item from your stuff?')) return; Me.patch(d => d.items = d.items.filter(i => i.id !== el.dataset.id)); go('home'); },
  tv: el => { ui.tvOpen = true; Me.patch(d => d.settings.tv = +el.value); $('#tvv').textContent = money(+el.value) + '/h'; clearTimeout(el._t); el._t = setTimeout(() => render(true), 300); },
  /* market */
  mcat: el => { ui.mcat = el.dataset.v; render(true); },
  postPhoto: async () => { const p = await pickPhoto(); if (!p) return; const img = await loadImg(p.url); const c = document.createElement('canvas'), s = Math.min(img.width, img.height); c.width = c.height = 480; c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 480, 480); ui.post.photo = c.toDataURL('image/jpeg', .8); render(true); },
  postIt: () => {
    const p = ui.post, it = p.itemId !== 'new' ? getItem(p.itemId) : null;
    if (!p.title.trim()) return toast('Tell buyers what it is.'); if (!(+p.price >= 0) || p.price === '') return toast('Add a price.');
    const me = Users.current();
    const l = { id: uid(), sellerId: me.id, itemId: it?.id, title: p.title.trim(), price: +p.price, low: it?.low ?? +p.price * .85, high: it?.high ?? +p.price * 1.1, cond: p.cond, cat: p.cat, desc: p.desc.trim(), photo: p.photo, co2: it?.co2 ?? 30, kg: it?.kg ?? 1, status: 'open', created: Date.now() };
    const ok = Market.patch(d => {
      d.listings.push(l);
      const words = (l.title + ' ' + l.cat).toLowerCase();
      d.wishes.filter(w => w.uid !== me.id && w.text.toLowerCase().split(/[\s,]+/).some(x => x.length >= 3 && words.includes(x))).forEach(w => Market.notify(d, w.uid, `✨ Match! "${l.title}" was just posted for ${money(l.price)}.`, 'listing/' + l.id));
      return true;
    });
    ui.post = null; toast('Posted! Everyone on DRAWER$ can see it now.'); go('listing/' + l.id);
  },
  wish: () => { const cur = Market.data().wishes.filter(w => w.uid === Users.current().id).map(w => w.text).join(', ');
    sheet(`<h2>💭 I'm looking for…</h2><p class="muted">Separate things with commas. We'll tell you when a match is posted.</p><input id="wi" class="input" value="${esc(cur)}" placeholder="e.g. air fryer, Switch, kids bike"><button class="btn primary full" style="margin-top:12px" data-act="saveWish">Save</button>`); },
  saveWish: () => { const me = Users.current().id, list = $('#wi').value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 8);
    Market.patch(d => { d.wishes = d.wishes.filter(w => w.uid !== me).concat(list.map(text => ({ id: uid(), uid: me, text }))); });
    closeSheet(); const m = Market.data().listings.filter(l => l.status === 'open' && l.sellerId !== me && list.some(w => (l.title + ' ' + l.cat).toLowerCase().includes(w.toLowerCase())));
    toast(m.length ? `Saved! ${m.length} already on the Market.` : 'Saved! We\'ll let you know.'); render(true); },
  offer: el => {
    const price = +$('#op').value, msg = $('#om').value.trim(), me = Users.current(), lid = el.dataset.id;
    if (!(price > 0)) return toast('Enter your price.');
    const flagged = SUSPICIOUS.test(msg);
    Market.patch(d => { const l = d.listings.find(x => x.id === lid); let o = d.offers.find(x => x.listingId === lid && x.buyerId === me.id);
      if (o) Object.assign(o, { price, msg, created: Date.now() }); else d.offers.push(o = { id: uid(), listingId: lid, buyerId: me.id, buyerName: me.name, price, msg, status: 'waiting', created: Date.now() });
      Market.notify(d, l.sellerId, `💰 New offer: ${money(price)} for "${l.title}" from ${me.name}`, 'listing/' + lid); });
    toast(flagged ? 'Offer sent. Tip: keep payment in person only.' : 'Offer sent! We\'ll tell you when the seller replies.'); render(true);
  },
  negotiate: async el => {
    const l = Market.data().listings.find(x => x.id === el.dataset.id), fair = Math.max(l.low || 0, Math.round(l.price * .9 / 5) * 5);
    const fallback = `A fair offer is about ${money(fair)}. Similar items go for ${money(l.low)}–${money(l.high)}. Offer ${money(fair)} and be ready to meet at ${money(Math.round((fair + l.price) / 2))}.`;
    el.disabled = true; let txt = fallback;
    try { if (await AI.status()) txt = (await AI.call('negotiate', { ctx: `Buyer view. Item: ${l.title}, ${l.cond}. Asking $${l.price}. Typical range $${Math.round(l.low)}-$${Math.round(l.high)}.` })).text; } catch {}
    ui.texts['neg_' + l.id] = txt; render(true);
  },
  counter: async el => {
    const m = Market.data(), o = m.offers.find(x => x.id === el.dataset.id), l = m.listings.find(x => x.id === o.listingId);
    const c = Math.round((o.price + l.price) / 2 / 5) * 5; let txt = `Counter at ${money(c)}: halfway between their ${money(o.price)} and your ${money(l.price)}. ${o.price >= (l.low || 0) ? 'Their offer is within the normal range, so accepting is also fine.' : 'Their offer is below the usual range.'}`;
    el.disabled = true;
    try { if (await AI.status()) txt = (await AI.call('negotiate', { ctx: `Seller view. Item: ${l.title}. Asking $${l.price}. Offer $${o.price}. Typical range $${Math.round(l.low)}-$${Math.round(l.high)}.` })).text; } catch {}
    ui.texts['ctr_' + o.id] = txt; render(true);
  },
  accept: el => { sheet(`<h2>Where will you meet?</h2><p class="muted">Pick a busy public place. We suggest MRT stations.</p><select id="mt" class="input">${MRT_SPOTS.map(s => `<option>${s}</option>`).join('')}</select><label class="f" for="mw">When?</label><input id="mw" class="input" placeholder="e.g. Saturday 3pm"><button class="btn green full" style="margin-top:14px" data-act="confirmAccept" data-id="${el.dataset.id}">Accept offer</button>`); },
  confirmAccept: el => {
    const meet = $('#mt').value + ($('#mw').value.trim() ? ', ' + $('#mw').value.trim() : '');
    Market.patch(d => { const o = d.offers.find(x => x.id === el.dataset.id), l = d.listings.find(x => x.id === o.listingId);
      o.status = 'accepted'; o.meet = meet; l.status = 'reserved';
      d.offers.filter(x => x.listingId === l.id && x.id !== o.id && x.status === 'waiting').forEach(x => { x.status = 'lost'; Market.notify(d, x.buyerId, `"${l.title}" went to another buyer.`, 'listing/' + l.id); });
      Market.notify(d, o.buyerId, `🎉 The seller accepted your offer for "${l.title}"! Meet at: ${meet}`, 'listing/' + l.id); });
    closeSheet(); toast('Deal agreed! The listing is now Reserved.'); render(true);
  },
  sold: el => {
    let it = null, l, o;
    Market.patch(d => { l = d.listings.find(x => x.id === el.dataset.id); o = d.offers.find(x => x.listingId === l.id && x.status === 'accepted'); l.status = 'sold'; l.soldAt = Date.now();
      Market.notify(d, o.buyerId, `✅ "${l.title}" is marked as sold. Enjoy it, and leave a rating!`, 'listing/' + l.id); });
    if (l.itemId) it = getItem(l.itemId);
    const src = it && !it.done ? it : { id: 'mk_' + l.id, name: l.title, kg: l.kg, co2: l.co2, low: l.low, high: l.high, dep: 0 };
    markDone(src, 'sell', o.price, { market: true }); render(true);
  },
  collected: el => {
    let l; Market.patch(d => { const o = d.offers.find(x => x.id === el.dataset.id); o.collected = true; l = d.listings.find(x => x.id === o.listingId); Market.notify(d, l.sellerId, `📦 ${Users.current().name} collected "${l.title}".`, 'listing/' + l.id); });
    const e = { id: uid(), ts: Date.now(), type: 'bought second-hand', act: 'swap', itemId: 'buy_' + l.id, name: l.title, money: 0, kg: l.kg || 1, co2: l.co2 || 0, monthly: 0, market: true };
    Me.patch(d => d.log.unshift(e)); confetti(); coin(); toast('🌱 Nice! Buying second-hand added to your Impact.'); render(true);
  },
  unlist: el => { if (!confirm('Remove this listing?')) return; Market.patch(d => { d.listings = d.listings.filter(x => x.id !== el.dataset.id); d.offers = d.offers.filter(o => o.listingId !== el.dataset.id); }); go('market'); },
  star: el => { ui.stars = +el.dataset.v; document.querySelectorAll('.stars button').forEach((b, i) => b.classList.toggle('on', i < ui.stars)); },
  rate: el => {
    if (!ui.stars) return toast('Tap the stars first.');
    const me = Users.current().id, m = Market.data(), l = m.listings.find(x => x.id === el.dataset.id), o = m.offers.find(x => x.listingId === l.id && x.status === 'accepted');
    Market.patch(d => d.ratings.push({ id: uid(), listingId: l.id, from: me, to: me === l.sellerId ? o.buyerId : l.sellerId, stars: ui.stars, comment: $('#rc').value.trim().slice(0, 140), ts: Date.now() }));
    ui.stars = 0; toast('Thanks for rating!'); render(true);
  },
  /* impact */
  wrapped: () => { const c = wrappedCanvas(), url = c.toDataURL('image/png'); sheet(`<h2>🎁 My Impact Wrapped</h2><img src="${url}" alt="Your monthly impact card" style="width:100%;border-radius:20px"><div class="row" style="margin-top:12px"><a class="btn ghost grow" href="${url}" download="my-drawers-wrapped.png">Download</a><button class="btn grad grow" data-act="shareWrapped">Share</button></div>`); ui.wrappedCanvas = c; },
  shareWrapped: () => { ui.wrappedCanvas.toBlob(async b => { const f = new File([b], 'my-drawers-wrapped.png', { type: 'image/png' }); try { if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: 'My DRAWER$ Impact' }); else toast('Use Download, then share the picture.'); } catch {} }); },
  joinBoard: () => { const b = $('#blk').value.trim(); if (!b) return toast('Type your block or condo.'); Users.update({ block: b.slice(0, 60), leaderboard: true }); render(true); },
  leaveBoard: () => { Users.update({ leaderboard: false }); render(true); },
  /* settings */
  set: el => { Me.patch(d => d.settings[el.dataset.k] = el.checked); applySettings(); render(true); },
  lang: el => { Me.patch(d => d.settings.lang = el.value); applySettings(); render(true); },
  rename: () => { const n = $('#un').value.trim(); if (!n) return; Users.update({ name: n.slice(0, 24) }); toast('Saved.'); render(true); },
  switchUser: el => { Users.use(el.dataset.id); ui = { ...ui, scan: null, edit: null, texts: {}, lastWorth: 0, lastMade: 0 }; applySettings(); toast('Switched to ' + Users.current().name); render(); },
  newUser: () => sheet(`<h2>New account</h2><label class="f" for="nn">Name</label><input id="nn" class="input" maxlength="24" placeholder="e.g. Mei Ling"><button class="btn primary full" style="margin-top:12px" data-act="createUser">Create</button>`),
  createUser: () => { const n = $('#nn').value.trim(); if (!n) return; Users.create(n); closeSheet(); ui = { ...ui, scan: null, lastWorth: 0, lastMade: 0 }; Market.seed(); applySettings(); toast('Hi ' + n + '!'); go('home'); },
  sendCode: async el => {
    const email = ($('#em2') || {}).value?.trim(); if (!/^\S+@\S+\.\S+$/.test(email || '')) return toast('Type your email address.');
    el.disabled = true; const { error } = await Cloud.sendCode(email); el.disabled = false;
    if (error) return toast(error.message, 4000);
    ui.login = { email, sent: true }; $('#sheet').classList.contains('open') ? signInSheet() : render(true); toast('Check your email for a sign-in link or code.', 3500);
  },
  verifyCode: async el => {
    const code = $('#code').value.replace(/\s/g, ''); if (!code) return toast('Type the code from the email.');
    el.disabled = true; const { error } = await Cloud.verify(ui.login.email, code); el.disabled = false;
    if (error) return toast(error.message, 4000);
    toast('Signed in!');
  },
  signOut: async () => { if (!confirm('Sign out on this device? Your stuff stays saved in your account.')) return; await Cloud.signOut(); },
  loginMode: el => { const em = $('#em2')?.value.trim(); ui.login = { mode: el.dataset.v || '', email: em || (ui.login || {}).email || '' }; if (el.dataset.v === undefined) ui.login = {}; $('#sheet').classList.contains('open') ? signInSheet() : render(true); },
  showPw: () => { const p = $('#pw2'); if (p) p.type = p.type === 'password' ? 'text' : 'password'; },
  signInPw: async el => {
    const email = $('#em2').value.trim(), pw = $('#pw2').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Type your email address.'); if (!pw) return toast('Type your password.');
    el.disabled = true; const { error } = await Cloud.signInPassword(email, pw); el.disabled = false;
    if (error) return toast(/invalid/i.test(error.message) ? 'Wrong email or password. New here? Tap Create account.' : error.message, 4500);
    toast('Signed in!');
  },
  signUpPw: async el => {
    const name = $('#nm2').value.trim(), email = $('#em2').value.trim(), pw = $('#pw2').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Type your email address.'); if (pw.length < 6) return toast('Use at least 6 characters for the password.');
    el.disabled = true; const { data, error } = await Cloud.signUpPassword(email, pw, name); el.disabled = false;
    if (error) return toast(/already/i.test(error.message) ? 'That email already has an account. Tap Sign in.' : error.message, 4500);
    if (!data.session) { ui.login = { email }; toast('Check your email to confirm your account, then sign in.', 5000); return; }
    toast('Account created!');
  },
  signIn: () => signInSheet(),
  clearExample: () => { Me.patch(d => d.items = d.items.filter(i => !i.example)); toast('Example items removed.'); },
  reset: () => { if (!confirm('Delete all your items and history on this device? This cannot be undone.')) return; Me.patch(d => { d.items = []; d.log = []; }); ui.scan = null; toast('Deleted.'); go('home'); },
  /* buy-smart */
  buyCheck: () => { const name = $('#bn').value.trim(), price = +$('#bp').value, cat = $('#bc').value; if (!name || !price) return toast('Add what it is and the price.'); ui.buy = { name, price, cat, result: { name, price, cat, dep: CAT_DEP[cat] || .02, demo: true } }; render(true); },
  buyScan: async () => {
    const p = await pickPhoto(); if (!p) return;
    if (!(await AI.status())) return toast('Photo checks need the AI connection. Type it in instead.', 3200);
    toast('Looking at it…', 8000);
    try { const r = await AI.call('scan', { image: p.url, room: 'shop' }); const f = r.items[0]; if (!f) return toast("Couldn't spot a product. Try closer.");
      const price = +$('#bp').value || Math.round(value(f) * 2.2); ui.buy = { name: f.name, price, cat: f.cat, result: { ...f, price } }; toast('Got it!'); render(true);
    } catch (e) { toast(e.message); }
  },
};
function finishDone() { render(true); }
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g && !e.target.closest('[data-act]:not([data-go])')) { e.preventDefault(); if (needsSignIn(g.dataset.go.split('/')[0], true)) return; go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]'); if (!a || a.tagName === 'SELECT' || (a.tagName === 'INPUT' && a.type !== 'button') || a.tagName === 'FORM') return;
  const f = A[a.dataset.act]; if (f) { e.preventDefault(); if (needsSignIn(a.dataset.act)) return; f(a); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'pw2') { const b = document.querySelector('[data-act=signInPw],[data-act=signUpPw]'); b && b.click(); } });
document.addEventListener('change', e => { const a = e.target.closest('[data-act]'); if (a && /SELECT|INPUT/.test(a.tagName) && A[a.dataset.act] && a.type !== 'range') A[a.dataset.act](a); });
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.act === 'tv') A.tv(el);
  if (el.dataset.edit && ui.edit) ui.edit[el.dataset.edit] = el.value;
  if (el.dataset.post && ui.post) ui.post[el.dataset.post] = el.value;
});
document.addEventListener('submit', e => {
  const f = e.target; if (f.dataset.act !== 'send') return; e.preventDefault();
  const text = $('#cm').value.trim(); if (!text) return; const me = Users.current(), lid = f.dataset.l, b = f.dataset.b;
  const flagged = SUSPICIOUS.test(text);
  Market.patch(d => { const l = d.listings.find(x => x.id === lid); d.chats.push({ id: uid(), listingId: lid, buyerId: b, from: me.id, text: text.slice(0, 300), ts: Date.now(), flagged });
    Market.notify(d, me.id === l.sellerId ? b : l.sellerId, `💬 ${me.name}: ${text.slice(0, 60)}`, `chat/${lid}/${b}`); });
  if (flagged) toast('⚠️ That message looks like a scam pattern. It is flagged for both of you.', 3500);
  render(true); setTimeout(() => $('#cm')?.focus(), 30);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sheet').classList.contains('open')) closeSheet(); });

function applySettings() { const s = S(); Tr.refresh(); document.body.classList.toggle('large', !!s.large); document.body.classList.toggle('dark', !!s.dark); document.documentElement.lang = { en: 'en', zh: 'zh', ms: 'ms', ta: 'ta' }[s.lang] || 'en'; }
const _settingsRoute = routes.settings;
routes.settings = (...a) => { after.push(async () => { const ok = await AI.status(), el = $('#aist'); if (el) el.innerHTML = ok ? `✅ Connected to ${/gemini/i.test(AI.model) ? 'Gemini' : 'Claude'} (${esc(AI.model)}). Scans and prices use live AI.` : '🧪 Demo mode: the AI isn\'t connected, so scans use the example room and texts use templates. Add a free GEMINI_API_KEY to .env and restart the server to turn it on.'; }); return _settingsRoute(...a); };

/* ---------- Cloud accounts ---------- */
const SIGNIN_ACTS = { postIt: 1, wish: 1, saveWish: 1, offer: 1, accept: 1, confirmAccept: 1, sold: 1, collected: 1, unlist: 1, rate: 1, joinBoard: 1, rename: 1 };
const SIGNIN_ROUTES = { post: 'sell on the Market', chat: 'chat with buyers and sellers', deals: 'see your offers and deals' };
// Guests (Supabase on, not signed in) can scan and browse; Market actions need an account.
function needsSignIn(key, isRoute) {
  if (!Cloud.guest || !(isRoute ? SIGNIN_ROUTES[key] : SIGNIN_ACTS[key])) return false;
  signInSheet(isRoute ? SIGNIN_ROUTES[key] : 'use the Market');
  return true;
}
function signInSheet(why) {
  if (why) ui.loginWhy = why;
  sheet(`<h2>🔐 Sign in to ${esc(ui.loginWhy || 'continue')}</h2><p class="muted">So buyers and sellers know who they're dealing with.</p>${loginForm()}`);
}
function renderSignInWall(route) {
  after = []; $('#sticky').innerHTML = '';
  chrome(ROOT_TABS.includes(route) ? route : 'x', 'Sign in');
  view.innerHTML = `<div class="empty"><div class="em">🔐</div><h2>Sign in to ${esc(SIGNIN_ROUTES[route])}</h2>
    <p class="muted">You can scan your home and browse the Market without an account. Selling, offers and chats need one so everyone knows who they're dealing with.</p></div>
    <div class="card">${loginForm()}</div>`;
  lastRoute = route; view.scrollTop = 0;
}
function loginForm(intro) {
  const l = ui.login || {};
  if (l.sent) return `<p>We sent an email to <b>${esc(l.email)}</b>. Tap the link in it on this device, or type the code from the email:</p>
    <input id="code" class="input" inputmode="numeric" autocomplete="one-time-code" placeholder="Code from the email" maxlength="10">
    <button class="btn primary full" style="margin-top:10px" data-act="verifyCode">Sign in</button><button class="link" data-act="loginMode">Use another email</button>`;
  const email = `<label class="f" for="em2">Email</label><input id="em2" class="input" type="email" autocomplete="email" placeholder="you@example.com" value="${esc(l.email || '')}">`;
  if (l.mode === 'code') return `${intro || ''}${email}
    <button class="btn primary full" style="margin-top:10px" data-act="sendCode">Email me a sign-in link</button>
    <button class="link" data-act="loginMode" data-v="">Use a password instead</button>`;
  const up = l.mode === 'signup';
  return `${intro || ''}<div class="row" role="tablist" style="margin-bottom:6px">
      <button class="chip ${up ? '' : 'on'}" role="tab" aria-selected="${!up}" data-act="loginMode" data-v="">Sign in</button>
      <button class="chip ${up ? 'on' : ''}" role="tab" aria-selected="${up}" data-act="loginMode" data-v="signup">Create account</button></div>
    ${up ? `<label class="f" for="nm2">Your name (shown on the Market)</label><input id="nm2" class="input" autocomplete="nickname" maxlength="24" placeholder="e.g. Mei Ling" value="${esc(l.name || '')}">` : ''}
    ${email}
    <label class="f" for="pw2">Password${up ? ' (at least 6 characters)' : ''}</label>
    <div class="row"><input id="pw2" class="input grow" type="password" minlength="6" autocomplete="${up ? 'new-password' : 'current-password'}">
      <button class="btn ghost sm" data-act="showPw" aria-label="Show password">👁️</button></div>
    <button class="btn primary full" style="margin-top:10px" data-act="${up ? 'signUpPw' : 'signInPw'}">${up ? 'Create account' : 'Sign in'}</button>
    <button class="link" data-act="loginMode" data-v="code">Email me a code instead (no password)</button>`;
}
function cloudAccount() {
  if (Cloud.on) return `<p class="small">☁️ Signed in as <b>${esc(Cloud.email || '')}</b>. Your stuff syncs to every device where you sign in with this email.</p>
    <button class="btn ghost sm" data-act="signOut">Sign out</button>`;
  return `<p class="small">👋 You're using DRAWER$ as a guest. Your scans stay on this device. Sign in to sell, make offers, chat, and use your stuff on any device. Anything you scanned as a guest comes with you.</p>${loginForm()}`;
}
routes.login = () => ({ html: `<div style="padding-top:30px"><div class="logo" style="font-size:34px">DRAWER$</div><h1>Sign in</h1>
  <p class="muted">Sign in with your email to see your stuff on any device. No password needed.</p>${loginForm()}</div>` });

/* Boot */
(async () => {
  view.innerHTML = '<div class="empty"><span class="spinner dk"></span><p>Loading your stuff…</p></div>';
  try { await Cloud.init(); } catch (e) { console.warn('Cloud init failed', e); }
  Market.seed();
  applySettings();
  AI.status();
  render();
})();

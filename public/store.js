/* DRAWER$ data layer.
 * Two backends behind one synchronous API (Users, Me, Photos, Market):
 *  - Local: everything in this browser's localStorage; tabs sync via BroadcastChannel (no setup needed).
 *  - Cloud: Supabase (turned on when SUPABASE_URL + SUPABASE_ANON_KEY are in .env). Data is cached in
 *    memory for instant reads; changes are written to Supabase and arrive live on every device.
 * Row-level security in supabase/schema.sql decides who can read and write what.
 */
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.warn('storage full', e); return false; } },
};
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const chan = 'BroadcastChannel' in window ? new BroadcastChannel('drawers') : null;
const listeners = new Set();
function emitChange(scope) { if (!Cloud.on) chan && chan.postMessage({ scope }); }
function onRemote(fn) { listeners.add(fn); }
function fire(scope) { listeners.forEach(f => f(scope)); }
chan && (chan.onmessage = e => { if (!Cloud.on) fire(e.data.scope); });
window.addEventListener('storage', e => { if (!Cloud.on && e.key && e.key.startsWith('drawers_')) fire('storage'); });
const DEFAULT_ME = () => ({ items: [], log: [], settings: { lang: 'en', large: false, dark: false, tv: 15, sound: true }, onboarded: false, seen: {} });
const MARKET_TABLES = ['listings', 'offers', 'chats', 'ratings', 'wishes', 'notifs'];

/* ---------- Cloud (Supabase) ---------- */
const Cloud = {
  on: false, guest: false, sb: null, uid: null, email: null, offline: false, dev: uid(),
  market: { listings: [], offers: [], chats: [], ratings: [], wishes: [], notifs: [] }, snap: {}, profiles: {}, me: null, meDirty: false,

  async init() {
    let cfg = null;
    try { cfg = await (await fetch('/api/config')).json(); LS.set('drawers_cfg', cfg); } catch { cfg = LS.get('drawers_cfg', null); }
    if (!cfg || !cfg.supabase) return;
    if (!window.supabase) { console.warn('Supabase SDK did not load'); this.offline = true; return; }
    // implicit flow: an emailed sign-in link works even when opened on a different device or browser.
    this.sb = supabase.createClient(cfg.supabase.url, cfg.supabase.anonKey, { auth: { persistSession: true, detectSessionInUrl: true, autoRefreshToken: true, flowType: 'implicit' } });
    this.sb.auth.onAuthStateChange((ev, s) => {
      // Signed in (code or emailed link), or switched account: reload into the signed-in app.
      // A hash-only change doesn't reload the page, so reload explicitly to start in the new mode.
      if (ev === 'SIGNED_IN' && s && !s.user.is_anonymous && (this.guest || (this.uid && s.user.id !== this.uid))) setTimeout(() => { history.replaceState(null, '', location.pathname + '#/home'); location.reload(); }, 0);
      if (ev === 'SIGNED_OUT' && this.uid) { history.replaceState(null, '', location.pathname); location.reload(); }
      if (ev === 'USER_UPDATED' && s) { this.email = s.user.email; fire('auth'); }
    });
    const { data: { session } } = await this.sb.auth.getSession();
    if (!session || session.user.is_anonymous) {
      // Guest: private stuff stays on this device; the Market is visible but read-only until sign-in.
      this.guest = true;
      const cache = LS.get(this.cacheKey(), null); if (cache) { this.market = cache.market; this.profiles = cache.profiles; this.snapAll(); }
      try { await this.reload(true, ['listings', 'ratings']); } catch (e) { console.warn('Market offline', e); this.offline = true; }
      this.subscribe(['listings', 'ratings', 'profiles']);
      return;
    }
    this.on = true;
    await this.start(session.user);
    addEventListener('online', () => { this.offline = false; if (this.meDirty) this.pushMe(); this.reload(); });
  },

  cacheKey() { return 'drawers_cloud_' + (this.uid || 'guest'); },
  saveCache() { LS.set(this.cacheKey(), { market: this.market, profiles: this.profiles, me: this.me }); },

  async start(user) {
    this.uid = user.id; this.email = user.email || null;
    const cache = LS.get(this.cacheKey(), null);
    if (cache) { this.market = cache.market; this.profiles = cache.profiles; this.me = cache.me; this.snapAll(); }
    try {
      await this.reload(true);
      const { data, error } = await this.sb.from('user_data').select('data').eq('id', this.uid).maybeSingle();
      if (error) throw error;
      this.me = data ? data.data : (this.me || DEFAULT_ME());
      // Bring along anything made on this device as a guest, then forget the guest copy.
      const lastLocal = localStorage.getItem('drawers_last_uid'), guestKey = lastLocal && 'drawers_u_' + lastLocal, g = guestKey && LS.get(guestKey, null);
      if (g && (g.items.length || g.log.length)) {
        const ids = new Set(this.me.items.map(i => i.id)), logIds = new Set(this.me.log.map(e => e.id));
        const add = g.items.filter(i => !ids.has(i.id));
        this.me.items.push(...add); this.me.log.unshift(...g.log.filter(e => !logIds.has(e.id)));
        if (!data) this.me.settings = g.settings || this.me.settings;
        this.me.onboarded = true;
        add.forEach(i => { const ph = i.photo && i.photo !== 'sample' && LS.get('drawers_photo_' + i.photo, null); if (ph) Photos.upload(i.photo, ph); });
        localStorage.removeItem(guestKey);
        await this.pushMe();
        setTimeout(() => toast(`Added ${add.length} thing${add.length === 1 ? '' : 's'} from this device to your account.`, 3500), 800);
      } else if (!data) await this.pushMe();
      const newName = localStorage.getItem('drawers_new_name'); localStorage.removeItem('drawers_new_name');
      if (!this.profiles[this.uid]) await this.saveProfile({ id: this.uid, name: newName || (this.email || 'You').split('@')[0].slice(0, 24), block: '', leaderboard: false, created: Date.now() });
    } catch (e) {
      console.warn('Working offline', e); this.offline = true;
      this.me = this.me || DEFAULT_ME();
    }
    this.saveCache();
    this.subscribe();
  },

  async reload(quiet, tables = this.guest ? ['listings', 'ratings'] : MARKET_TABLES) {
    const all = await Promise.all([this.sb.from('profiles').select('doc'), ...tables.map(t => this.sb.from(t).select('doc'))]);
    const bad = all.find(r => r.error); if (bad) throw bad.error;
    this.profiles = {}; all[0].data.forEach(r => this.profiles[r.doc.id] = r.doc);
    tables.forEach((t, i) => this.market[t] = all[i + 1].data.map(r => r.doc));
    this.snapAll(); this.saveCache();
    if (!quiet) fire('reload');
  },
  snapAll() { MARKET_TABLES.forEach(t => this.snap[t] = new Map((this.market[t] || []).map(o => [o.id, JSON.stringify(o)]))); },

  subscribe(tables = [...MARKET_TABLES, 'profiles', 'user_data']) {
    const ch = this.sb.channel('drawers-live');
    tables.forEach(t => ch.on('postgres_changes', { event: '*', schema: 'public', table: t }, p => this.onLive(t, p)));
    ch.subscribe();
  },
  onLive(t, p) {
    if (t === 'user_data') {
      if (p.new && p.new.id === this.uid && p.new.data && p.new.data._dev !== this.dev) { this.me = p.new.data; this.saveCache(); fire('me'); }
      return;
    }
    if (t === 'profiles') { if (p.new && p.new.doc) { this.profiles[p.new.id] = p.new.doc; fire('users'); } return; }
    const arr = this.market[t], id = (p.old && p.old.id) || (p.new && p.new.id);
    if (p.eventType === 'DELETE') { this.market[t] = arr.filter(o => o.id !== id); this.snap[t].delete(id); }
    else { const doc = p.new.doc, j = JSON.stringify(doc); if (this.snap[t].get(doc.id) === j) return; const k = arr.findIndex(o => o.id === doc.id); if (k >= 0) arr[k] = doc; else arr.push(doc); this.snap[t].set(doc.id, j); }
    this.saveCache(); fire('market');
  },

  row(t, o, d) {
    const sellerOf = lid => (d.listings.find(l => l.id === lid) || {}).sellerId;
    switch (t) {
      case 'listings': return { id: o.id, seller_id: o.sellerId, doc: o };
      case 'offers': return { id: o.id, listing_id: o.listingId, buyer_id: o.buyerId, seller_id: sellerOf(o.listingId), doc: o };
      case 'chats': return { id: o.id, listing_id: o.listingId, buyer_id: o.buyerId, seller_id: sellerOf(o.listingId), from_id: o.from, doc: o };
      case 'ratings': return { id: o.id, listing_id: o.listingId, from_id: o.from, to_id: o.to, doc: o };
      default: return { id: o.id, user_id: o.uid, doc: o };
    }
  },
  async pushMarket(d) {
    if (!navigator.onLine) { toast("You're offline. Market changes need a connection."); return this.reload().catch(() => {}); }
    try {
      for (const t of MARKET_TABLES) {
        const prev = this.snap[t] || new Map(), next = new Map(d[t].map(o => [o.id, JSON.stringify(o)])), ops = [];
        for (const [id, j] of next) if (prev.get(id) !== j) { const row = this.row(t, JSON.parse(j), d); ops.push(prev.has(id) ? this.sb.from(t).update(row).eq('id', id) : this.sb.from(t).insert(row)); }
        for (const id of prev.keys()) if (!next.has(id)) ops.push(this.sb.from(t).delete().eq('id', id));
        this.snap[t] = next;
        const res = await Promise.all(ops), bad = res.find(r => r.error);
        if (bad) throw bad.error;
      }
      this.saveCache();
    } catch (e) {
      console.warn(e); toast("Couldn't save that: " + (e.message || 'please try again'), 3500);
      await this.reload().catch(() => {});
    }
  },
  pushMe() {
    clearTimeout(this._meT);
    return new Promise(res => this._meT = setTimeout(async () => {
      const { error } = await this.sb.from('user_data').upsert({ id: this.uid, data: this.me, updated_at: new Date().toISOString() });
      this.meDirty = !!error; if (error) console.warn('save later', error.message);
      res();
    }, 400));
  },
  async saveProfile(doc) {
    this.profiles[this.uid] = doc; this.saveCache();
    const { error } = await this.sb.from('profiles').upsert({ id: this.uid, doc, updated_at: new Date().toISOString() });
    if (error) toast("Couldn't save your profile: " + error.message);
  },

  /* Accounts */
  async sendCode(email) { return this.sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } }); },
  async signInPassword(email, password) { return this.sb.auth.signInWithPassword({ email, password }); },
  async signUpPassword(email, password, name) {
    if (name) localStorage.setItem('drawers_new_name', name.slice(0, 24));
    return this.sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } });
  },
  async verify(email, token) { return this.sb.auth.verifyOtp({ email, token, type: 'email' }); },
  async signOut() {
    // Don't leave this account's copy on a shared device.
    const cfg = LS.get('drawers_cfg', null);
    Object.keys(localStorage).filter(k => k.startsWith('drawers_')).forEach(k => localStorage.removeItem(k));
    LS.set('drawers_cfg', cfg);
    await this.sb.auth.signOut();
  },
};

/* ---------- Users ---------- */
const Users = {
  all() { return Cloud.on ? Cloud.profiles : LS.get('drawers_users', {}); },
  save(all) { LS.set('drawers_users', all); emitChange('users'); },
  current() {
    if (Cloud.on) return Cloud.profiles[Cloud.uid] || { id: Cloud.uid, name: 'You', block: '', leaderboard: false };
    const id = sessionStorage.getItem('drawers_uid') || localStorage.getItem('drawers_last_uid');
    const all = this.all();
    if (id && all[id]) return all[id];
    return this.create('You');
  },
  create(name) {
    const all = this.all(); const u = { id: uid(), name: name.slice(0, 24), block: '', leaderboard: false, created: Date.now() };
    all[u.id] = u; this.save(all); this.use(u.id); return u;
  },
  use(id) { sessionStorage.setItem('drawers_uid', id); localStorage.setItem('drawers_last_uid', id); },
  update(patch) {
    if (Cloud.on) return Cloud.saveProfile({ ...this.current(), ...patch });
    const all = this.all(); const u = this.current(); Object.assign(all[u.id], patch); this.save(all);
  },
  name(id) { return (this.all()[id] || Cloud.profiles[id] || {}).name || 'Someone'; },
};

/* ---------- Private per-user data ---------- */
const Me = {
  key() { return 'drawers_u_' + Users.current().id; },
  data() {
    if (Cloud.on) return JSON.parse(JSON.stringify(Cloud.me || DEFAULT_ME()));
    return LS.get(this.key(), DEFAULT_ME());
  },
  save(d) {
    if (Cloud.on) {
      d._dev = Cloud.dev; Cloud.me = d; Cloud.saveCache(); Cloud.meDirty = true; Cloud.pushMe();
      const T = totals(d.log), u = Users.current(), st = { kg: +T.kg.toFixed(2), count: T.count };
      if (!u.stats || u.stats.kg !== st.kg || u.stats.count !== st.count) Users.update({ stats: st });
      return true;
    }
    const ok = LS.set(this.key(), d); emitChange('me'); return ok;
  },
  patch(fn) { const d = this.data(); fn(d); return this.save(d); },
  dataOf(userId) { if (Cloud.on) return userId === Cloud.uid ? Cloud.me : null; return LS.get('drawers_u_' + userId, null); },
};

/* ---------- Photos (scan photos are private; in cloud mode they go to the private "photos" bucket) ---------- */
const Photos = {
  loading: {},
  put(dataUrl) {
    const id = 'p' + uid();
    if (!LS.set('drawers_photo_' + id, dataUrl)) toast('This device is full, so the photo is only saved online.');
    if (Cloud.on && !Cloud.offline) this.upload(id, dataUrl);
    return id;
  },
  upload(id, dataUrl) {
    fetch(dataUrl).then(r => r.blob()).then(b => Cloud.sb.storage.from('photos').upload(`${Cloud.uid}/${id}.jpg`, b, { contentType: 'image/jpeg', upsert: true }))
      .then(r => r && r.error && console.warn('photo upload', r.error.message)).catch(e => console.warn(e));
  },
  get(id) {
    if (id === 'sample') return SAMPLE_PHOTO;
    const local = LS.get('drawers_photo_' + id, null); if (local) return local;
    if (Cloud.on && !this.loading[id]) {
      this.loading[id] = true;
      Cloud.sb.storage.from('photos').download(`${Cloud.uid}/${id}.jpg`).then(({ data }) => {
        if (!data) return; const fr = new FileReader();
        fr.onload = () => { LS.set('drawers_photo_' + id, fr.result); fire('photo'); }; fr.readAsDataURL(data);
      });
    }
    return null;
  },
};

/* ---------- Shared market ---------- */
const Market = {
  data() { return Cloud.on || Cloud.guest ? Cloud.market : LS.get('drawers_market', { listings: [], offers: [], chats: [], ratings: [], wishes: [], notifs: [], seeded: false }); },
  save(d) {
    if (Cloud.guest) { toast('Sign in to do that.'); return false; }
    if (Cloud.on) { Cloud.market = d; Cloud.pushMarket(d); return true; }
    const ok = LS.set('drawers_market', d); emitChange('market'); return ok;
  },
  patch(fn) { const d = Cloud.on || Cloud.guest ? JSON.parse(JSON.stringify(Cloud.market)) : this.data(); const r = fn(d); this.save(d); return r; },
  seed() {
    if (Cloud.on || Cloud.guest) return; // cloud example listings come from supabase/schema.sql
    const d = this.data(); if (d.seeded) return;
    const all = Users.all();
    const mk = name => { const ex = Object.values(all).find(u => u.name === name && u.example); if (ex) return ex.id; const u = { id: uid(), name, example: true, block: BLOCKS[Math.floor(Math.random() * BLOCKS.length)], leaderboard: true }; all[u.id] = u; return u.id; };
    const ml = mk('Mei Ling (example)'), rj = mk('Raj (example)'), sa = mk('Siti (example)');
    Users.save(all);
    const L = (sellerId, title, price, low, high, cat, cond, co2, kg, desc) => ({ id: uid(), sellerId, title, price, low, high, cat, cond, co2, kg, desc, photo: null, status: 'open', created: Date.now() - Math.random() * 6e8, example: true });
    d.listings.push(
      L(ml, 'Nintendo Switch (V2) with case', 260, 230, 290, 'console', 'good', 60, .4, 'Example listing. Light use, comes with case and charger. Meet at Bishan MRT.'),
      L(rj, 'Brompton-style foldable bike', 380, 320, 420, 'bike', 'fair', 120, 12, 'Example listing. Some rust on the chain, rides fine.'),
      L(sa, 'Philips air fryer 4L', 45, 35, 60, 'kitchen', 'good', 45, 5, 'Example listing. Works perfectly, moving house.'),
      L(ml, 'Children\'s picture books (15)', 15, 10, 25, 'books', 'fair', 30, 4, 'Example listing. Good for ages 3-6.'),
    );
    d.seeded = true; this.save(d);
  },
  notify(d, toUid, text, link) { d.notifs.push({ id: uid(), uid: toUid, text, link, ts: Date.now(), read: false }); },
};

/* ---------- Money & decisions ---------- */
const money = (n, dp) => { n = Number(n) || 0; const d = dp != null ? dp : (Math.abs(n) < 100 && n % 1 ? 2 : 0); return '$' + n.toLocaleString('en-SG', { minimumFractionDigits: d, maximumFractionDigits: d }); };
const value = it => (Number(it.low) + Number(it.high)) / 2 || 0;
const monthlyLoss = it => value(it) * (Number(it.dep) || 0);
const keepValue = (it, m) => value(it) * Math.pow(1 - (Number(it.dep) || 0), m);

function options(it, tv) {
  const v = value(it), broken = it.cond === 'broken';
  const o = [];
  if (!broken) o.push({ key: 'sell', label: 'Sell it', cash: v, hours: HOURS.sell });
  if (it.fixCost != null && it.fixedValue) o.push({ key: 'fix', label: 'Fix it, then sell', cash: it.fixedValue - it.fixCost, hours: HOURS.fix });
  if (!broken) o.push({ key: 'swap', label: 'Swap it', cash: v * .8, hours: HOURS.swap, goods: true });
  if (!broken || it.fixCost != null) o.push({ key: 'donate', label: 'Give it away', cash: 0, hours: HOURS.donate });
  o.push({ key: 'recycle', label: 'Recycle it safely', cash: 0, hours: HOURS.recycle });
  o.forEach(x => x.net = x.cash - x.hours * tv);
  return o;
}
function decide(it, tv) {
  if (it.hazard) return 'recycle';
  const opts = options(it, tv);
  const paid = opts.filter(o => ['sell', 'fix', 'swap'].includes(o.key) && o.net > 0).sort((a, b) => b.net - a.net);
  if (paid.length) return paid[0].key;
  if (it.cond === 'broken' && it.fixCost == null) return 'recycle';
  return 'donate';
}
const ACTION = {
  sell: { tag: 'Sell it', title: 'Sell it now', cls: 'a-sell', done: 'Done! I sold it', past: 'sold', em: '💸' },
  fix: { tag: 'Fix & sell', title: 'Fix it, then sell', cls: 'a-fix', done: 'Done! I fixed and sold it', past: 'fixed', em: '🔧' },
  swap: { tag: 'Swap it', title: 'Swap it', cls: 'a-swap', done: 'Done! I swapped it', past: 'swapped', em: '🔄' },
  donate: { tag: 'Give away', title: 'Give it away', cls: 'a-donate', done: 'Done! I gave it away', past: 'donated', em: '🎁' },
  recycle: { tag: 'Recycle', title: 'Recycle it safely', cls: 'a-recycle', done: 'Done! I recycled it', past: 'recycled', em: '♻️' },
};
function statusLine(it) {
  if (it.hazard) return { t: 'Not safe to keep', c: 'st-danger' };
  if (it.conf === 'unknown') return { t: 'Add brand & model for a better price', c: 'st-add' };
  if (it.fixCost != null && it.cond === 'broken') return { t: `Needs a ${money(it.fixCost)} fix`, c: 'st-fix' };
  const l = monthlyLoss(it);
  return l >= .01 ? { t: `Losing ${money(l, 2)} a month`, c: 'st-lose' } : { t: 'Holds its value well', c: 'st-ok' };
}

/* ---------- AI client (with honest demo fallback) ---------- */
const AI = {
  ready: null,
  async status() { if (this.ready !== null) return this.ready; try { const j = await (await fetch('/api/status')).json(); this.ready = j.ai; this.model = j.model; } catch { this.ready = false; } return this.ready; },
  async call(kind, body) {
    if (!navigator.onLine) throw new Error("You're offline. Try again when you're connected.");
    const r = await fetch('/api/ai/' + kind, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, lang: Me.data().settings.lang }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error || 'The AI is busy. Please try again.'); e.demo = j.demo; throw e; }
    return j;
  },
  /* Demo-mode text so every button still works without an AI connection. */
  demoText(kind, ctx) { return Tr.tr(this.demoTextEn(kind, ctx)); },
  demoTextEn(kind, ctx) {
    const it = ctx.item || {};
    if (kind === 'listing' || kind === 'improve') return `${it.name}${it.model && !it.name.includes(it.model) ? ' (' + it.model + ')' : ''} – ${money(Math.round(value(it)))}\n\nCondition: ${Tr.tr(it.cond)}${it.sub ? ', ' + Tr.tr(it.sub) : ''}.\nSelling because I don't use it any more.\nPrice is fair for the condition, small nego OK.\nSelf-collect at a nearby MRT station. Cash or PayNow on meet-up, check the item first.`;
    if (kind === 'repair') return `Safety first: unplug it and keep children away while you work.\n\nParts: ${it.fix ? it.fix.toLowerCase() : 'replacement part'} (about ${money(it.fixCost || 5)} online or at a hardware shop). Tools: a screwdriver.\n\n1. Unplug it and lay it on a towel.\n2. Take a photo before you open anything, so you know how it goes back.\n3. Remove the screws or clip holding the broken part.\n4. Fit the new part and tighten it gently.\n5. Put it back together and test it for 5 minutes.\n\nNot sure? Bring it to a Repair Kopitiam session. Volunteers will fix it with you for free.`;
    if (kind === 'bundle') return ctx.text;
    if (kind === 'negotiate') return ctx.text;
    return '';
  },
};

/* ---------- Impact ---------- */
function totals(log) {
  const t = { money: 0, kg: 0, co2: 0, count: 0, monthly: 0, deals: 0, fixed: 0, hazards: 0 };
  log.forEach(e => { t.money += e.money || 0; t.kg += e.kg || 0; t.co2 += e.co2 || 0; t.count++; t.monthly += e.monthly || 0; if (e.market) t.deals++; if (e.type === 'fixed') t.fixed++; if (e.hazard) t.hazards++; });
  return t;
}
const KM_PER_KG = 1 / 0.12;
function badges(log) {
  const t = totals(log); const sold = log.filter(e => ['sold', 'fixed', 'swapped'].includes(e.type)).length;
  const weekAgo = Date.now() - 7 * 864e5; const week = log.filter(e => e.ts > weekAgo).length;
  const lvl = (n, a, b, c) => n >= c ? 3 : n >= b ? 2 : n >= a ? 1 : 0;
  return [
    { em: '💸', name: 'First sale', lv: lvl(sold, 1, 5, 15), hint: 'Sell something' },
    { em: '🔧', name: 'Fixer', lv: lvl(t.fixed, 1, 3, 10), hint: 'Fix and sell something' },
    { em: '🌿', name: 'Zero-waste week', lv: lvl(week, 3, 6, 10), hint: '3 things in 7 days' },
    { em: '🏘️', name: 'Neighbourhood hero', lv: lvl(t.deals, 1, 3, 10), hint: 'Do Market deals' },
    { em: '🛡️', name: 'Safe recycler', lv: lvl(t.hazards, 1, 2, 5), hint: 'Recycle a hazard safely' },
    { em: '🏆', name: 'Big saver', lv: lvl(t.money, 100, 500, 2000), hint: 'Make $100' },
  ];
}
function streakWeeks(log) {
  const wk = ts => Math.floor((ts - 4 * 864e5) / (7 * 864e5));
  const set = new Set(log.map(e => wk(e.ts))); let w = wk(Date.now()), n = 0;
  if (!set.has(w)) w--;
  while (set.has(w)) { n++; w--; }
  return n;
}

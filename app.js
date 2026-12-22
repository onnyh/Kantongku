/* Kantongku - aplikasi catatan keuangan pribadi. Data disimpan lokal di perangkat (localStorage). */
(function () {
  'use strict';

  const KEY = 'kantongku.v1';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const COLORS = ['#0f766e', '#2563eb', '#f59e0b', '#db2777', '#7c3aed', '#ea580c', '#0891b2', '#65a30d', '#dc2626', '#64748b'];
  const KINDS = { bank: ['🏦', 'Bank'], cash: ['👛', 'Tunai'], ewallet: ['📱', 'E-Wallet'], card: ['💳', 'Kartu Kredit'] };
  const PATHS = {
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    wallet: 'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    chart: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
    gear: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
    left: 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
    right: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    del: 'M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    pen: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z'
  };
  const NAVIC = { home: 'home', wallet: 'wallet', report: 'chart', settings: 'gear' };

  /* ---------- util ---------- */
  const $ = (s) => document.querySelector(s);
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = (n) => (n < 10 ? '0' + n : '' + n);
  const fmt = (n) => String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const rp = (n) => (n < 0 ? '-' : '') + 'Rp ' + fmt(n);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => { const n = parseInt(String(v).replace(/[^\d]/g, ''), 10); return isNaN(n) ? 0 : n; };
  const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}"/></svg>`;
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const sod = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.className = 'show';
    clearTimeout(toast.h);
    toast.h = setTimeout(() => { t.className = ''; }, 2400);
  }

  /* ---------- state ---------- */
  function defaults() {
    const b = uid();
    return {
      v: 1,
      activeBook: b,
      books: [{ id: b, name: 'Buku Utama' }],
      wallets: [], txs: [], budgets: [], savings: [], bills: [], debts: [],
      cats: {
        out: [['Makanan', '🍔'], ['Belanja', '🛍️'], ['Hiburan', '🎉'], ['Transportasi', '🚗'], ['Tagihan', '🧾'], ['Kesehatan', '🩺'], ['Pendidikan', '🎓'], ['Lainnya', '📦']],
        in: [['Gaji', '💵'], ['Bisnis', '🏪'], ['Freelance', '💻'], ['Tabungan', '🏦'], ['Hadiah', '🎁'], ['Lainnya', '📦']]
      },
      hide: false,
      meta: {},
      tomb: {},
      catsMod: 0,
      catsH: null
    };
  }
  function migrate(d) {
    const df = defaults();
    Object.keys(df).forEach((k) => { if (d[k] === undefined) d[k] = df[k]; });
    if (!d.books.length) d.books = df.books;
    if (!byId(d.books, d.activeBook)) d.activeBook = d.books[0].id;
    return d;
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return migrate(JSON.parse(raw));
    } catch (e) { /* abaikan */ }
    return defaults();
  }
  let S = load();
  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Gagal menyimpan data'); }
  }
  function persist() { stamp(); saveLocal(); scheduleSync(); }

  /* ---------- sinkronisasi cloud (opsional; Firebase lewat REST) ---------- */
  const COLL = ['books', 'wallets', 'txs', 'budgets', 'savings', 'bills', 'debts'];
  const AKEY = 'kantongku.auth'; const CKEY = 'kantongku.cloudcfg'; const UKEY = 'kantongku.lastuid';
  const BAKED = { apiKey: '', projectId: '' }; // boleh diisi permanen supaya tidak perlu input di tiap HP
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; }
  function sortKeys(m) { const r = {}; Object.keys(m || {}).sort().forEach((k) => { r[k] = m[k]; }); return r; }
  // Catat waktu ubah tiap data & tanda hapus (tombstone) supaya dua HP bisa digabung dengan benar.
  function stamp() {
    const now = Date.now();
    S.meta = S.meta || {}; S.tomb = S.tomb || {};
    const seen = {};
    COLL.forEach((k) => S[k].forEach((r) => {
      seen[r.id] = 1;
      const h = hash(JSON.stringify(r)); const m = S.meta[r.id];
      if (!m || m.h !== h) S.meta[r.id] = { h, m: now };
    }));
    Object.keys(S.meta).forEach((id) => { if (!seen[id]) { S.tomb[id] = now; delete S.meta[id]; } });
    const ch = JSON.stringify(S.cats);
    if (S.catsH == null) { S.catsH = ch; S.catsMod = ch === JSON.stringify(defaults().cats) ? 0 : now; }
    else if (S.catsH !== ch) { S.catsH = ch; S.catsMod = now; }
  }
  function payload() {
    const o = { v: 1, cats: S.cats, catsMod: S.catsMod || 0 };
    COLL.forEach((k) => { o[k] = S[k].slice().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); });
    o.meta = sortKeys(S.meta); o.tomb = sortKeys(S.tomb);
    return o;
  }
  const isPristine = () => S.books.length === 1 && S.books[0].name === 'Buku Utama' && !S.wallets.length && !S.txs.length && !S.budgets.length && !S.savings.length && !S.bills.length && !S.debts.length;
  function mergeRemote(R) {
    if (isPristine() && R.books && R.books.length) { S.books = []; S.meta = {}; }
    const tomb = Object.assign({}, R.tomb || {});
    Object.keys(S.tomb || {}).forEach((id) => { tomb[id] = Math.max(tomb[id] || 0, S.tomb[id]); });
    const meta = {};
    COLL.forEach((k) => {
      const map = {};
      (S[k] || []).forEach((r) => { map[r.id] = { r, m: (S.meta[r.id] || {}).m || 0 }; });
      (R[k] || []).forEach((r) => {
        const m = ((R.meta || {})[r.id] || {}).m || 0; const cur = map[r.id];
        if (!cur || m > cur.m) map[r.id] = { r, m };
      });
      S[k] = Object.keys(map).map((id) => map[id]).filter((x) => !(tomb[x.r.id] && tomb[x.r.id] >= x.m)).map((x) => { meta[x.r.id] = { h: hash(JSON.stringify(x.r)), m: x.m }; return x.r; });
    });
    S.meta = meta; S.tomb = tomb;
    if (R.cats && (R.catsMod || 0) > (S.catsMod || 0)) { S.cats = R.cats; S.catsMod = R.catsMod; S.catsH = JSON.stringify(R.cats); }
    if (!S.books.length) S.books = [{ id: uid(), name: 'Buku Utama' }];
    if (!byId(S.books, S.activeBook)) S.activeBook = S.books[0].id;
  }
  // Ganti seluruh data (pulihkan / hapus semua) dan tandai yang lama sebagai terhapus agar ikut terhapus di cloud.
  function replaceAll(n) {
    const now = Date.now(); const keep = {};
    n = migrate(n);
    COLL.forEach((k) => n[k].forEach((r) => { keep[r.id] = 1; }));
    const tomb = Object.assign({}, S.tomb || {});
    COLL.forEach((k) => S[k].forEach((r) => { if (!keep[r.id]) tomb[r.id] = now; }));
    Object.keys(keep).forEach((id) => { delete tomb[id]; });
    n.tomb = tomb; n.meta = {}; n.catsH = null;
    S = n; stamp();
  }

  const cfg = () => {
    let c = {};
    try { c = JSON.parse(localStorage.getItem(CKEY)) || {}; } catch (e) { /* abaikan */ }
    return { apiKey: BAKED.apiKey || c.apiKey || '', projectId: BAKED.projectId || c.projectId || '' };
  };
  const getAuth = () => { try { return JSON.parse(localStorage.getItem(AKEY)); } catch (e) { return null; } };
  const setAuth = (a) => { try { if (a) localStorage.setItem(AKEY, JSON.stringify(a)); else localStorage.removeItem(AKEY); } catch (e) { /* abaikan */ } };
  async function api(url, opts) {
    const r = await fetch(url, opts);
    let j = {};
    try { j = await r.json(); } catch (e) { /* kosong */ }
    if (!r.ok) { const er = new Error((j.error && (j.error.message || j.error.status)) || 'HTTP ' + r.status); er.code = r.status; throw er; }
    return j;
  }
  function authMsg(e) {
    const m = String((e && e.message) || e);
    if (/EMAIL_EXISTS/.test(m)) return 'Email sudah terdaftar, silakan tekan Masuk';
    if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)) return 'Email atau password salah';
    if (/WEAK_PASSWORD/.test(m)) return 'Password terlalu lemah (minimal 6 karakter)';
    if (/INVALID_EMAIL/.test(m)) return 'Format email tidak valid';
    if (/OPERATION_NOT_ALLOWED/.test(m)) return 'Login email/password belum diaktifkan di Firebase';
    if (/TOO_MANY_ATTEMPTS/.test(m)) return 'Terlalu banyak percobaan, coba lagi nanti';
    if (/API key/i.test(m)) return 'API key Firebase salah';
    if (/PERMISSION_DENIED|Missing or insufficient/i.test(m)) return 'Aturan (Rules) Firestore belum benar, cek panduan';
    if (/does not exist/i.test(m)) return 'Firestore belum dibuat di proyek Firebase';
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'Tidak ada koneksi internet';
    return m;
  }
  async function authCall(mode, email, password) {
    const ep = mode === 'up' ? 'accounts:signUp' : 'accounts:signInWithPassword';
    const j = await api(`https://identitytoolkit.googleapis.com/v1/${ep}?key=${cfg().apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) });
    setAuth({ email: j.email || email, uid: j.localId, idToken: j.idToken, refreshToken: j.refreshToken, exp: Date.now() + (+j.expiresIn || 3600) * 1000 - 60000, last: 0 });
  }
  async function token() {
    const a = getAuth();
    if (!a) throw new Error('NO_AUTH');
    if (Date.now() < a.exp) return a;
    const j = await api('https://securetoken.googleapis.com/v1/token?key=' + cfg().apiKey, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(a.refreshToken) });
    a.idToken = j.id_token; a.refreshToken = j.refresh_token || a.refreshToken; a.exp = Date.now() + (+j.expires_in || 3600) * 1000 - 60000;
    setAuth(a);
    return a;
  }
  let syncing = false; let again = false; let timer = 0;
  function scheduleSync() { if (!getAuth()) return; clearTimeout(timer); timer = setTimeout(() => { sync(); }, 2500); }
  async function sync(manual) {
    const c = cfg();
    if (!getAuth() || !c.apiKey || !c.projectId) return;
    if (syncing) { again = true; if (manual) toast('Sedang menyinkronkan...'); return; }
    syncing = true;
    const before = JSON.stringify(payload());
    try {
      const a = await token();
      const url = `https://firestore.googleapis.com/v1/projects/${c.projectId}/databases/(default)/documents/users/${a.uid}`;
      const hd = { Authorization: 'Bearer ' + a.idToken };
      let raw = null;
      try {
        const j = await api(url, { headers: hd });
        raw = (j.fields && j.fields.data && j.fields.data.stringValue) || null;
      } catch (e) {
        if (!(e.code === 404 && /document/i.test(e.message) && /not found/i.test(e.message))) throw e;
      }
      if (raw) mergeRemote(JSON.parse(raw));
      stamp(); saveLocal();
      const out = JSON.stringify(payload());
      if (out !== raw) {
        if (out.length > 950000) throw new Error('Data terlalu besar untuk disinkronkan');
        await api(url + '?updateMask.fieldPaths=data&updateMask.fieldPaths=updatedAt', { method: 'PATCH', headers: Object.assign({ 'Content-Type': 'application/json' }, hd), body: JSON.stringify({ fields: { data: { stringValue: out }, updatedAt: { integerValue: String(Date.now()) } } }) });
      }
      const a2 = getAuth();
      if (a2) { a2.last = Date.now(); setAuth(a2); }
      ui.syncMsg = '';
      if (manual) toast('Sinkronisasi selesai');
    } catch (e) {
      const m = String((e && e.message) || e);
      if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_GRANT/.test(m)) { setAuth(null); ui.syncMsg = 'Sesi berakhir, silakan masuk lagi'; }
      else ui.syncMsg = authMsg(e);
      if (manual) toast(ui.syncMsg);
    }
    syncing = false;
    if ((JSON.stringify(payload()) !== before || ui.tab === 'settings') && !ui.searching) render(true);
    if (again) { again = false; scheduleSync(); }
  }

  const ui = { tab: 'home', period: 'day', cur: new Date(), wtab: 'saldo', rtab: 'budget', rmode: 'month', rcur: new Date(), searching: false, q: '', wid: null, wcur: new Date() };
  let F = null; // form transaksi

  /* ---------- tanggal ---------- */
  function range(p, c) {
    let s, e;
    if (p === 'day') { s = sod(c); e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1); }
    else if (p === 'week') { const d = sod(c); const off = (d.getDay() + 6) % 7; s = new Date(d.getFullYear(), d.getMonth(), d.getDate() - off); e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 7); }
    else if (p === 'month') { s = new Date(c.getFullYear(), c.getMonth(), 1); e = new Date(c.getFullYear(), c.getMonth() + 1, 1); }
    else { s = new Date(c.getFullYear(), 0, 1); e = new Date(c.getFullYear() + 1, 0, 1); }
    return [s.getTime(), e.getTime()];
  }
  function shift(p, c, dir) {
    const d = new Date(c.getTime());
    if (p === 'day') d.setDate(d.getDate() + dir);
    else if (p === 'week') d.setDate(d.getDate() + 7 * dir);
    else if (p === 'month') { d.setDate(1); d.setMonth(d.getMonth() + dir); }
    else { d.setDate(1); d.setFullYear(d.getFullYear() + dir); }
    return d;
  }
  function label(p, c) {
    const r = range(p, c);
    if (p === 'day') return c.getDate() + ' ' + MONTHS[c.getMonth()] + ' ' + c.getFullYear();
    if (p === 'week') {
      const s = new Date(r[0]); const e = new Date(r[1] - 1);
      return s.getDate() + (s.getMonth() !== e.getMonth() ? ' ' + MONTHS[s.getMonth()] : '') + ' – ' + e.getDate() + ' ' + MONTHS[e.getMonth()] + ' ' + e.getFullYear();
    }
    if (p === 'month') return MONTHS[c.getMonth()] + ' ' + c.getFullYear();
    return String(c.getFullYear());
  }
  const hm = (ts) => { const d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const dtLocal = (ts) => { const d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  function parseYmd(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function fdate(s) { const d = parseYmd(s); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function dayLabel(ts) {
    const d = new Date(ts); const t = sod(new Date()).getTime(); const k = sod(d).getTime();
    if (k === t) return 'Hari ini';
    if (k === t - 86400000) return 'Kemarin';
    return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function addMonth(s) {
    const [y, m, d] = s.split('-').map(Number);
    const last = new Date(y, m + 1, 0).getDate();
    return ymd(new Date(y, m, Math.min(d, last)));
  }

  /* ---------- data helper ---------- */
  const wal = (id) => (id ? byId(S.wallets, id) : null);
  const bookName = () => (byId(S.books, S.activeBook) || {}).name || 'Buku';
  const bookTxs = () => S.txs.filter((t) => t.bookId === S.activeBook);
  const bookWallets = () => S.wallets.filter((w) => w.bookId === S.activeBook);
  const bookOf = (arr) => arr.filter((x) => x.bookId === S.activeBook);
  function counted(t) {
    if (t.type === 'transfer') return false;
    if (!t.walletId) return true;
    const w = wal(t.walletId);
    return !w || w.counted !== false;
  }
  function bal(w, ex) {
    let b = Number(w.initial) || 0;
    S.txs.forEach((t) => {
      if (t.id === ex) return;
      if (t.type === 'in' && t.walletId === w.id) b += t.amount;
      else if (t.type === 'out' && t.walletId === w.id) b -= t.amount;
      else if (t.type === 'transfer') { if (t.walletId === w.id) b -= t.amount; if (t.toWalletId === w.id) b += t.amount; }
    });
    return b;
  }
  function totalBalance() {
    let s = 0;
    bookWallets().forEach((w) => { s += bal(w); });
    bookTxs().forEach((t) => { if (!t.walletId && t.type !== 'transfer') s += t.type === 'in' ? t.amount : -t.amount; });
    return s;
  }
  function sums(list) {
    let i = 0; let o = 0;
    list.forEach((t) => { if (!counted(t)) return; if (t.type === 'in') i += t.amount; else if (t.type === 'out') o += t.amount; });
    return { i, o };
  }
  function catIcon(type, name) {
    const a = S.cats[type] || [];
    for (let i = 0; i < a.length; i++) if (a[i][0] === name) return a[i][1];
    return '📦';
  }
  const M = (n) => (S.hide ? 'Rp ••••••' : rp(n));

  /* ---------- layer (tombol Back Android) ---------- */
  const layers = []; let ignore = 0;
  function pushLayer(fn) { layers.push(fn); try { history.pushState({ l: 1 }, ''); } catch (e) { /* abaikan */ } }
  function closeLayer(fn) {
    const i = layers.lastIndexOf(fn);
    if (i < 0) { fn(); return; }
    layers.splice(i, 1); ignore++;
    try { history.back(); } catch (e) { ignore--; }
    fn();
  }
  window.addEventListener('popstate', () => {
    if (ignore > 0) { ignore--; return; }
    const fn = layers.pop();
    if (fn) fn();
  });

  /* ---------- sheet ---------- */
  function openSheet(html) {
    const r = $('#sheet-root');
    const isOpen = r.className === 'open';
    r.innerHTML = `<div class="scrim" data-a="sheetclose"></div><div class="sheet">${html}</div>`;
    r.className = 'open';
    if (!isOpen) pushLayer(hideSheet);
  }
  function hideSheet() { const r = $('#sheet-root'); r.className = ''; r.innerHTML = ''; }
  function closeSheet() { closeLayer(hideSheet); }
  const fld = (l, inner) => `<div class="fld"><label>${l}</label>${inner}</div>`;
  const seg = (key, items, val) => `<div class="tabs">${items.map((i) => `<button class="tab${i[0] === val ? ' on' : ''}" data-a="set" data-k="${key}" data-v="${i[0]}">${i[1]}</button>`).join('')}</div>`;

  /* ---------- render ---------- */
  function render(keep) {
    const sc = keep && $('main') ? $('main').scrollTop : 0;
    let body;
    if (ui.tab === 'home') body = viewHome();
    else if (ui.tab === 'wallet') body = viewWallet();
    else if (ui.tab === 'report') body = viewReport();
    else body = viewSettings();
    const nav = [['home', 'Beranda'], ['wallet', 'Dompet'], ['report', 'Laporan'], ['settings', 'Pengaturan']]
      .map(([k, l]) => `<button class="nv${ui.tab === k ? ' on' : ''}" data-a="tab" data-v="${k}">${ic(NAVIC[k])}<span>${l}</span></button>`).join('');
    const showFab = ui.tab !== 'settings' && !(ui.tab === 'wallet' && ui.wtab === 'saldo' && detailWallet());
    $('#app').innerHTML = body + (showFab ? `<button class="fab" data-a="fab" aria-label="Tambah">${ic('plus')}</button>` : '') + `<nav class="bottom">${nav}</nav>`;
    if (keep && $('main')) $('main').scrollTop = sc;
  }

  /* ----- beranda ----- */
  function txText(t) { const w = wal(t.walletId); return [t.cat, t.note, w && w.name, t.type === 'transfer' ? 'pindah saldo' : ''].join(' '); }
  function searchList() {
    const q = ui.q.trim().toLowerCase();
    if (!q) return [];
    return bookTxs().filter((t) => txText(t).toLowerCase().includes(q)).sort((a, b) => b.ts - a.ts);
  }
  // Nilai bertanda dari sudut pandang satu dompet (pindah saldo masuk = +, keluar = -).
  function signed(t, wid) {
    if (t.type === 'in') return t.amount;
    if (t.type === 'out') return -t.amount;
    return t.toWalletId === wid ? t.amount : -t.amount;
  }
  function txRow(t, wid) {
    const isT = t.type === 'transfer';
    const w = wal(t.walletId); const w2 = wal(t.toWalletId);
    const title = isT ? 'Pindah Saldo' : t.cat || 'Lainnya';
    const icon = isT ? '🔁' : catIcon(t.type, t.cat);
    const sub = [hm(t.ts), isT ? `${w ? w.name : '?'} → ${w2 ? w2.name : '?'}` : (wid ? '' : (w ? w.name : ''))].filter(Boolean).join(' · ');
    let amt = isT ? `<b>${rp(t.amount)}</b>` : t.type === 'in' ? `<b class="in">+${rp(t.amount)}</b>` : `<b class="out">-${rp(t.amount)}</b>`;
    if (isT && wid) amt = t.toWalletId === wid ? `<b class="in">+${rp(t.amount)}</b>` : `<b class="out">-${rp(t.amount)}</b>`;
    return `<div class="row-i" data-a="tx" data-v="${t.id}"><div class="ico">${icon}</div><div class="grow"><div>${esc(title)}</div><div class="mut sm">${esc(sub)}</div>${t.note ? `<div class="mut sm">${esc(t.note)}</div>` : ''}</div>${amt}</div>`;
  }
  function listHtml(list, searching, wid) {
    if (!list.length && wid) return '<div class="empty">Belum ada transaksi di dompet ini<small>Pada bulan ini. Gunakan tombol di atas untuk mencatat</small></div>';
    if (!list.length) {
      const hint = searching ? 'Ketik untuk mencari catatan, kategori, atau dompet' : (bookWallets().length ? 'Ketuk tombol + untuk mencatat' : 'Buat dompet dulu di tab Dompet, lalu catat transaksi');
      return `<div class="empty">${searching ? 'Tidak ada hasil' : 'Belum ada transaksi'}<small>${hint}</small></div>`;
    }
    const groups = [];
    list.forEach((t) => {
      const k = sod(new Date(t.ts)).getTime();
      let g = groups[groups.length - 1];
      if (!g || g.k !== k) { g = { k, ts: t.ts, items: [] }; groups.push(g); }
      g.items.push(t);
    });
    return groups.map((g) => {
      const sm = sums(g.items); const net = wid ? g.items.reduce((a, t) => a + signed(t, wid), 0) : sm.i - sm.o;
      return `<div class="dayh"><span>${dayLabel(g.ts)}</span><span class="${net < 0 ? 'out' : 'in'}">${net < 0 ? '-' : '+'}${rp(Math.abs(net))}</span></div>` + g.items.map((t) => txRow(t, wid)).join('');
    }).join('');
  }
  function viewHome() {
    const r = range(ui.period, ui.cur);
    const searching = ui.searching;
    const list = searching ? searchList() : bookTxs().filter((t) => t.ts >= r[0] && t.ts < r[1]).sort((a, b) => b.ts - a.ts);
    const sm = sums(list);
    let h = '<header class="top">';
    if (searching) {
      h += `<div class="row"><button class="ib" data-a="search">${ic('back')}</button><input id="q" class="qin" placeholder="Cari catatan, kategori, dompet" value="${esc(ui.q)}"></div><div style="height:10px"></div>`;
    } else {
      h += `<div class="row"><button class="ib" data-a="prev">${ic('left')}</button><button class="lbl" data-a="jump">${label(ui.period, ui.cur)}</button><button class="ib" data-a="next">${ic('right')}</button><span class="sp"></span><button class="ib" data-a="search">${ic('search')}</button></div>`;
      h += seg('period', [['day', 'Harian'], ['week', 'Mingguan'], ['month', 'Bulanan'], ['year', 'Tahunan']], ui.period);
    }
    h += '</header><main>';
    if (!searching) {
      h += `<div class="card"><div class="between"><span class="mut">Total Saldo</span><span><button class="chip" data-a="books">${esc(bookName())} ▾</button><button class="ib dark${S.hide ? ' dim' : ''}" data-a="hide" style="display:inline-grid;vertical-align:middle">${ic('eye')}</button></span></div><div class="big">${M(totalBalance())}</div><div class="two"><div><span class="mut">Pemasukan</span><b class="in">${M(sm.i)}</b></div><div><span class="mut">Pengeluaran</span><b class="out">${M(sm.o)}</b></div></div></div>`;
    }
    h += `<div id="list">${listHtml(list, searching)}</div></main>`;
    return h;
  }

  /* ----- dompet ----- */
  function detailWallet() {
    if (!ui.wid) return null;
    const w = wal(ui.wid);
    if (!w || w.bookId !== S.activeBook) { ui.wid = null; return null; }
    return w;
  }
  function hideDetail() { ui.wid = null; render(); }
  function exitDetail() { if (ui.wid) closeLayer(hideDetail); }
  function openDetail(id) { ui.wid = id; ui.wcur = new Date(); render(); pushLayer(hideDetail); }
  function viewWalletDetail(w) {
    const r = range('month', ui.wcur);
    const list = S.txs.filter((t) => (t.walletId === w.id || t.toWalletId === w.id) && t.ts >= r[0] && t.ts < r[1]).sort((a, b) => b.ts - a.ts);
    let i = 0; let o = 0;
    list.forEach((t) => { if (t.walletId !== w.id) return; if (t.type === 'in') i += t.amount; else if (t.type === 'out') o += t.amount; });
    const b = bal(w);
    return `<header class="top"><div class="row"><button class="ib" data-a="wback" aria-label="Kembali">${ic('back')}</button><div class="lbl">${esc(w.name)}</div><span class="sp"></span><button class="ib" data-a="walletedit" data-v="${w.id}" aria-label="Ubah dompet">${ic('pen')}</button></div>
      <div class="row"><button class="ib" data-a="wprev">${ic('left')}</button><div class="lbl">${label('month', ui.wcur)}</div><button class="ib" data-a="wnext">${ic('right')}</button></div><div style="height:8px"></div></header><main>
      <div class="card"><div class="between"><span class="mut">Saldo dompet</span>${w.counted === false ? '<span class="chip">Tidak masuk laporan</span>' : ''}</div><div class="big ${b < 0 ? 'out' : ''}">${M(b)}</div><div class="two"><div><span class="mut">Pemasukan</span><b class="in">${M(i)}</b></div><div><span class="mut">Pengeluaran</span><b class="out">${M(o)}</b></div></div></div>
      <div class="btns" style="margin:0 0 6px"><button class="btn" data-a="wadd" data-t="in" data-v="${w.id}">+ Pemasukan</button><button class="btn danger" data-a="wadd" data-t="out" data-v="${w.id}">− Pengeluaran</button><button class="btn ghost" data-a="wadd" data-t="transfer" data-v="${w.id}">Pindah Saldo</button></div>
      <div id="list">${listHtml(list, false, w.id)}</div></main>`;
  }
  function viewWallet() {
    const dw = ui.wtab === 'saldo' ? detailWallet() : null;
    if (dw) return viewWalletDetail(dw);
    let h = `<header class="top"><div class="row"><div class="lbl">Dompet</div><span class="sp"></span><button class="chip light" data-a="books">${esc(bookName())} ▾</button></div>${seg('wtab', [['saldo', 'Saldo'], ['tabungan', 'Tabungan'], ['tagihan', 'Tagihan'], ['utang', 'Utang']], ui.wtab)}</header><main>`;
    if (ui.wtab === 'saldo') {
      const ws = bookWallets();
      h += `<div class="card"><span class="mut">Total Saldo</span><div class="big" style="margin-bottom:0">${M(totalBalance())}</div></div>`;
      if (!ws.length) h += '<div class="empty">Belum ada dompet<small>Ketuk + untuk membuat dompet pertama (mis. Tunai, BCA, GoPay)</small></div>';
      ws.forEach((w) => {
        h += `<div class="row-i" data-a="wallet" data-v="${w.id}"><div class="ico">${(KINDS[w.kind] || KINDS.bank)[0]}</div><div class="grow"><div>${esc(w.name)}</div>${w.counted === false ? '<div class="mut sm">Tidak masuk laporan</div>' : ''}</div><b class="${bal(w) < 0 ? 'out' : ''}">${M(bal(w))}</b></div>`;
      });
    } else if (ui.wtab === 'tabungan') {
      const L = bookOf(S.savings);
      if (!L.length) h += '<div class="empty">Belum ada target tabungan<small>Ketuk + untuk membuat target</small></div>';
      L.forEach((s) => {
        const p = s.target > 0 ? Math.min(100, Math.round((s.saved / s.target) * 100)) : 0;
        h += `<div class="card" data-a="saving" data-v="${s.id}"><div class="between"><b>${esc(s.name)}</b><span class="mut">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div><div class="between sm"><span>${rp(s.saved)}</span><span class="mut">Target ${rp(s.target)}</span></div></div>`;
      });
    } else if (ui.wtab === 'tagihan') {
      const L = bookOf(S.bills).slice().sort((a, b) => (a.paid - b.paid) || a.due.localeCompare(b.due));
      if (!L.length) h += '<div class="empty">Belum ada tagihan<small>Catat tagihan rutin agar tidak lupa jatuh tempo</small></div>';
      const today = ymd(new Date());
      const soon = ymd(new Date(Date.now() + 3 * 86400000));
      L.forEach((b) => {
        let st = '<span class="mut">Belum dibayar</span>';
        if (b.paid) st = '<span class="in">Lunas</span>';
        else if (b.due < today) st = '<span class="out">Terlambat</span>';
        else if (b.due <= soon) st = '<span class="warn">Segera jatuh tempo</span>';
        h += `<div class="row-i" data-a="bill" data-v="${b.id}"><div class="ico">🧾</div><div class="grow"><div>${esc(b.name)}</div><div class="sm mut">Jatuh tempo ${fdate(b.due)}${b.repeat ? ' · tiap bulan' : ''}</div></div><div style="text-align:right"><b>${rp(b.amount)}</b><div class="sm">${st}</div></div></div>`;
      });
    } else {
      const L = bookOf(S.debts);
      const rem = (k) => L.filter((d) => d.kind === k).reduce((a, d) => a + Math.max(0, d.amount - d.paid), 0);
      h += `<div class="two" style="margin-bottom:12px"><div class="card" style="margin:0"><span class="mut sm">Utang saya</span><div><b class="out">${rp(rem('utang'))}</b></div></div><div class="card" style="margin:0"><span class="mut sm">Piutang</span><div><b class="in">${rp(rem('piutang'))}</b></div></div></div>`;
      if (!L.length) h += '<div class="empty">Belum ada utang/piutang<small>Ketuk + untuk mencatat</small></div>';
      L.forEach((d) => {
        const left = d.amount - d.paid;
        h += `<div class="row-i" data-a="debt" data-v="${d.id}"><div class="ico">${d.kind === 'utang' ? '📤' : '📥'}</div><div class="grow"><div>${esc(d.who)}</div><div class="sm mut">${d.kind === 'utang' ? 'Utang saya' : 'Piutang'}${d.due ? ' · tempo ' + fdate(d.due) : ''}</div></div><div style="text-align:right"><b>${left <= 0 ? '<span class="in">Lunas</span>' : rp(left)}</b><div class="sm mut">dari ${rp(d.amount)}</div></div></div>`;
      });
    }
    return h + '</main>';
  }

  /* ----- laporan ----- */
  const rmode = () => (ui.rtab === 'budget' ? 'month' : ui.rmode);
  function donut(items, total) {
    const C = 2 * Math.PI * 40; let off = 0;
    let s = '<svg viewBox="0 0 100 100" class="donut"><g transform="rotate(-90 50 50)">';
    items.forEach((it, i) => {
      const len = (C * it.v) / total;
      s += `<circle cx="50" cy="50" r="40" fill="none" stroke-width="16" stroke="${COLORS[i % COLORS.length]}" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}"/>`;
      off += len;
    });
    return s + '</g></svg>';
  }
  function viewReport() {
    const mode = rmode(); const r = range(mode, ui.rcur);
    let h = `<header class="top"><div class="row"><button class="ib" data-a="rprev">${ic('left')}</button><div class="lbl">${label(mode, ui.rcur)}</div><button class="ib" data-a="rnext">${ic('right')}</button><span class="sp"></span>`;
    if (ui.rtab !== 'budget') h += `<div class="mini">${[['month', 'Bulanan'], ['year', 'Tahunan']].map(([k, l]) => `<button class="${ui.rmode === k ? 'on' : ''}" data-a="set" data-k="rmode" data-v="${k}">${l}</button>`).join('')}</div>`;
    h += `</div>${seg('rtab', [['budget', 'Budget'], ['in', 'Pemasukan'], ['out', 'Pengeluaran']], ui.rtab)}</header><main>`;
    const inRange = bookTxs().filter((t) => counted(t) && t.ts >= r[0] && t.ts < r[1]);
    if (ui.rtab === 'budget') {
      const bs = bookOf(S.budgets);
      let tl = 0; let tu = 0; let rows = '';
      bs.forEach((b) => {
        const used = inRange.filter((t) => t.type === 'out' && t.cat === b.cat).reduce((a, t) => a + t.amount, 0);
        tl += b.limit; tu += used;
        const p = b.limit > 0 ? Math.min(100, Math.round((used / b.limit) * 100)) : 0;
        rows += `<div class="card" data-a="budget" data-v="${b.id}"><div class="between"><b>${catIcon('out', b.cat)} ${esc(b.cat)}</b><span class="${used > b.limit ? 'out' : 'mut'} sm">${used > b.limit ? 'Melebihi ' + rp(used - b.limit) : 'Sisa ' + rp(b.limit - used)}</span></div><div class="bar"><i class="${used > b.limit ? 'over' : ''}" style="width:${p}%"></i></div><div class="between sm"><span>${rp(used)}</span><span class="mut">dari ${rp(b.limit)}</span></div></div>`;
      });
      h += `<div class="card"><span class="mut">Sisa Budget</span><div class="big">${M(tl - tu)}</div><div class="two"><div><span class="mut">Terpakai</span><b class="out">${M(tu)}</b></div><div><span class="mut">Budget</span><b>${M(tl)}</b></div></div></div>`;
      h += bs.length ? rows : '<div class="empty">Belum ada budget<small>Atur batas pengeluaran per kategori, sisanya dihitung otomatis. Ketuk +</small></div>';
    } else {
      const list = inRange.filter((t) => t.type === ui.rtab);
      const total = list.reduce((a, t) => a + t.amount, 0);
      const map = {};
      list.forEach((t) => { const k = t.cat || 'Lainnya'; map[k] = map[k] || { v: 0, n: 0 }; map[k].v += t.amount; map[k].n++; });
      const items = Object.keys(map).map((k) => ({ k, v: map[k].v, n: map[k].n })).sort((a, b) => b.v - a.v);
      h += `<div class="card"><span class="mut">Total ${ui.rtab === 'in' ? 'Pemasukan' : 'Pengeluaran'}</span><div class="big" style="margin-bottom:0">${M(total)}</div></div>`;
      if (!items.length) {
        h += '<div class="empty">Belum ada transaksi<small>Pada periode ini</small></div>';
      } else {
        h += `<div class="card"><div class="dwrap">${donut(items, total)}<div class="leg">${items.slice(0, 6).map((it, i) => `<div><span><span class="dot" style="background:${COLORS[i % COLORS.length]}"></span>${esc(it.k)}</span><b>${Math.round((it.v / total) * 100)}%</b></div>`).join('')}</div></div></div>`;
        if (mode === 'year') {
          const mon = new Array(12).fill(0);
          list.forEach((t) => { mon[new Date(t.ts).getMonth()] += t.amount; });
          const mx = Math.max.apply(null, mon) || 1;
          h += `<div class="card"><div class="bars">${mon.map((v, i) => `<div><i style="height:${Math.max(2, Math.round((v / mx) * 85))}%"></i>${MONTHS[i][0]}</div>`).join('')}</div></div>`;
        }
        h += '<h4>Rincian per Kategori</h4>';
        items.forEach((it, i) => {
          h += `<div class="row-i" style="cursor:default"><div class="ico">${catIcon(ui.rtab, it.k)}</div><div class="grow"><div class="between"><span>${esc(it.k)}</span><b>${rp(it.v)}</b></div><div class="bar"><i style="width:${Math.round((it.v / total) * 100)}%;background:${COLORS[i % COLORS.length]}"></i></div><div class="mut sm">${it.n} trx · ${Math.round((it.v / total) * 100)}%</div></div></div>`;
        });
      }
    }
    return h + '</main>';
  }

  /* ----- pengaturan ----- */
  function viewSettings() {
    const books = S.books.map((b) => `<div class="row-i" data-a="bookedit" data-v="${b.id}"><div class="ico">📒</div><div class="grow">${esc(b.name)}${b.id === S.activeBook ? '<span class="badge">Aktif</span>' : ''}</div>${ic('right')}</div>`).join('');
    const catRow = (t, icn, l) => `<div class="row-i" data-a="catmanage" data-v="${t}"><div class="ico">${icn}</div><div class="grow">${l}</div>${ic('right')}</div>`;
    const dataRow = (a, icn, l, s) => `<div class="row-i" data-a="${a}"><div class="ico">${icn}</div><div class="grow"><div>${l}</div><div class="mut sm">${s}</div></div>${ic('right')}</div>`;
    const au = getAuth();
    const acct = au
      ? `<h4>Akun</h4><div class="card"><div class="mut sm">Masuk sebagai</div><b>${esc(au.email)}</b><div class="mut sm" style="margin-top:4px">${ui.syncMsg ? '<span class="out">' + esc(ui.syncMsg) + '</span>' : au.last ? 'Terakhir sinkron ' + hm(au.last) : 'Belum sinkron'}</div></div><div class="btns" style="margin-top:0"><button class="btn" data-a="syncnow">Sinkronkan sekarang</button><button class="btn danger" data-a="logout">Keluar</button></div>`
      : `<h4>Akun</h4><button class="btn full" data-a="login">Masuk dengan email</button><p class="mut sm" style="margin:8px 4px">Masuk dengan email yang sama di semua HP supaya saldo dan catatannya selalu sama.</p><button class="btn ghost full" data-a="cloudcfg">Atur koneksi cloud</button>`;
    return `<header class="top"><div class="row"><div class="lbl">Pengaturan</div></div><div style="height:10px"></div></header><main>
      <h4>Buku</h4>${books}<button class="btn ghost full" data-a="bookadd">+ Buku baru</button>
      <h4>Kategori</h4>${catRow('out', '📤', 'Kategori pengeluaran')}${catRow('in', '📥', 'Kategori pemasukan')}
      <h4>Data</h4>${dataRow('backup', '💾', 'Cadangkan data', 'Bagikan atau salin cadangan ke tempat aman')}${dataRow('restore', '♻️', 'Pulihkan data', 'Tempel cadangan untuk mengembalikan data')}${dataRow('wipe', '🗑️', 'Hapus semua data', 'Mengosongkan aplikasi ini')}
      <h4>Tentang</h4><p class="mut sm" style="margin:0 4px">Kantongku v1.0. Semua data tersimpan di HP ini (offline). Jika aplikasi dihapus, data ikut hilang, jadi cadangkan secara berkala.</p>${acct}</main>`;
  }

  /* ---------- form transaksi ---------- */
  function openTx(t, preset) {
    const ws = bookWallets();
    F = t
      ? { id: t.id, type: t.type, amount: String(t.amount), walletId: t.walletId || '', toWalletId: t.toWalletId || '', cat: t.cat || '', note: t.note || '', ts: t.ts }
      : { id: null, type: 'out', amount: '', walletId: (wal(S.lastWallet) && wal(S.lastWallet).bookId === S.activeBook ? S.lastWallet : (ws[0] && ws[0].id)) || '', toWalletId: '', cat: '', note: '', ts: Date.now() };
    if (!t && preset) { if (preset.type) F.type = preset.type; if (preset.walletId) F.walletId = preset.walletId; }
    $('#overlay').className = 'open';
    paintForm();
    pushLayer(hideForm);
  }
  function hideForm() { $('#overlay').className = ''; $('#overlay').innerHTML = ''; F = null; }
  function closeForm() { closeLayer(hideForm); }
  function formHtml() {
    const isT = F.type === 'transfer';
    const ws = bookWallets();
    const wopt = (sel, none) => `<option value="">${none}</option>` + ws.map((w) => `<option value="${w.id}"${w.id === sel ? ' selected' : ''}>${esc(w.name)}</option>`).join('');
    const tabs = [['out', 'Pengeluaran'], ['in', 'Pemasukan'], ['transfer', 'Pindah Saldo']]
      .map(([k, l]) => `<button class="tab${F.type === k ? ' on ' + k : ''}" data-a="ftype" data-v="${k}">${l}</button>`).join('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', 'del']
      .map((k) => `<button data-a="key" data-v="${k}">${k === 'del' ? ic('del') : k}</button>`).join('');
    return `<div class="formwrap"><header class="top"><div class="row"><button class="ib" data-a="formclose">${ic('back')}</button><div class="lbl">${F.id ? 'Ubah Transaksi' : 'Catat Transaksi'}</div></div><div class="tabs">${tabs}</div></header>
      <div class="fbody">
        <div class="amount ${F.type === 'out' ? 'out' : F.type === 'in' ? 'in' : ''}" id="amt">${rp(+F.amount || 0)}</div>
        <div class="dtrow"><input type="datetime-local" id="f-ts" value="${dtLocal(F.ts)}"></div>
        ${isT
          ? `${fld('Dari dompet', `<select id="f-w">${wopt(F.walletId, 'Pilih dompet')}</select>`)}${fld('Ke dompet', `<select id="f-w2">${wopt(F.toWalletId, 'Pilih dompet')}</select>`)}`
          : `<select id="f-w">${wopt(F.walletId, 'Tanpa dompet')}</select><div class="cats">${S.cats[F.type].map(([n, i]) => `<button class="cat${F.cat === n ? ' on' : ''}" data-a="cat" data-v="${esc(n)}"><span>${i}</span>${esc(n)}</button>`).join('')}</div>`}
        <input id="f-note" placeholder="Tambah catatan" value="${esc(F.note)}" style="margin-top:8px">
      </div>
      <div class="pad">${keys}</div>
      <div class="save"><button class="btn full" data-a="txsave">Simpan</button></div></div>`;
  }
  function paintForm() { $('#overlay').innerHTML = formHtml(); }
  function txSave() {
    const amt = +F.amount;
    if (!amt) return toast('Masukkan jumlah dulu');
    if (F.type === 'transfer') {
      if (!F.walletId || !F.toWalletId) return toast('Pilih dompet asal dan tujuan');
      if (F.walletId === F.toWalletId) return toast('Dompet asal dan tujuan sama');
    } else if (!F.cat) return toast('Pilih kategori');
    if ((F.type === 'out' || F.type === 'transfer') && F.walletId) {
      const w = wal(F.walletId);
      if (w && w.canNeg === false && bal(w, F.id) < amt) return toast('Saldo ' + w.name + ' tidak cukup');
    }
    const obj = { id: F.id || uid(), bookId: S.activeBook, type: F.type, amount: amt, walletId: F.walletId || null, toWalletId: F.type === 'transfer' ? F.toWalletId : null, cat: F.type === 'transfer' ? '' : F.cat, note: F.note.trim(), ts: F.ts };
    const i = S.txs.findIndex((t) => t.id === obj.id);
    if (i >= 0) S.txs[i] = obj; else S.txs.push(obj);
    if (obj.walletId) S.lastWallet = obj.walletId;
    persist(); closeForm(); render(true); toast('Tersimpan');
  }
  function txSheet(id) {
    const t = byId(S.txs, id); if (!t) return;
    const isT = t.type === 'transfer';
    openSheet(`<h3>${isT ? 'Pindah Saldo' : esc(t.cat)}</h3><div class="big ${t.type === 'in' ? 'in' : t.type === 'out' ? 'out' : ''}">${rp(t.amount)}</div><div class="mut sm">${dayLabel(t.ts)}, ${hm(t.ts)}${t.note ? '<br>' + esc(t.note) : ''}</div><div class="btns"><button class="btn" data-a="txedit" data-v="${id}">Ubah</button><button class="btn danger" data-a="txdel" data-v="${id}">Hapus</button></div>`);
  }

  /* ---------- dompet ---------- */
  function walletForm(id) {
    const w = id ? wal(id) : { name: '', kind: 'bank', initial: 0, counted: true, canNeg: true, note: '' };
    openSheet(`<h3>${id ? 'Ubah Dompet' : 'Dompet Baru'}</h3>
      ${fld('Nama dompet', `<input id="w-name" placeholder="Uang Tunai, BCA, GoPay, Kartu Kredit" value="${esc(w.name)}">`)}
      ${fld('Jenis', `<select id="w-kind">${Object.keys(KINDS).map((k) => `<option value="${k}"${w.kind === k ? ' selected' : ''}>${KINDS[k][0]} ${KINDS[k][1]}</option>`).join('')}</select>`)}
      ${fld('Saldo awal (opsional)', `<input id="w-init" inputmode="numeric" placeholder="0" value="${w.initial || ''}">`)}
      <label class="opt"><input type="radio" name="wc" value="1"${w.counted !== false ? ' checked' : ''}><div><b>Tercatat di Arus Kas</b><small>Transaksi dihitung dalam laporan. Cocok untuk operasional harian.</small></div></label>
      <label class="opt"><input type="radio" name="wc" value="0"${w.counted === false ? ' checked' : ''}><div><b>Tidak Tercatat di Arus Kas</b><small>Transaksi diabaikan dalam laporan. Cocok untuk aset, investasi, atau dana yang hanya dipantau.</small></div></label>
      <label class="opt"><div><b>Saldo bisa minus</b><small>Saldo dompet ini boleh di bawah nol</small></div><input type="checkbox" id="w-neg"${w.canNeg !== false ? ' checked' : ''}></label>
      ${fld('Catatan (opsional)', `<input id="w-note" value="${esc(w.note || '')}">`)}
      <div class="btns"><button class="btn" data-a="walletsave" data-v="${id || ''}">Simpan</button>${id ? `<button class="btn danger" data-a="walletdel" data-v="${id}">Hapus</button>` : ''}</div>`);
  }
  function walletSave(id) {
    const name = $('#w-name').value.trim();
    if (!name) return toast('Nama dompet wajib diisi');
    const d = { name, kind: $('#w-kind').value, initial: num($('#w-init').value), counted: document.querySelector('input[name=wc]:checked').value === '1', canNeg: $('#w-neg').checked, note: $('#w-note').value.trim() };
    if (id) Object.assign(wal(id), d); else S.wallets.push(Object.assign({ id: uid(), bookId: S.activeBook }, d));
    persist(); closeSheet(); render(true); toast('Dompet tersimpan');
  }
  function walletDel(id) {
    if (!confirm('Hapus dompet ini? Transfer terkait ikut dihapus, transaksi lain tetap ada tanpa dompet.')) return;
    S.txs = S.txs.filter((t) => t.type !== 'transfer' || (t.walletId !== id && t.toWalletId !== id));
    S.txs.forEach((t) => { if (t.walletId === id) t.walletId = null; });
    S.wallets = S.wallets.filter((w) => w.id !== id);
    persist(); closeSheet();
    if (ui.wid === id) closeLayer(hideDetail); else render(true);
  }

  /* ---------- tabungan ---------- */
  function savingForm(id) {
    const s = id ? byId(S.savings, id) : { name: '', target: 0, saved: 0 };
    openSheet(`<h3>${id ? 'Ubah Target' : 'Target Tabungan Baru'}</h3>${fld('Nama target', `<input id="s-name" placeholder="Dana darurat, Liburan, Laptop" value="${esc(s.name)}">`)}${fld('Target (Rp)', `<input id="s-target" inputmode="numeric" value="${s.target || ''}">`)}${fld('Sudah terkumpul (Rp)', `<input id="s-saved" inputmode="numeric" placeholder="0" value="${s.saved || ''}">`)}<div class="btns"><button class="btn" data-a="savingsave" data-v="${id || ''}">Simpan</button></div>`);
  }
  function savingSave(id) {
    const name = $('#s-name').value.trim(); const target = num($('#s-target').value);
    if (!name) return toast('Nama target wajib diisi');
    if (!target) return toast('Isi target tabungan');
    const d = { name, target, saved: num($('#s-saved').value) };
    if (id) Object.assign(byId(S.savings, id), d); else S.savings.push(Object.assign({ id: uid(), bookId: S.activeBook }, d));
    persist(); closeSheet(); render(true);
  }
  function savingSheet(id) {
    const s = byId(S.savings, id); if (!s) return;
    const p = s.target > 0 ? Math.min(100, Math.round((s.saved / s.target) * 100)) : 0;
    openSheet(`<h3>${esc(s.name)}</h3><div class="bar"><i style="width:${p}%"></i></div><div class="between"><b>${rp(s.saved)}</b><span class="mut">Target ${rp(s.target)} (${p}%)</span></div>${fld('Jumlah', '<input id="s-amt" inputmode="numeric" placeholder="0">')}<div class="btns"><button class="btn" data-a="savingdep" data-v="${id}">Setor</button><button class="btn ghost" data-a="savingwd" data-v="${id}">Tarik</button></div><div class="btns"><button class="btn ghost" data-a="savingedit" data-v="${id}">Ubah</button><button class="btn danger" data-a="savingdel" data-v="${id}">Hapus</button></div>`);
  }
  function savingMove(id, sign) {
    const s = byId(S.savings, id); const a = num($('#s-amt').value);
    if (!a) return toast('Isi jumlah dulu');
    if (sign < 0 && a > s.saved) return toast('Melebihi saldo tabungan');
    s.saved += sign * a; persist(); closeSheet(); render(true); toast(sign > 0 ? 'Setoran dicatat' : 'Penarikan dicatat');
  }

  /* ---------- tagihan ---------- */
  function billForm(id) {
    const b = id ? byId(S.bills, id) : { name: '', amount: 0, due: ymd(new Date()), repeat: true };
    openSheet(`<h3>${id ? 'Ubah Tagihan' : 'Tagihan Baru'}</h3>${fld('Nama tagihan', `<input id="b-name" placeholder="Listrik, Internet, Cicilan" value="${esc(b.name)}">`)}${fld('Jumlah (Rp)', `<input id="b-amt" inputmode="numeric" value="${b.amount || ''}">`)}${fld('Jatuh tempo', `<input type="date" id="b-due" value="${b.due}">`)}<label class="opt"><div><b>Ulangi tiap bulan</b><small>Setelah dibayar, jatuh tempo maju satu bulan</small></div><input type="checkbox" id="b-rep"${b.repeat ? ' checked' : ''}></label><div class="btns"><button class="btn" data-a="billsave" data-v="${id || ''}">Simpan</button></div>`);
  }
  function billSave(id) {
    const name = $('#b-name').value.trim(); const amount = num($('#b-amt').value); const due = $('#b-due').value;
    if (!name) return toast('Nama tagihan wajib diisi');
    if (!amount) return toast('Isi jumlah tagihan');
    if (!due) return toast('Pilih tanggal jatuh tempo');
    const d = { name, amount, due, repeat: $('#b-rep').checked };
    if (id) Object.assign(byId(S.bills, id), d); else S.bills.push(Object.assign({ id: uid(), bookId: S.activeBook, paid: false }, d));
    persist(); closeSheet(); render(true);
  }
  function walletSelect(idn, none) {
    return `<select id="${idn}"><option value="">${none}</option>${bookWallets().map((w) => `<option value="${w.id}">${esc(w.name)}</option>`).join('')}</select>`;
  }
  function billSheet(id) {
    const b = byId(S.bills, id); if (!b) return;
    openSheet(`<h3>${esc(b.name)}</h3><div class="big">${rp(b.amount)}</div><div class="mut sm">Jatuh tempo ${fdate(b.due)}${b.repeat ? ' · tiap bulan' : ''} · ${b.paid ? 'Lunas' : 'Belum dibayar'}</div>
      ${b.paid ? `<div class="btns"><button class="btn ghost" data-a="billunpaid" data-v="${id}">Tandai belum lunas</button></div>` : `${fld('Bayar dari dompet', walletSelect('b-w', 'Tanpa dompet'))}<div class="btns"><button class="btn" data-a="billpay" data-v="${id}">Bayar &amp; catat pengeluaran</button><button class="btn ghost" data-a="billmark" data-v="${id}">Tandai lunas saja</button></div>`}
      <div class="btns"><button class="btn ghost" data-a="billedit" data-v="${id}">Ubah</button><button class="btn danger" data-a="billdel" data-v="${id}">Hapus</button></div>`);
  }
  function billDone(b) { if (b.repeat) { b.due = addMonth(b.due); b.paid = false; } else b.paid = true; }
  function billPay(id) {
    const b = byId(S.bills, id); const wid = $('#b-w').value;
    if (wid) { const w = wal(wid); if (w.canNeg === false && bal(w) < b.amount) return toast('Saldo ' + w.name + ' tidak cukup'); }
    S.txs.push({ id: uid(), bookId: S.activeBook, type: 'out', amount: b.amount, walletId: wid || null, toWalletId: null, cat: 'Tagihan', note: b.name, ts: Date.now() });
    billDone(b); persist(); closeSheet(); render(true); toast('Tagihan dibayar & tercatat');
  }

  /* ---------- utang ---------- */
  function debtForm(id) {
    const d = id ? byId(S.debts, id) : { kind: 'utang', who: '', amount: 0, paid: 0, due: '', note: '' };
    openSheet(`<h3>${id ? 'Ubah' : 'Catat'} Utang/Piutang</h3>${fld('Jenis', `<select id="d-kind"><option value="utang"${d.kind === 'utang' ? ' selected' : ''}>Utang saya (saya berutang)</option><option value="piutang"${d.kind === 'piutang' ? ' selected' : ''}>Piutang (orang berutang ke saya)</option></select>`)}${fld('Nama orang/pihak', `<input id="d-who" value="${esc(d.who)}">`)}${fld('Jumlah (Rp)', `<input id="d-amt" inputmode="numeric" value="${d.amount || ''}">`)}${fld('Jatuh tempo (opsional)', `<input type="date" id="d-due" value="${d.due || ''}">`)}<div class="btns"><button class="btn" data-a="debtsave" data-v="${id || ''}">Simpan</button></div>`);
  }
  function debtSave(id) {
    const who = $('#d-who').value.trim(); const amount = num($('#d-amt').value);
    if (!who) return toast('Isi nama pihak');
    if (!amount) return toast('Isi jumlah');
    const d = { kind: $('#d-kind').value, who, amount, due: $('#d-due').value };
    if (id) Object.assign(byId(S.debts, id), d); else S.debts.push(Object.assign({ id: uid(), bookId: S.activeBook, paid: 0 }, d));
    persist(); closeSheet(); render(true);
  }
  function debtSheet(id) {
    const d = byId(S.debts, id); if (!d) return;
    const left = d.amount - d.paid;
    openSheet(`<h3>${d.kind === 'utang' ? 'Utang ke' : 'Piutang dari'} ${esc(d.who)}</h3><div class="big">${left <= 0 ? '<span class="in">Lunas</span>' : rp(left)}</div><div class="mut sm">Total ${rp(d.amount)} · terbayar ${rp(d.paid)}${d.due ? ' · tempo ' + fdate(d.due) : ''}</div>
      ${left > 0 ? `${fld(d.kind === 'utang' ? 'Jumlah dibayar' : 'Jumlah diterima', `<input id="d-pay" inputmode="numeric" placeholder="${left}">`)}${fld('Catat ke dompet (opsional)', walletSelect('d-w', 'Jangan catat ke dompet'))}<div class="btns"><button class="btn" data-a="debtpay" data-v="${id}">Simpan pembayaran</button></div>` : ''}
      <div class="btns"><button class="btn ghost" data-a="debtedit" data-v="${id}">Ubah</button><button class="btn danger" data-a="debtdel" data-v="${id}">Hapus</button></div>`);
  }
  function debtPay(id) {
    const d = byId(S.debts, id); const left = d.amount - d.paid;
    const a = Math.min(num($('#d-pay').value) || 0, left);
    if (!a) return toast('Isi jumlah dulu');
    const wid = $('#d-w').value;
    if (wid && d.kind === 'utang') { const w = wal(wid); if (w.canNeg === false && bal(w) < a) return toast('Saldo ' + w.name + ' tidak cukup'); }
    d.paid += a;
    if (wid) S.txs.push({ id: uid(), bookId: S.activeBook, type: d.kind === 'utang' ? 'out' : 'in', amount: a, walletId: wid, toWalletId: null, cat: 'Lainnya', note: (d.kind === 'utang' ? 'Bayar utang: ' : 'Terima piutang: ') + d.who, ts: Date.now() });
    persist(); closeSheet(); render(true); toast('Pembayaran dicatat');
  }

  /* ---------- budget ---------- */
  function budgetForm(id) {
    const b = id ? byId(S.budgets, id) : null;
    const used = bookOf(S.budgets).map((x) => x.cat);
    const opts = S.cats.out.filter(([n]) => (b && b.cat === n) || used.indexOf(n) < 0);
    if (!b && !opts.length) return toast('Semua kategori sudah punya budget');
    openSheet(`<h3>${id ? 'Ubah Budget' : 'Budget Baru'}</h3>${fld('Kategori pengeluaran', `<select id="g-cat"${b ? ' disabled' : ''}>${opts.map(([n, i]) => `<option value="${esc(n)}"${b && b.cat === n ? ' selected' : ''}>${i} ${esc(n)}</option>`).join('')}</select>`)}${fld('Batas per bulan (Rp)', `<input id="g-lim" inputmode="numeric" value="${b ? b.limit : ''}">`)}<div class="btns"><button class="btn" data-a="budgetsave" data-v="${id || ''}">Simpan</button>${id ? `<button class="btn danger" data-a="budgetdel" data-v="${id}">Hapus</button>` : ''}</div>`);
  }
  function budgetSave(id) {
    const limit = num($('#g-lim').value);
    if (!limit) return toast('Isi batas budget');
    if (id) byId(S.budgets, id).limit = limit; else S.budgets.push({ id: uid(), bookId: S.activeBook, cat: $('#g-cat').value, limit });
    persist(); closeSheet(); render(true);
  }

  /* ---------- buku & kategori ---------- */
  function booksSheet() {
    openSheet(`<h3>Pilih Buku</h3>${S.books.map((b) => `<div class="row-i" data-a="bookpick" data-v="${b.id}"><div class="ico">📒</div><div class="grow">${esc(b.name)}</div>${b.id === S.activeBook ? '<span class="badge">Aktif</span>' : ''}</div>`).join('')}<div class="btns"><button class="btn ghost" data-a="bookadd">+ Buku baru</button></div>`);
  }
  function bookAddSheet() {
    openSheet(`<h3>Buku Baru</h3>${fld('Nama buku', '<input id="bk-name" placeholder="Usaha, Rumah Tangga, Liburan">')}<div class="btns"><button class="btn" data-a="bookcreate">Buat</button></div>`);
  }
  function bookSheet(id) {
    const b = byId(S.books, id);
    openSheet(`<h3>Buku</h3>${fld('Nama buku', `<input id="bk-name" value="${esc(b.name)}">`)}<div class="btns"><button class="btn" data-a="booksave" data-v="${id}">Simpan nama</button>${id !== S.activeBook ? `<button class="btn ghost" data-a="bookpick" data-v="${id}">Jadikan aktif</button>` : ''}${S.books.length > 1 ? `<button class="btn danger" data-a="bookdel" data-v="${id}">Hapus</button>` : ''}</div>`);
  }
  function catSheet(type) {
    const list = S.cats[type];
    openSheet(`<h3>Kategori ${type === 'out' ? 'Pengeluaran' : 'Pemasukan'}</h3>${list.map(([n, i]) => `<div class="row-i" style="cursor:default"><div class="ico">${i}</div><div class="grow">${esc(n)}</div><button class="ib dark" data-a="catdel" data-t="${type}" data-v="${esc(n)}" aria-label="Hapus">${ic('close')}</button></div>`).join('')}
      <div class="fld"><label>Tambah kategori</label><div class="between"><input id="c-emoji" value="🏷️" style="width:64px;text-align:center"><input id="c-name" placeholder="Nama kategori"></div></div><div class="btns"><button class="btn" data-a="catadd" data-v="${type}">Tambah</button></div>`);
  }

  /* ---------- backup ---------- */
  function copyBackup() {
    const json = JSON.stringify(S);
    const fallback = () => { const ta = $('#bk'); if (ta) { ta.select(); try { document.execCommand('copy'); toast('Cadangan disalin'); } catch (e) { toast('Salin manual dari kotak teks'); } } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(() => toast('Cadangan disalin'), fallback); else fallback();
  }
  function backupSheet() {
    openSheet(`<h3>Cadangkan Data</h3><p class="mut sm">Bagikan ke chat/Drive/email, atau salin lalu simpan di tempat aman.</p><textarea id="bk" readonly rows="5">${esc(JSON.stringify(S))}</textarea><div class="btns"><button class="btn" data-a="bkshare">Bagikan</button><button class="btn ghost" data-a="bkcopy">Salin</button></div>`);
  }
  function restoreSheet() {
    openSheet('<h3>Pulihkan Data</h3><p class="mut sm">Tempel teks cadangan di sini. Data yang ada sekarang akan diganti.</p><textarea id="rs" rows="6" placeholder="Tempel cadangan..."></textarea><div class="btns"><button class="btn" data-a="restoreok">Pulihkan</button></div>');
  }
  function restoreOk() {
    let d;
    try { d = JSON.parse($('#rs').value); } catch (e) { return toast('Teks cadangan tidak valid'); }
    if (!d || !Array.isArray(d.books) || !d.books.length || !Array.isArray(d.txs)) return toast('Format cadangan tidak dikenali');
    if (!confirm('Ganti semua data sekarang dengan cadangan ini?')) return;
    replaceAll(d); persist(); closeSheet(); render(); toast('Data dipulihkan');
  }

  /* ---------- akun (login email) ---------- */
  function cloudCfgSheet() {
    openSheet(`<h3>Koneksi Cloud</h3><p class="mut sm">Tempel isi <b>firebaseConfig</b> dari Firebase Console (Project settings &gt; Your apps). Yang dibaca hanya apiKey dan projectId.</p><textarea id="cc-text" rows="7" placeholder='const firebaseConfig = { apiKey: "...", projectId: "...", ... };'></textarea><div class="btns"><button class="btn" data-a="cloudsave">Simpan</button></div>`);
  }
  function cloudSave() {
    const t = $('#cc-text').value;
    const k = /["']?apiKey["']?\s*[:=]\s*["']([^"']+)["']/.exec(t);
    const p = /["']?projectId["']?\s*[:=]\s*["']([^"']+)["']/.exec(t);
    if (!k || !p) return toast('apiKey/projectId tidak ditemukan. Tempel seluruh isi firebaseConfig');
    try { localStorage.setItem(CKEY, JSON.stringify({ apiKey: k[1], projectId: p[1] })); } catch (e) { return toast('Gagal menyimpan'); }
    toast('Koneksi cloud tersimpan');
    closeSheet(); loginSheet();
  }
  function loginSheet() {
    const c = cfg();
    if (!c.apiKey || !c.projectId) { cloudCfgSheet(); return; }
    openSheet(`<h3>Masuk dengan Email</h3><p class="mut sm">Pakai email dan password yang sama di semua HP. Tanpa kode OTP atau verifikasi email.</p>${fld('Email', '<input id="l-email" type="email" autocomplete="email" autocapitalize="none" placeholder="nama@email.com">')}${fld('Password (minimal 6 karakter)', '<input id="l-pass" type="password" autocomplete="current-password">')}<div class="btns"><button class="btn" data-a="dologin">Masuk</button><button class="btn ghost" data-a="dosignup">Daftar akun baru</button></div><p class="mut sm">Data di HP ini akan digabung dengan data akun.</p>`);
  }
  async function doAuth(mode) {
    const email = $('#l-email').value.trim(); const pass = $('#l-pass').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Format email tidak valid');
    if (pass.length < 6) return toast('Password minimal 6 karakter');
    toast('Memproses...');
    try { await authCall(mode, email, pass); } catch (e) { return toast(authMsg(e)); }
    const a = getAuth();
    const has = S.wallets.length || S.txs.length || S.savings.length || S.bills.length || S.debts.length;
    let last = '';
    try { last = localStorage.getItem(UKEY); } catch (e) { /* abaikan */ }
    if (has && last !== a.uid && !confirm('Data yang ada di HP ini akan digabung dengan data akun ini. Lanjutkan?')) { setAuth(null); return toast('Dibatalkan'); }
    try { localStorage.setItem(UKEY, a.uid); } catch (e) { /* abaikan */ }
    closeSheet(); render(true);
    return sync(true);
  }

  /* ---------- aksi ---------- */
  function fab() {
    if (ui.tab === 'wallet') ({ saldo: walletForm, tabungan: savingForm, tagihan: billForm, utang: debtForm })[ui.wtab]();
    else if (ui.tab === 'report' && ui.rtab === 'budget') budgetForm();
    else openTx();
  }
  function act(a, v, d) {
    switch (a) {
      case 'tab': exitDetail(); ui.tab = v; ui.searching = false; render(); break;
      case 'set': ui[d.k] = v; render(true); break;
      case 'prev': ui.cur = shift(ui.period, ui.cur, -1); render(true); break;
      case 'next': ui.cur = shift(ui.period, ui.cur, 1); render(true); break;
      case 'rprev': ui.rcur = shift(rmode(), ui.rcur, -1); render(true); break;
      case 'rnext': ui.rcur = shift(rmode(), ui.rcur, 1); render(true); break;
      case 'jump': openSheet(`<h3>Pilih Tanggal</h3>${fld('Tanggal', `<input type="date" id="j-date" value="${ymd(ui.cur)}">`)}<div class="btns"><button class="btn" data-a="jumpgo">Tampilkan</button><button class="btn ghost" data-a="jumptoday">Hari ini</button></div>`); break;
      case 'jumpgo': { const val = $('#j-date').value; if (val) ui.cur = parseYmd(val); closeSheet(); render(true); break; }
      case 'jumptoday': ui.cur = new Date(); closeSheet(); render(true); break;
      case 'search': ui.searching = !ui.searching; ui.q = ''; render(); if (ui.searching) setTimeout(() => { const q = $('#q'); if (q) q.focus(); }, 60); break;
      case 'hide': S.hide = !S.hide; persist(); render(true); break;
      case 'fab': fab(); break;
      case 'books': booksSheet(); break;
      case 'bookpick': S.activeBook = v; persist(); closeSheet(); render(); break;
      case 'bookadd': bookAddSheet(); break;
      case 'bookcreate': { const n = $('#bk-name').value.trim(); if (!n) return toast('Isi nama buku'); const id = uid(); S.books.push({ id, name: n }); S.activeBook = id; persist(); closeSheet(); render(); break; }
      case 'bookedit': bookSheet(v); break;
      case 'booksave': { const n = $('#bk-name').value.trim(); if (!n) return toast('Isi nama buku'); byId(S.books, v).name = n; persist(); closeSheet(); render(true); break; }
      case 'bookdel':
        if (!confirm('Hapus buku ini beserta seluruh dompet, transaksi, dan datanya?')) break;
        ['wallets', 'txs', 'budgets', 'savings', 'bills', 'debts'].forEach((k) => { S[k] = S[k].filter((x) => x.bookId !== v); });
        S.books = S.books.filter((b) => b.id !== v);
        if (S.activeBook === v) S.activeBook = S.books[0].id;
        persist(); closeSheet(); render(true); break;
      case 'tx': txSheet(v); break;
      case 'txedit': { const t = byId(S.txs, v); closeSheet(); openTx(t); break; }
      case 'txdel': if (confirm('Hapus transaksi ini?')) { S.txs = S.txs.filter((t) => t.id !== v); persist(); closeSheet(); render(true); } break;
      case 'formclose': closeForm(); break;
      case 'ftype': F.type = v; if (!S.cats[v] || !S.cats[v].some((c) => c[0] === F.cat)) F.cat = ''; paintForm(); break;
      case 'cat': F.cat = v; paintForm(); break;
      case 'key':
        if (v === 'del') F.amount = F.amount.slice(0, -1);
        else F.amount = (F.amount + v).replace(/^0+/, '').slice(0, 12);
        $('#amt').textContent = rp(+F.amount || 0); break;
      case 'txsave': txSave(); break;
      case 'wallet': openDetail(v); break;
      case 'walletedit': walletForm(v); break;
      case 'wback': closeLayer(hideDetail); break;
      case 'wprev': ui.wcur = shift('month', ui.wcur, -1); render(true); break;
      case 'wnext': ui.wcur = shift('month', ui.wcur, 1); render(true); break;
      case 'wadd': openTx(null, { type: d.t, walletId: v }); break;
      case 'walletsave': walletSave(v); break;
      case 'walletdel': walletDel(v); break;
      case 'saving': savingSheet(v); break;
      case 'savingedit': closeSheet(); savingForm(v); break;
      case 'savingsave': savingSave(v); break;
      case 'savingdep': savingMove(v, 1); break;
      case 'savingwd': savingMove(v, -1); break;
      case 'savingdel': if (confirm('Hapus target tabungan ini?')) { S.savings = S.savings.filter((x) => x.id !== v); persist(); closeSheet(); render(true); } break;
      case 'bill': billSheet(v); break;
      case 'billedit': closeSheet(); billForm(v); break;
      case 'billsave': billSave(v); break;
      case 'billpay': billPay(v); break;
      case 'billmark': billDone(byId(S.bills, v)); persist(); closeSheet(); render(true); break;
      case 'billunpaid': byId(S.bills, v).paid = false; persist(); closeSheet(); render(true); break;
      case 'billdel': if (confirm('Hapus tagihan ini?')) { S.bills = S.bills.filter((x) => x.id !== v); persist(); closeSheet(); render(true); } break;
      case 'debt': debtSheet(v); break;
      case 'debtedit': closeSheet(); debtForm(v); break;
      case 'debtsave': debtSave(v); break;
      case 'debtpay': debtPay(v); break;
      case 'debtdel': if (confirm('Hapus catatan ini?')) { S.debts = S.debts.filter((x) => x.id !== v); persist(); closeSheet(); render(true); } break;
      case 'budget': budgetForm(v); break;
      case 'budgetsave': budgetSave(v); break;
      case 'budgetdel': S.budgets = S.budgets.filter((x) => x.id !== v); persist(); closeSheet(); render(true); break;
      case 'catmanage': catSheet(v); break;
      case 'catadd': { const n = $('#c-name').value.trim(); if (!n) return toast('Isi nama kategori'); if (S.cats[v].some((c) => c[0].toLowerCase() === n.toLowerCase())) return toast('Kategori sudah ada'); S.cats[v].push([n, $('#c-emoji').value.trim() || '🏷️']); persist(); catSheet(v); break; }
      case 'catdel': if (S.cats[d.t].length <= 1) { toast('Minimal satu kategori'); break; } S.cats[d.t] = S.cats[d.t].filter((c) => c[0] !== v); persist(); catSheet(d.t); break;
      case 'backup': backupSheet(); break;
      case 'bkcopy': copyBackup(); break;
      case 'bkshare': {
        const P = window.Capacitor && window.Capacitor.Plugins;
        if (P && P.Share) P.Share.share({ title: 'Cadangan Kantongku', text: JSON.stringify(S), dialogTitle: 'Simpan cadangan' }).catch(copyBackup); else copyBackup();
        break;
      }
      case 'restore': restoreSheet(); break;
      case 'restoreok': restoreOk(); break;
      case 'wipe': if (confirm('Hapus SEMUA data di aplikasi ini? ' + (getAuth() ? 'Data di akun cloud juga akan terhapus. ' : '') + 'Tindakan ini tidak bisa dibatalkan.') && confirm('Yakin? Pastikan sudah punya cadangan.')) { replaceAll(defaults()); persist(); render(); toast('Data dikosongkan'); } break;
      case 'login': loginSheet(); break;
      case 'dologin': doAuth('in'); break;
      case 'dosignup': doAuth('up'); break;
      case 'cloudcfg': cloudCfgSheet(); break;
      case 'cloudsave': cloudSave(); break;
      case 'syncnow': if (!getAuth()) toast('Belum masuk'); else sync(true); break;
      case 'logout': if (confirm('Keluar dari akun? Data di HP ini tetap ada.')) { setAuth(null); ui.syncMsg = ''; render(true); } break;
      case 'sheetclose': closeSheet(); break;
      default: break;
    }
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-a]');
    if (el) act(el.dataset.a, el.dataset.v, el.dataset);
  });
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'q') { ui.q = t.value; $('#list').innerHTML = listHtml(searchList(), true); }
    else if (t.id === 'f-note' && F) F.note = t.value;
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (!F) return;
    if (t.id === 'f-ts') { const v = new Date(t.value).getTime(); if (!isNaN(v)) F.ts = v; }
    else if (t.id === 'f-w') F.walletId = t.value;
    else if (t.id === 'f-w2') F.toWalletId = t.value;
  });

  document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleSync(); });
  window.addEventListener('online', scheduleSync);
  setInterval(() => { if (!document.hidden) scheduleSync(); }, 120000);

  stamp(); saveLocal();
  render();
  if (getAuth()) setTimeout(() => { sync(); }, 800);
})();

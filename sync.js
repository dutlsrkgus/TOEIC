// 기기 간 학습 기록 연동: 본인 GitHub 계정의 secret gist 한 개에 저장해요.
// 항목(단어 하나, 별표 하나…)마다 마지막으로 바뀐 시각을 기록해서, 두 기기에서 따로 공부해도 합쳐져요.
const SYNC = {
  api: 'https://api.github.com', wait: 5000, who: '', rivals: {}, onRival() {},
  // 사람마다 파일이 따로라서 기록이 섞이지 않아요 (한 gist 안에 함께 저장)
  name(w) { return `toeic-sync-${w}.json`; }, get file() { return this.name(this.who); }, get metaKey() { return 'toeic900-meta:' + this.who; },
  maps: ['box', 'wrong', 'star', 'gw', 'gok', 'days', 'dayDone'], sets: ['dday', 'goalDays', 'course', 'plan'],
  meta: {m:{}, mc:0}, snap: null, S: null, status: '', at: 0, busy: null, timer: 0, onMerge() {}, onStatus() {},
  get token() { try { return localStorage.getItem('toeic-sync-token') || ''; } catch (e) { return ''; } },

  // ----- 기록 ↔ 항목 목록 -----
  flat(S) {
    const f = {};
    this.maps.forEach(k => { for (const w in S[k]) f[k + '|' + w] = S[k][w]; });
    this.sets.forEach(k => { if (S[k] != null && S[k] !== '') f['set|' + k] = S[k]; });
    return f;
  },
  doc() { return {v:1, f:this.flat(this.S), m:this.meta.m, mc:this.meta.mc, mock:this.S.mock}; },
  // 같은 시각이면 더 큰 값(더 많이 외운 쪽)을 골라요
  big(a, b) {
    if (a === undefined) return b; if (b === undefined) return a;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    return JSON.stringify(a) >= JSON.stringify(b) ? a : b;
  },
  merge(a, b) {
    const f = {}, m = {};
    for (const k of new Set([...Object.keys(a.f), ...Object.keys(a.m), ...Object.keys(b.f), ...Object.keys(b.m)])) {
      const ta = a.m[k] || 0, tb = b.m[k] || 0, v = ta > tb ? a.f[k] : tb > ta ? b.f[k] : this.big(a.f[k], b.f[k]);
      if (v !== undefined) f[k] = v;
      if (ta || tb) m[k] = Math.max(ta, tb);
    }
    const mc = Math.max(a.mc || 0, b.mc || 0), seen = {};
    [...a.mock, ...b.mock].forEach(x => { if (!mc || (x.at || 0) > mc) seen[x.at || JSON.stringify(x)] = x; });
    const mock = Object.values(seen).sort((x, y) => (x.at || 0) - (y.at || 0) || (x.d < y.d ? -1 : x.d > y.d ? 1 : 0)).slice(-10);
    return {v:1, f, m, mc, mock};
  },
  canon(d) { const o = x => Object.keys(x).sort().map(k => [k, x[k]]); return JSON.stringify([o(d.f), o(d.m), d.mc || 0, d.mock]); },
  apply(d) {
    const S = this.S;
    this.maps.forEach(k => { S[k] = {}; });
    for (const k in d.f) { const i = k.indexOf('|'), a = k.slice(0, i), b = k.slice(i + 1); if (a === 'set') { if (this.sets.includes(b)) S[b] = d.f[k]; } else if (this.maps.includes(a)) S[a][b] = d.f[k]; }
    if (d.f['set|dday'] === undefined) S.dday = '';
    if (d.f['set|plan'] === undefined) S.plan = null;
    S.mock = d.mock; this.meta = {m:d.m, mc:d.mc}; this.snap = this.flat(S); this.snapMock = S.mock.length; this.saveMeta();
  },
  saveMeta() { try { localStorage.setItem(this.metaKey, JSON.stringify(this.meta)); } catch (e) {} },

  // ----- 바뀐 항목에 시각 남기기 (저장할 때마다 호출) -----
  start(S) {
    this.S = S; try { this.meta = JSON.parse(localStorage.getItem(this.metaKey) || 'null') || this.meta; } catch (e) {}
    this.snap = this.flat(S); this.snapMock = S.mock.length;
    const go = () => { if (this.token && document.visibilityState === 'visible') this.run(); };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') go(); else if (this.timer) this.run(); });
    addEventListener('online', go); setInterval(go, 60000); go();
  },
  changed(S) {
    this.S = S; if (!this.snap) return;
    const f = this.flat(S), now = Date.now(); let n = 0;
    for (const k of new Set([...Object.keys(f), ...Object.keys(this.snap)])) {
      const a = this.snap[k], b = f[k];
      if (a === b || JSON.stringify(a) === JSON.stringify(b)) continue;
      let t = now;
      // 날이 바뀌어 자동으로 만든 목표는 '오늘 0시'로 적어서, 다른 기기에서 이미 늘린 목표를 덮지 않게 해요
      if (k === 'set|plan' && b && (a ? a.date !== b.date : !this.meta.m[k])) t = new Date().setHours(0, 0, 0, 0);
      this.meta.m[k] = Math.max(t, (this.meta.m[k] || 0) + 1); n++;
    }
    if (S.mock.length < this.snapMock && !S.mock.length) { this.meta.mc = now; n++; }
    if (S.mock.length !== this.snapMock) n++;
    this.snap = JSON.parse(JSON.stringify(f)); this.snapMock = S.mock.length;
    if (!n) return;
    this.saveMeta();
    if (this.token && !this.timer) this.timer = setTimeout(() => this.run(), this.wait);
  },

  // ----- GitHub -----
  async call(path, opt = {}, token = this.token) {
    const r = await fetch(this.api + path, {cache:'no-store', ...opt, headers:{Authorization:'Bearer ' + token, Accept:'application/vnd.github+json', ...(opt.body ? {'Content-Type':'application/json'} : {})}});
    if (!r.ok) { const e = new Error('http'); e.code = r.status; throw e; }
    return r.json();
  },
  body(d) { return JSON.stringify({description:'토익 단어장 학습 기록 (자동 저장)', public:false, files:{[this.file]:{content:JSON.stringify(d)}}}); },
  async find(token) {
    const l = (await this.call('/gists?per_page=100', {}, token)).filter(g => Object.keys(g.files).some(f => /^toeic-sync.*\.json$/.test(f))).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
    return l.length ? l[0].id : (await this.call('/gists', {method:'POST', body:this.body(this.doc())}, token)).id;
  },
  async connect(token) {
    const id = await this.find(token);
    localStorage.setItem('toeic-sync-id', id); localStorage.setItem('toeic-sync-token', token);
    await this.run();
  },
  disconnect() { clearTimeout(this.timer); this.timer = 0; localStorage.removeItem('toeic-sync-token'); localStorage.removeItem('toeic-sync-id'); this.status = ''; },
  run() { return this.busy || (this.busy = this.once().finally(() => { this.busy = null; })); },
  async once() {
    clearTimeout(this.timer); this.timer = 0;
    const token = this.token; if (!token) return;
    try {
      let id = localStorage.getItem('toeic-sync-id'), g;
      try { if (!id) throw Object.assign(new Error(), {code:404}); g = await this.call('/gists/' + id); }
      catch (e) { if (e.code !== 404) throw e; id = await this.find(token); localStorage.setItem('toeic-sync-id', id); g = await this.call('/gists/' + id); }
      const read = async n => { const file = g.files[n]; return file ? JSON.parse(file.truncated ? await (await fetch(file.raw_url)).text() : file.content) : null; };
      const remote = await read(this.file) || {v:1, f:{}, m:{}, mc:0, mock:[]};
      if (!remote || !remote.f || !remote.m || !Array.isArray(remote.mock)) throw new Error('format');
      if (this.token !== token) return;
      const before = this.doc(), merged = this.merge(before, remote);
      if (this.canon(merged) !== this.canon(before)) { this.apply(merged); this.onMerge(); }
      const mine = this.doc();
      if (this.canon(mine) !== this.canon(remote)) await this.call('/gists/' + id, {method:'PATCH', body:this.body(mine)});
      this.at = Date.now(); this.status = 'ok';
      // 상대 기록은 읽기만 해요. 못 읽어도 내 기록 저장에는 영향이 없어요
      for (const n of Object.keys(g.files)) {
        const w = (n.match(/^toeic-sync-(\w+)\.json$/) || [])[1]; if (!w || w === this.who) continue;
        try { const d = await read(n); if (d && d.f) this.onRival(w, d.f); } catch (e) {}
      }
    } catch (e) {
      this.status = e.code === 401 ? 'token' : e.code === 403 || e.code === 404 ? 'scope' : e.message === 'format' || e instanceof SyntaxError ? 'format' : 'net';
    }
    this.onStatus();
  }
};

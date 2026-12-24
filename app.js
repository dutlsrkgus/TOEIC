{
// ---------- 데이터 ----------
const LV = {basic:'기초', lv800:'800', lv900:'900'};
const W = [];
DAYS.forEach((d, i) => d.w.forEach(a => W.push({lv:'basic', day:i + 1, w:a[0], pos:a[1], ko:a[2], pr:a[3], mn:a[4], pic:a[5], ex:a[6], exKo:a[7], tip:a[8], th:d.t})));
for (const k in WORD_DATA) WORD_DATA[k].forEach(a => W.push({lv:k, day:0, w:a[0], pos:a[1], ko:a[2], pr:a[3], mn:a[4], pic:a[5], ex:a[6], exKo:a[7], tip:a[8], th:a[9]}));
const byW = Object.fromEntries(W.map(x => [x.w, x]));
const THEMES = [...new Set(W.filter(x => x.lv !== 'basic').map(x => x.th))];
const ND = DAYS.length;
const GQ = [];
GRAMMAR.forEach(g => g.q.forEach((q, i) => GQ.push({g, i, key:g.id + ':' + i, text:q[0], opts:q[1], ans:q[2], exp:q[3]})));

// ---------- 저장 ----------
const KEY = 'toeic900-v1';
const DEF = {box:{}, wrong:{}, star:{}, gw:{}, gok:{}, days:{}, mock:[], rate:0.9, acc:'en-US', daily:20, dday:'', autoSay:true, dayDone:{}, plan:null, goalDays:2};
let S = {...DEF};
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v) S = {...DEF, ...v}; return !!v; } catch (e) { return false; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

// ---------- 도우미 ----------
const $ = id => document.getElementById(id);
const app = $('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hl = s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>');
const blank = s => esc(s).replace(/\*(.+?)\*/g, '<b>_______</b>');
const plain = s => s.replace(/\*/g, '');
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ds = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ds(new Date());
const box = w => S.box[w] || 0;
const known = w => box(w) >= 2;
const tick = () => { S.days[today()] = (S.days[today()] || 0) + 1; save(); };
const streak = () => { let n = 0; const d = new Date(); if (!S.days[ds(d)]) d.setDate(d.getDate() - 1); while (S.days[ds(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const dday = () => S.dday ? Math.round((new Date(S.dday + 'T00:00') - new Date(today() + 'T00:00')) / 864e5) : null;
const toast = t => { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 1800); };
const lvChips = (cur, act, extra = []) => [...Object.entries(LV), ...extra].map(([k, v]) => `<button class="chip ${cur === k ? 'on' : ''}" data-act="${act}" data-v="${k}">${v}</button>`).join('');
// ---------- DAY 목표 ----------
const dayWords = d => W.filter(x => x.day === d);
const dayPct = d => { const a = dayWords(d); return Math.round(a.filter(x => known(x.w)).length / a.length * 100); };
function plan() {
  if (!S.plan || S.plan.date !== today()) {
    const next = [];
    for (let d = 1; d <= ND && next.length < S.goalDays; d++) if (!S.dayDone[d]) next.push(d);
    S.plan = {date:today(), days:next}; save();
  }
  return S.plan.days;
}
function planMore() {
  const p = plan();
  for (let d = 1; d <= ND; d++) if (!S.dayDone[d] && !p.includes(d)) { p.push(d); save(); return d; }
  return 0;
}
function checkDay(d) {
  if (!d || S.dayDone[d]) return;
  if (dayWords(d).every(x => known(x.w))) { S.dayDone[d] = today(); save(); toast(`DAY ${d} 완료! 🎉`); }
}
const daySel = (id, cur) => `<select id="${id}" aria-label="DAY 선택"><option value="0">DAY 전체 (600단어)</option>${DAYS.map((d, i) => `<option value="${i + 1}" ${cur === i + 1 ? 'selected' : ''}>DAY ${i + 1} · ${d.t} ${S.dayDone[i + 1] ? '✓' : dayPct(i + 1) ? dayPct(i + 1) + '%' : ''}</option>`).join('')}</select>`;
const boxLabel = w => ['새 단어', '헷갈림', '외움', '완벽'][box(w)];
const boxDot = w => `<span title="${boxLabel(w)}" style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${['var(--line)','var(--acc)','var(--blue)','var(--ok)'][box(w)]}"></span>`;

// ---------- 음성 ----------
const syn = window.speechSynthesis;
let voices = [];
const loadV = () => { try { voices = syn ? syn.getVoices() : []; } catch (e) {} };
if (syn) { loadV(); syn.onvoiceschanged = loadV; }
function say(t, lang, cb, rate) {
  if (!syn) { toast('이 브라우저는 음성을 지원하지 않아요'); cb && cb(); return; }
  const u = new SpeechSynthesisUtterance(plain(t));
  lang = lang || S.acc; u.lang = lang;
  const v = voices.find(v => v.lang.replace('_', '-') === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  u.rate = rate || (lang.startsWith('ko') ? 1.05 : S.rate);
  u.onend = u.onerror = () => cb && cb();
  syn.speak(u);
}
const hush = () => { try { syn && syn.cancel(); } catch (e) {} };
const sayBtn = (t, label = '🔊 듣기') => `<button class="ico" data-act="say" data-t="${esc(plain(t))}" aria-label="발음 듣기">${label}</button>`;

// ---------- 공통 문제 UI ----------
function optsHTML(opts, picked, ans, act) {
  return `<div class="opts">${opts.map((o, i) => {
    let c = '';
    if (picked != null) { if (i === ans) c = 'ok'; else if (i === picked) c = 'no'; }
    return `<button class="opt ${c}" data-act="${act}" data-v="${i}" ${picked != null ? 'disabled' : ''}>${'ABCD'[i]}. ${o}</button>`;
  }).join('')}</div>`;
}
function distract(word, n, samePos) {
  let pool = W.filter(x => x.w !== word.w && x.lv === word.lv && (!samePos || x.pos === word.pos));
  if (pool.length < n) pool = W.filter(x => x.w !== word.w && (!samePos || x.pos[0] === word.pos[0]));
  if (pool.length < n) pool = W.filter(x => x.w !== word.w);
  return shuffle(pool).slice(0, n);
}
function grade(word, ok) {
  if (ok) S.box[word.w] = Math.min(3, box(word.w) + 1);
  else { S.box[word.w] = 0; S.wrong[word.w] = (S.wrong[word.w] || 0) + 1; }
  tick(); checkDay(word.day);
}

// ---------- 홈 ----------
function vHome() {
  const tw = W[Math.floor(new Date(today() + 'T00:00') / 864e5) % W.length];
  const p = plan(), goal = S.goalDays, doneT = p.filter(d => S.dayDone[d]).length;
  const doneAll = Object.keys(S.dayDone).length, rem = ND - doneAll, d = dday();
  const need = Math.ceil(rem / goal), fin = new Date();
  fin.setDate(fin.getDate() + (doneT >= p.length ? need : need - 1));
  let pace = rem ? `하루 ${goal}과씩이면 <b>${fin.getMonth() + 1}월 ${fin.getDate()}일</b>에 기초 ${ND * 20}단어 완주!` : `기초 ${ND}일 코스 완주! 이제 800·900 단어로 넘어가요.`;
  if (rem && d != null && d > 0 && need > d) pace += ` <span style="color:var(--acc)">시험 전에 끝내려면 하루 ${Math.ceil(rem / d)}과가 필요해요.</span>`;
  const gDone = GQ.filter(q => S.gok[q.key]).length;
  const stats = [[`${doneT}<small class="small">/${p.length || goal}과</small>`, '오늘 목표'], [`${doneAll}<small class="small">/${ND}</small>`, '완료한 DAY'], [streak() + '일', '연속 학습'], [d == null ? '–' : d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : '종료', '시험까지']];
  const steps = [['learn', `DAY ${p.join('·') || '–'} 카드 암기`, '연상법 보며 외웠어요 체크'], ['list', '전체 암기 틀어두기', '이동하며 귀로 반복'], ['quiz', 'DAY 테스트', '80% 넘으면 다음 과로'], ['grammar', '문법 1챕터', '핵심 정리 + 문제'], ['mock', 'Part 5 실전', '문제당 20초 연습'], ['notes', '오답노트', '틀린 것만 다시']];
  const planCard = n => { const pc = dayPct(n), ok = S.dayDone[n]; return `<div class="card" style="padding:16px">
   <div class="row" style="justify-content:space-between"><b class="big" style="font-size:22px;margin:0">DAY ${n}</b><span class="tag">${ok ? '완료 ✓' : pc + '%'}</span></div>
   <div class="mute small">${DAYS[n - 1].t} · 20단어</div>
   <div class="prog" style="margin:10px 0"><i style="width:${ok ? 100 : pc}%;${ok ? 'background:var(--ok)' : ''}"></i></div>
   <div class="row"><button class="pri" data-act="dayGo" data-v="${n}">외우기</button><button data-act="dayTest" data-v="${n}">테스트</button></div></div>`; };
  return `
<section class="hero">
 <div>
  <p class="tag">오늘의 목표 · 하루 최소 ${goal}과</p>
  <h1>${p.length ? `오늘은 DAY ${p.join(' · DAY ')}` : '기초 30일 완주! 🎉'}</h1>
  <p>${pace}</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr));margin:16px 0">${p.map(planCard).join('')}</div>
  ${p.length && doneT >= p.length ? `<p><b>오늘 목표 달성! 👏</b> <button class="hot" data-act="planMore">한 과 더 하기</button></p>` : ''}
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(100px,1fr))">${stats.map(s => `<div class="card" style="padding:12px"><div class="stat" style="font-size:32px">${s[0]}</div><div class="small mute">${s[1]}</div></div>`).join('')}</div>
 </div>
 <div class="card">
  <div class="row" style="justify-content:space-between"><span class="tag">오늘의 단어 · ${tw.day ? 'DAY ' + tw.day : LV[tw.lv]}</span>${sayBtn(tw.w)}</div>
  <div class="pic" style="font-size:72px;margin:8px 0">${tw.pic}</div>
  <div class="word">${esc(tw.w)}</div>
  <p style="text-align:center;margin:.2em 0 .8em" class="mute">[${esc(tw.pr)}] ${esc(tw.pos)} <b style="color:var(--ink)">${esc(tw.ko)}</b></p>
  <div class="mn small">💡 ${esc(tw.mn)}</div>
  <div class="exs small" style="margin-top:8px">${hl(tw.ex)} ${sayBtn(tw.ex, '🔊')}<br><span class="mute">${esc(tw.exKo)}</span></div>
 </div>
</section>
<section class="card" style="margin-top:24px">
 <div class="row" style="justify-content:space-between"><h3 style="margin:0">기초 30일 지도</h3><span class="small mute">● 완료 ◎ 오늘 · 칸을 누르면 바로 외우기</span></div>
 <div class="days" style="margin-top:12px">${DAYS.map((x, i) => { const n = i + 1, ok = S.dayDone[n], pc = dayPct(n), td = p.includes(n); return `<button class="dt ${ok ? 'done' : ''} ${td ? 'today' : ''}" data-act="dayGo" data-v="${n}" title="${x.t}" style="${!ok && pc ? `background:linear-gradient(to top,var(--soft2) ${pc}%,var(--card) ${pc}%)` : ''}"><b>DAY ${n}</b><span>${x.t.split('·')[0]}</span></button>`; }).join('')}</div>
</section>
<section style="margin-top:24px" class="grid">
 <div class="card"><h3>수준별 진도</h3>${Object.entries(LV).map(([lv, n]) => { const a = W.filter(x => x.lv === lv), kk = a.filter(x => known(x.w)).length; return `<div style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>${n} 단어</b><span class="mute small">${kk}/${a.length}</span></div><div class="prog"><i style="width:${kk / a.length * 100}%"></i></div></div>`; }).join('')}
  <div style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>문법 문제</b><span class="mute small">${gDone}/${GQ.length}</span></div><div class="prog"><i style="width:${gDone / GQ.length * 100}%;background:var(--acc)"></i></div></div></div>
 <div class="card"><h3>하루 학습 루틴</h3><ol style="padding-left:1.2em;margin:0">${steps.map(s => `<li style="margin:8px 0"><a href="#${s[0]}"><b>${s[1]}</b></a> <span class="mute small">— ${s[2]}</span></li>`).join('')}</ol></div>
</section>`;
}


// ---------- 단어 암기 (플래시카드) ----------
const L = {lv:'basic', day:0, th:'', f:'todo', deck:[], i:0, flip:false};
function buildDeck() {
  if (L.lv === 'basic' && !L.day && !L.init) { L.day = plan()[0] || 0; } L.init = 1;
  let a = W.filter(x => (L.lv === 'all' || x.lv === L.lv) && (!L.th || x.th === L.th) && (L.lv !== 'basic' || !L.day || x.day === L.day));
  if (L.f === 'todo') a = a.filter(x => !known(x.w));
  if (L.f === 'star') a = a.filter(x => S.star[x.w]);
  L.deck = shuffle(a).sort((p, q) => box(p.w) - box(q.w)); L.i = 0; L.flip = false;
}
function vLearn() {
  if (!L.deck.length && L.i === 0) buildDeck();
  const c = L.deck[L.i];
  const top = `<h2>단어 암기</h2>
<div class="row">${lvChips(L.lv, 'llv', [['all', '전체']])}</div>
<div class="row" style="margin:10px 0 18px">
 ${L.lv === 'basic' ? daySel('lday', L.day) : `<select id="lth" aria-label="테마"><option value="">모든 테마</option>${THEMES.map(t => `<option ${L.th === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`}
 <select id="lf" aria-label="범위"><option value="todo" ${L.f === 'todo' ? 'selected' : ''}>아직 못 외운 단어</option><option value="all" ${L.f === 'all' ? 'selected' : ''}>모든 단어</option><option value="star" ${L.f === 'star' ? 'selected' : ''}>별표 단어</option></select>
</div>`;
  if (!c) return top + `<div class="card" style="text-align:center"><div class="pic">🎉☁️</div><h3>${L.lv === 'basic' && L.day ? 'DAY ' + L.day + ' 단어를 다 외웠어요!' : '이 범위는 다 외웠어요!'}</h3><p class="mute">테스트로 확인하고 다음 과로 넘어가요.</p><div class="row" style="justify-content:center">${L.lv === 'basic' && L.day ? `<button class="pri" data-act="dayTest" data-v="${L.day}">DAY ${L.day} 테스트</button>${L.day < ND ? `<button class="hot" data-act="dayGo" data-v="${L.day + 1}">DAY ${L.day + 1} 시작 →</button>` : ''}` : '<a href="#quiz"><button class="pri">퀴즈로 확인하기</button></a>'}</div></div>`;
  return top + `
<div class="row small mute" style="justify-content:space-between;margin-bottom:6px"><span>${L.i + 1} / ${L.deck.length}</span><span>${boxDot(c.w)} ${boxLabel(c.w)} · ${c.day ? 'DAY ' + c.day + ' ' : ''}${c.th}</span></div>
<div class="prog" style="margin-bottom:14px"><i style="width:${(L.i) / L.deck.length * 100}%"></i></div>
<div class="card flash" data-act="flip" style="max-width:720px;margin:auto">
 <div class="row" style="justify-content:space-between"><span class="tag">${c.day ? 'DAY ' + c.day : LV[c.lv]} · ${esc(c.pos)}</span><div class="row">${sayBtn(c.w)}<button class="ico" data-act="star" data-w="${esc(c.w)}" aria-label="별표">${S.star[c.w] ? '★' : '☆'}</button></div></div>
 <div class="pic">${c.pic}</div>
 <div class="word">${esc(c.w)}</div>
 <p style="text-align:center;margin:0" class="mute">[${esc(c.pr)}]</p>
 ${L.flip ? `
 <p class="big" style="text-align:center;font-size:30px;margin:6px 0;color:var(--blue)">${esc(c.ko)}</p>
 <div class="mn">💡 <b>연상법</b> ${esc(c.mn)}</div>
 <div class="exs"><span class="tag">토익 예문</span> ${sayBtn(c.ex, '🔊')}<br>${hl(c.ex)}<br><span class="mute small">${esc(c.exKo)}</span></div>
 <div class="tip small"><b>토익 포인트</b> ${esc(c.tip)}</div>` : `<p style="text-align:center;margin-top:auto" class="mute">카드를 눌러 뜻과 연상법 보기 (스페이스)</p>`}
</div>
<div class="row" style="justify-content:center;margin-top:16px">
 ${L.flip ? `<button data-act="rate" data-v="0" style="background:var(--bad);color:#fff">몰라요 (1)</button><button data-act="rate" data-v="1">헷갈려요 (2)</button><button class="pri" data-act="rate" data-v="2">외웠어요 (3)</button>`
 : `<button class="pri" data-act="flip">뜻 보기</button>`}
</div>`;
}
function rateCard(v) {
  const c = L.deck[L.i]; if (!c) return;
  if (v === 0) { S.box[c.w] = 0; S.wrong[c.w] = (S.wrong[c.w] || 0) + 1; L.deck.push(c); }
  else if (v === 1) { S.box[c.w] = 1; L.deck.push(c); }
  else S.box[c.w] = Math.max(2, Math.min(3, box(c.w) + 1));
  tick(); checkDay(c.day); L.i++; L.flip = false; render();
  const n = L.deck[L.i]; if (n && S.autoSay) say(n.w);
}

// ---------- 전체 암기 (단어장 + 틀어두기) ----------
const T = {lv:'basic', day:0, th:'', q:'', hide:'none', ko:true, ex:true, rep:2, playing:false, cur:-1};
const listWords = () => W.filter(x => (T.lv === 'all' || x.lv === T.lv) && (!T.th || x.th === T.th) && (T.lv !== 'basic' || !T.day || x.day === T.day) && (!T.q || (x.w + x.ko).toLowerCase().includes(T.q.toLowerCase())));
function vList() {
  const a = listWords();
  return `<h2>전체 암기</h2>
<p class="mute">'틀어두기'를 누르면 단어 → 뜻 → 예문 순서로 자동으로 읽어줘요. 출퇴근길에 귀로 외워 보세요.</p>
<div class="row">${lvChips(T.lv, 'tlv', [['all', '전체']])}</div>
<div class="row" style="margin:10px 0">
 <input id="tq" type="search" placeholder="단어·뜻 검색" value="${esc(T.q)}" style="flex:1;min-width:160px" aria-label="검색">
 ${T.lv === 'basic' ? daySel('tday', T.day) : `<select id="tth" aria-label="테마"><option value="">모든 테마</option>${THEMES.map(t => `<option ${T.th === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`}
 <select id="thide" aria-label="가리기"><option value="none">모두 보기</option><option value="ko" ${T.hide === 'ko' ? 'selected' : ''}>뜻 가리기</option><option value="en" ${T.hide === 'en' ? 'selected' : ''}>영어 가리기</option></select>
</div>
<div class="card row" style="margin-bottom:14px;position:sticky;top:64px;z-index:3">
 <button class="${T.playing ? 'hot' : 'pri'}" data-act="play">${T.playing ? '■ 멈추기' : '▶ 틀어두기'}</button>
 <label class="row small"><input type="checkbox" id="tko" ${T.ko ? 'checked' : ''} style="min-height:auto;width:20px;height:20px"> 한국어 뜻</label>
 <label class="row small"><input type="checkbox" id="tex" ${T.ex ? 'checked' : ''} style="min-height:auto;width:20px;height:20px"> 예문</label>
 <select id="trep" aria-label="반복">${[1, 2, 3].map(n => `<option value="${n}" ${T.rep === n ? 'selected' : ''}>단어 ${n}번</option>`).join('')}</select>
 <span class="small mute" id="tnow">${a.length}단어</span>
</div>
<div class="list">${a.map((x, i) => `<div class="li" id="row${i}" style="${T.cur === i ? 'outline:3px solid var(--acc)' : ''}">
 ${boxDot(x.w)}
 <div><span class="en ${T.hide === 'en' ? 'hide' : ''}" data-act="unhide">${esc(x.w)}</span> <span class="small mute">[${esc(x.pr)}] ${esc(x.pos)}</span></div>
 <div class="ko ${T.hide === 'ko' ? 'hide' : ''}" data-act="unhide">${esc(x.ko)} <span class="small mute">${x.pic}</span></div>
 <div class="row" style="flex-wrap:nowrap">${sayBtn(x.w, '🔊')}<button class="ico" data-act="star" data-w="${esc(x.w)}" aria-label="별표">${S.star[x.w] ? '★' : '☆'}</button></div>
</div>`).join('') || '<p class="mute">검색 결과가 없어요.</p>'}</div>`;
}
function playFrom(i) {
  const a = listWords();
  if (!T.playing || i >= a.length) { T.playing = false; T.cur = -1; if (location.hash === '#list') render(); return; }
  T.cur = i;
  document.querySelectorAll('.li').forEach(e => e.style.outline = '');
  const row = $('row' + i); if (row) { row.style.outline = '3px solid var(--acc)'; row.scrollIntoView({block:'center', behavior:'smooth'}); }
  const x = a[i], seq = [];
  for (let r = 0; r < T.rep; r++) seq.push([x.w]);
  if (T.ko) seq.push([x.ko, 'ko-KR']);
  if (T.ex) seq.push([x.ex]);
  const next = k => { if (!T.playing) return; if (k >= seq.length) { setTimeout(() => playFrom(i + 1), 700); return; } say(seq[k][0], seq[k][1], () => setTimeout(() => next(k + 1), 350)); };
  next(0);
}

// ---------- 단어 퀴즈 ----------
const QT = {mean:'뜻 고르기', word:'단어 고르기', listen:'듣고 고르기', blank:'빈칸 채우기 (Part 5)'};
const Q = {lv:'basic', day:0, type:'mean', n:10, items:null, i:0, score:0, picked:null, wrongs:[]};
function makeQ(x, type) {
  const ds_ = distract(x, 3, type === 'blank');
  const all = shuffle([x, ...ds_]);
  return {x, type, all, ans:all.indexOf(x)};
}
function startQuiz() {
  let pool = Q.lv === 'wrong' ? W.filter(x => S.wrong[x.w]) : Q.lv === 'star' ? W.filter(x => S.star[x.w]) : W.filter(x => (Q.lv === 'all' || x.lv === Q.lv) && (Q.lv !== 'basic' || !Q.day || x.day === Q.day));
  if (!pool.length) { toast('문제를 낼 단어가 없어요'); return; }
  pool = shuffle(pool).sort((a, b) => box(a.w) - box(b.w)).slice(0, Q.n);
  Q.items = shuffle(pool).map(x => makeQ(x, Q.type === 'mix' ? shuffle(Object.keys(QT))[0] : Q.type));
  Q.i = 0; Q.score = 0; Q.picked = null; Q.wrongs = [];
  location.hash = 'quiz'; render(); autoQ();
}
const autoQ = () => { const it = Q.items && Q.items[Q.i]; if (it && (it.type === 'listen' || it.type === 'mean')) say(it.x.w); };
function vQuiz() {
  if (!Q.items) return `<h2>단어 퀴즈</h2>
<div class="card" style="max-width:720px">
 <h3>범위</h3><div class="row">${lvChips(Q.lv, 'qlv', [['all', '전체'], ['wrong', '오답만'], ['star', '별표']])}</div>${Q.lv === 'basic' ? `<div style="margin-top:10px">${daySel('qday', Q.day)}</div>` : ''}
 <h3 style="margin-top:18px">유형</h3><div class="row">${[...Object.entries(QT), ['mix', '섞어서']].map(([k, v]) => `<button class="chip ${Q.type === k ? 'on' : ''}" data-act="qtype" data-v="${k}">${v}</button>`).join('')}</div>
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 20, 30].map(n => `<button class="chip ${Q.n === n ? 'on' : ''}" data-act="qn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <p class="small mute">빈칸 채우기는 실제 토익 Part 5처럼 문장 속에서 알맞은 어휘를 고르는 문제예요. 보기는 기본형으로 보여요.</p>
 <button class="pri" data-act="qstart" style="margin-top:8px;width:100%">퀴즈 시작</button>
</div>`;
  if (Q.i >= Q.items.length) {
    const p = Math.round(Q.score / Q.items.length * 100);
    return `<h2>${Q.lv === 'basic' && Q.day ? 'DAY ' + Q.day + ' 테스트 결과' : '퀴즈 결과'}</h2><div class="card" style="max-width:720px">
<div class="stat" style="font-size:56px">${Q.score} / ${Q.items.length}</div><p class="mute">정답률 ${p}% ${p >= 90 ? '— 900점 페이스예요!' : p >= 70 ? '— 조금만 더! 오답만 다시 풀어봐요.' : '— 카드로 연상법을 한 번 더 보고 오세요.'}</p>
${Q.wrongs.length ? `<h3>틀린 단어</h3><div class="list">${Q.wrongs.map(x => `<div class="li" style="background:var(--soft)">${boxDot(x.w)}<div class="en">${esc(x.w)}</div><div>${esc(x.ko)}</div>${sayBtn(x.w, '🔊')}</div>`).join('')}</div>` : '<p>전부 맞혔어요! 🎉</p>'}
${Q.lv === 'basic' && Q.day && S.dayDone[Q.day] ? `<p><b>DAY ${Q.day} 완료!</b> ${Q.day < ND ? `<button class="hot" data-act="dayGo" data-v="${Q.day + 1}">DAY ${Q.day + 1} 외우러 가기 →</button>` : ''}</p>` : Q.lv === 'basic' && Q.day ? `<p class="mute small">DAY ${Q.day}의 20단어를 모두 '외움' 이상으로 만들면 완료돼요 (현재 ${dayPct(Q.day)}%).</p>` : ''}
<div class="row" style="margin-top:16px">${Q.wrongs.length ? '<button class="hot" data-act="qretry">틀린 것만 다시</button>' : ''}<button class="pri" data-act="qstart">같은 설정으로 다시</button><button data-act="qreset">설정 바꾸기</button></div></div>`;
  }
  const it = Q.items[Q.i], x = it.x, done = Q.picked != null;
  let prompt, opts;
  if (it.type === 'mean') { prompt = `<div class="word" style="font-size:44px">${esc(x.w)}</div><div style="text-align:center">${sayBtn(x.w)}</div>`; opts = it.all.map(o => esc(o.ko)); }
  if (it.type === 'word') { prompt = `<div class="word" style="font-size:36px">${esc(x.ko)}</div><p class="mute" style="text-align:center">${esc(x.pos)}</p>`; opts = it.all.map(o => esc(o.w)); }
  if (it.type === 'listen') { prompt = `<div style="text-align:center"><button class="pri" data-act="say" data-t="${esc(x.w)}" style="font-size:22px;padding:14px 28px">🔊 다시 듣기</button><p class="mute small">들리는 단어의 뜻을 고르세요</p>${done ? `<div class="word" style="font-size:36px">${esc(x.w)}</div>` : ''}</div>`; opts = it.all.map(o => esc(o.ko)); }
  if (it.type === 'blank') { prompt = `<p class="qtext">${done ? hl(x.ex) : blank(x.ex)}</p>${done ? `<p class="mute">${esc(x.exKo)}</p>` : ''}`; opts = it.all.map(o => esc(o.w)); }
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">${QT[it.type]}</h2><span class="mute">${Q.i + 1}/${Q.items.length} · 맞힌 개수 ${Q.score}</span></div>
<div class="prog" style="margin:10px 0 16px"><i style="width:${Q.i / Q.items.length * 100}%"></i></div>
<div class="card" style="max-width:720px;margin:auto">${prompt}<div style="margin-top:14px">${optsHTML(opts, Q.picked, it.ans, 'qpick')}</div>
${done ? `<div style="margin-top:14px" class="exs"><b>${esc(x.w)}</b> [${esc(x.pr)}] ${esc(x.ko)} ${sayBtn(x.ex, '🔊 예문')}<div class="small" style="margin-top:6px">💡 ${esc(x.mn)}</div><div class="small mute" style="margin-top:4px">${hl(x.ex)}</div></div>
<button class="pri" data-act="qnext" style="width:100%;margin-top:14px">다음 문제 →</button>` : ''}</div>`;
}

// ---------- 듣기 퀴즈 ----------
const LQ = {lv:'basic', day:0, mode:'word', n:10, items:null, i:0, score:0, picked:null, wrongs:[], plays:0};
function startListen() {
  let pool = LQ.lv === 'wrong' ? W.filter(x => S.wrong[x.w]) : W.filter(x => (LQ.lv === 'all' || x.lv === LQ.lv) && (LQ.lv !== 'basic' || !LQ.day || x.day === LQ.day));
  if (pool.length < 4) { toast('문제를 낼 단어가 부족해요'); return; }
  pool = shuffle(pool).sort((a, b) => box(a.w) - box(b.w)).slice(0, LQ.n);
  LQ.items = shuffle(pool).map(x => { const mode = LQ.mode === 'mix' ? (Math.random() < .5 ? 'word' : 'sent') : LQ.mode; const all = shuffle([x, ...distract(x, 3, mode === 'word')]); return {x, mode, all, ans:all.indexOf(x)}; });
  LQ.i = 0; LQ.score = 0; LQ.picked = null; LQ.wrongs = [];
  render(); playLQ();
}
const lqText = it => it.mode === 'word' ? it.x.w : it.x.ex;
function playLQ(slow) {
  const it = LQ.items && LQ.items[LQ.i]; if (!it) return;
  hush(); LQ.plays++;
  const r = slow ? Math.max(0.5, S.rate - 0.3) : null;
  if (it.mode === 'word') say(it.x.w, null, () => setTimeout(() => say(it.x.w, null, null, r), 500), r);
  else say(it.x.ex, null, null, r);
}
function vListen() {
  if (!LQ.items) return `<h2>듣기 퀴즈</h2>
<p class="mute">화면에 영어가 나오지 않아요. 오직 귀로만 듣고 뜻을 고르세요. 토익 LC처럼 소리만으로 바로 뜻이 떠오르게 만드는 연습이에요.</p>
<div class="card" style="max-width:720px">
 <h3>유형</h3><div class="row">${[['word', '단어 듣기 → 뜻'], ['sent', '문장 듣기 → 해석'], ['mix', '섞어서']].map(([k, v]) => `<button class="chip ${LQ.mode === k ? 'on' : ''}" data-act="lqmode" data-v="${k}">${v}</button>`).join('')}</div>
 <h3 style="margin-top:18px">범위</h3><div class="row">${lvChips(LQ.lv, 'lqlv', [['all', '전체'], ['wrong', '오답만']])}</div>
 ${LQ.lv === 'basic' ? `<div style="margin-top:10px">${daySel('lqday', LQ.day)}</div>` : ''}
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 20, 30].map(n => `<button class="chip ${LQ.n === n ? 'on' : ''}" data-act="lqn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <p class="small mute">발음 국가(미국·영국·호주·캐나다)는 설정에서 바꿀 수 있어요. 단축키: R 다시 듣기 · S 천천히 · A~D 답 고르기 · Enter 다음</p>
 <button class="pri" data-act="lqstart" style="margin-top:8px;width:100%">🎧 듣기 시작</button>
</div>`;
  if (LQ.i >= LQ.items.length) {
    const p = Math.round(LQ.score / LQ.items.length * 100);
    return `<h2>듣기 퀴즈 결과</h2><div class="card" style="max-width:720px">
<div class="stat" style="font-size:56px">${LQ.score} / ${LQ.items.length}</div><p class="mute">정답률 ${p}% · 다시 듣기 ${LQ.plays - LQ.items.length}번 ${p >= 90 ? '— 귀가 트였어요!' : '— 틀린 단어는 전체 암기에서 틀어두기로 반복해 보세요.'}</p>
${LQ.wrongs.length ? `<h3>못 알아들은 것</h3><div class="list">${LQ.wrongs.map(it => `<div class="li" style="background:var(--soft)">${boxDot(it.x.w)}<div><span class="en">${esc(it.x.w)}</span> <span class="small mute">[${esc(it.x.pr)}]</span>${it.mode === 'sent' ? `<div class="small">${hl(it.x.ex)}</div>` : ''}</div><div>${esc(it.mode === 'sent' ? it.x.exKo : it.x.ko)}</div>${sayBtn(lqText(it), '🔊')}</div>`).join('')}</div>` : '<p>전부 알아들었어요! 🎉</p>'}
<div class="row" style="margin-top:16px">${LQ.wrongs.length ? '<button class="hot" data-act="lqretry">틀린 것만 다시</button>' : ''}<button class="pri" data-act="lqstart">같은 설정으로 다시</button><button data-act="lqreset">설정 바꾸기</button></div></div>`;
  }
  const it = LQ.items[LQ.i], x = it.x, done = LQ.picked != null;
  const opts = it.all.map(o => esc(it.mode === 'word' ? o.ko : o.exKo));
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">${it.mode === 'word' ? '단어 듣기' : '문장 듣기'}</h2><span class="mute">${LQ.i + 1}/${LQ.items.length} · 맞힌 개수 ${LQ.score}</span></div>
<div class="prog" style="margin:10px 0 16px"><i style="width:${LQ.i / LQ.items.length * 100}%"></i></div>
<div class="card" style="max-width:720px;margin:auto">
 <div style="text-align:center">
  <div class="pic" style="font-size:72px">${done ? x.pic : '🎧'}</div>
  <div class="row" style="justify-content:center"><button class="pri" data-act="lqplay" style="font-size:20px;padding:12px 24px">🔊 다시 듣기 (R)</button><button data-act="lqslow">🐢 천천히 (S)</button></div>
  <p class="mute small">${it.mode === 'word' ? '들리는 단어의 뜻을 고르세요' : '들리는 문장의 알맞은 해석을 고르세요'}</p>
  ${done ? (it.mode === 'word' ? `<div class="word" style="font-size:40px">${esc(x.w)}</div><p class="mute">[${esc(x.pr)}] ${esc(x.pos)}</p>` : `<p class="qtext">${hl(x.ex)}</p>`) : ''}
 </div>
 <div style="margin-top:14px">${optsHTML(opts, LQ.picked, it.ans, 'lqpick')}</div>
 ${done ? `<div style="margin-top:14px" class="exs"><b>${esc(x.w)}</b> ${esc(x.ko)}<div class="small" style="margin-top:6px">💡 ${esc(x.mn)}</div>${it.mode === 'word' ? `<div class="small mute" style="margin-top:4px">${hl(x.ex)} ${sayBtn(x.ex, '🔊')}</div>` : ''}</div>
 <button class="pri" data-act="lqnext" style="width:100%;margin-top:14px">다음 문제 →</button>` : ''}
</div>`;
}

// ---------- 문법 ----------
const G = {};  // 문제별 선택 기록 (화면용)
function vGrammar(id) {
  const g = GRAMMAR.find(x => x.id === id);
  if (!g) return `<h2>토익 문법</h2><p class="mute">Part 5·6에 매번 나오는 핵심 문법을 챕터별로 정리했어요. 정리를 읽고 바로 아래 실전 문제로 확인하세요.</p>
<div class="grid">${GRAMMAR.map((g, n) => { const ok = g.q.filter((_, i) => S.gok[g.id + ':' + i]).length; return `<a href="#grammar-${g.id}" style="text-decoration:none;color:inherit"><div class="card" style="height:100%">
 <div class="row" style="justify-content:space-between"><span class="tag">${g.tag}</span><span class="small mute">${ok}/${g.q.length} 정답</span></div>
 <h3 style="margin-top:10px">${n + 1}. ${g.title}</h3><p class="small mute" style="margin:0">${g.formula.replace(/<[^>]+>/g, '')}</p>
 <div class="prog" style="margin-top:12px"><i style="width:${ok / g.q.length * 100}%;background:var(--acc)"></i></div></div></a>`; }).join('')}</div>`;
  const n = GRAMMAR.indexOf(g), nx = GRAMMAR[n + 1];
  return `<a href="#grammar">← 문법 목차</a>
<h2 style="margin-top:12px">${n + 1}. ${g.title} <span class="tag">${g.tag}</span></h2>
<div class="grid" style="align-items:start">
 <div class="card"><h3>핵심 정리</h3><ul class="gpoints" style="padding-left:1.2em">${g.points.map(p => `<li>${p}</li>`).join('')}</ul>
  <div class="formula">📌 ${g.formula}</div>
  <div class="tip" style="margin-top:12px"><b>함정 주의</b><br>${g.trap}</div></div>
 <div class="card"><h3>토익 예문</h3>${g.ex.map(e => `<div class="exs" style="margin-bottom:10px">${esc(e[0])} ${sayBtn(e[0], '🔊')}<br><span class="small mute">${esc(e[1])}</span></div>`).join('')}</div>
</div>
<h3 style="margin-top:24px">실전 문제</h3>
<div class="grid">${g.q.map((q, i) => { const k = g.id + ':' + i, p = G[k]; return `<div class="card"><p class="qtext" style="font-size:18px">${i + 1}. ${esc(q[0])}</p>${optsHTML(q[1].map(esc), p, q[2], 'gpick" data-k="' + k)}
 ${p != null ? `<div class="exs small" style="margin-top:10px">${p === q[2] ? '⭕ 정답!' : '❌ 정답은 ' + 'ABCD'[q[2]]} — ${esc(q[3])}</div>` : ''}</div>`; }).join('')}</div>
<div class="row" style="margin-top:20px"><button data-act="greset" data-v="${g.id}">문제 다시 풀기</button>${nx ? `<a href="#grammar-${nx.id}"><button class="pri">다음: ${nx.title} →</button></a>` : '<a href="#mock"><button class="hot">Part 5 실전으로 →</button></a>'}</div>`;
}
function gPick(k, v) {
  const q = GQ.find(x => x.key === k); if (!q || G[k] != null) return;
  G[k] = v;
  if (v === q.ans) { S.gok[k] = 1; delete S.gw[k]; } else { S.gw[k] = (S.gw[k] || 0) + 1; }
  tick(); render();
}

// ---------- Part 5 실전 ----------
const M = {lv:'lv800', n:15, qs:null, i:0, score:0, picked:null, left:20, t0:0, times:[], timer:null};
function startMock() {
  const nv = Math.round(M.n / 2), ng = M.n - nv;
  const vp = shuffle(W.filter(x => M.lv === 'all' || x.lv === M.lv)).slice(0, nv).map(x => { const all = shuffle([x, ...distract(x, 3, true)]); return {text:blank(x.ex), done:hl(x.ex), opts:all.map(o => esc(o.w)), ans:all.indexOf(x), exp:`<b>${esc(x.w)}</b> ${esc(x.ko)} — ${esc(x.exKo)}<br>💡 ${esc(x.tip)}`, w:x.w}; });
  const gp = shuffle(GQ).slice(0, ng).map(q => ({text:esc(q.text), done:esc(q.text), opts:q.opts.map(esc), ans:q.ans, exp:`[${q.g.title}] ${esc(q.exp)}`, gk:q.key}));
  M.qs = shuffle([...vp, ...gp]); M.i = 0; M.score = 0; M.picked = null; M.times = [];
  render(); mTimer();
}
function mTimer() {
  clearInterval(M.timer); M.left = 20; M.t0 = Date.now();
  M.timer = setInterval(() => { M.left--; const e = $('tm'); if (e) e.textContent = M.left > 0 ? M.left + '초' : '시간 초과!'; if (M.left <= 0) mPick(-1); }, 1000);
}
function mPick(v) {
  if (!M.qs || M.picked != null) return;
  clearInterval(M.timer);
  const q = M.qs[M.i]; M.picked = v; M.times.push((Date.now() - M.t0) / 1000);
  const ok = v === q.ans; if (ok) M.score++;
  if (q.w) grade(byW[q.w], ok);
  if (q.gk) { if (ok) { S.gok[q.gk] = 1; delete S.gw[q.gk]; } else S.gw[q.gk] = (S.gw[q.gk] || 0) + 1; save(); }
  if (M.i === M.qs.length - 1) { S.mock.push({d:today(), s:M.score, n:M.qs.length, t:Math.round(M.times.reduce((a, b) => a + b, 0) / M.times.length)}); S.mock = S.mock.slice(-10); save(); }
  render();
}
function vMock() {
  if (!M.qs) return `<h2>Part 5 실전 모의</h2>
<p class="mute">실제 토익 Part 5처럼 어휘 문제와 문법 문제가 섞여 나와요. 900점을 노린다면 <b>문제당 20초 안에</b> 풀어야 Part 7 시간을 벌 수 있어요.</p>
<div class="card" style="max-width:720px">
 <h3>어휘 수준</h3><div class="row">${lvChips(M.lv, 'mlv', [['all', '전체']])}</div>
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 15, 30].map(n => `<button class="chip ${M.n === n ? 'on' : ''}" data-act="mn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <button class="hot" data-act="mstart" style="margin-top:16px;width:100%">시작 (문제당 20초)</button>
</div>
${S.mock.length ? `<div class="card" style="max-width:720px;margin-top:16px"><h3>최근 기록</h3>${S.mock.slice().reverse().map(r => `<div style="margin:8px 0"><div class="row small" style="justify-content:space-between"><span>${r.d}</span><span>${r.s}/${r.n} · 평균 ${r.t}초</span></div><div class="prog"><i style="width:${r.s / r.n * 100}%;background:${r.t <= 20 ? 'var(--ok)' : 'var(--acc)'}"></i></div></div>`).join('')}</div>` : ''}`;
  if (M.i >= M.qs.length) {
    const avg = Math.round(M.times.reduce((a, b) => a + b, 0) / M.times.length);
    return `<h2>실전 결과</h2><div class="card" style="max-width:720px"><div class="stat" style="font-size:56px">${M.score} / ${M.qs.length}</div>
<p>문제당 평균 <b>${avg}초</b> ${avg <= 20 ? '— 시간 관리 좋아요!' : '— 목표는 20초! 문법 공식을 떠올리는 속도를 올려봐요.'}</p>
<p class="mute small">틀린 문제는 오답노트에 모였어요.</p>
<div class="row"><button class="hot" data-act="mstart">다시 풀기</button><a href="#notes"><button>오답노트 보기</button></a><button data-act="mreset">설정 바꾸기</button></div></div>`;
  }
  const q = M.qs[M.i], done = M.picked != null;
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">Part 5 · ${M.i + 1}/${M.qs.length}</h2><span class="timer" id="tm">${done ? (M.picked === -1 ? '시간 초과!' : Math.round(M.times[M.times.length - 1]) + '초') : M.left + '초'}</span></div>
<div class="prog" style="margin:10px 0 16px"><i style="width:${M.i / M.qs.length * 100}%;background:var(--acc)"></i></div>
<div class="card" style="max-width:760px;margin:auto"><p class="qtext">${done ? q.done : q.text}</p>${optsHTML(q.opts, done ? M.picked : null, q.ans, 'mpick')}
${done ? `<div class="exs small" style="margin-top:12px">${M.picked === q.ans ? '⭕ 정답!' : '❌ 정답은 ' + 'ABCD'[q.ans]} — ${q.exp}</div><button class="pri" data-act="mnext" style="width:100%;margin-top:14px">다음 →</button>` : ''}</div>`;
}

// ---------- 오답노트 ----------
let NT = 'word';
function vNotes() {
  const ww = W.filter(x => S.wrong[x.w]).sort((a, b) => S.wrong[b.w] - S.wrong[a.w]);
  const st = W.filter(x => S.star[x.w]);
  const gw = GQ.filter(q => S.gw[q.key]);
  const tabs = [['word', `틀린 단어 ${ww.length}`], ['star', `별표 ${st.length}`], ['gram', `틀린 문법 ${gw.length}`]];
  const wl = a => a.length ? `<div class="list">${a.map(x => `<div class="li">${boxDot(x.w)}<div><span class="en">${esc(x.w)}</span> <span class="small mute">${S.wrong[x.w] ? S.wrong[x.w] + '번 틀림' : ''}</span></div><div class="ko">${esc(x.ko)}<div class="small mute">💡 ${esc(x.mn)}</div></div><div class="row" style="flex-wrap:nowrap">${sayBtn(x.w, '🔊')}<button class="ico" data-act="star" data-w="${esc(x.w)}" aria-label="별표">${S.star[x.w] ? '★' : '☆'}</button></div></div>`).join('')}</div>` : '<p class="mute">아직 없어요. 퀴즈를 풀면 여기에 모여요.</p>';
  let body;
  if (NT === 'word') body = `${ww.length ? `<div class="row" style="margin-bottom:12px"><button class="hot" data-act="nquiz" data-v="wrong">오답 단어 퀴즈</button><button data-act="nclear" data-v="wrong">오답 기록 비우기</button></div>` : ''}${wl(ww)}`;
  if (NT === 'star') body = `${st.length ? `<div class="row" style="margin-bottom:12px"><button class="pri" data-act="nquiz" data-v="star">별표 단어 퀴즈</button></div>` : ''}${wl(st)}`;
  if (NT === 'gram') body = gw.length ? `<div class="row" style="margin-bottom:12px"><button data-act="nclear" data-v="gw">문법 오답 비우기</button></div><div class="grid">${gw.map(q => `<div class="card"><span class="tag">${q.g.title}</span><p style="font-weight:500">${esc(q.text).replace('____', `<b style="color:var(--acc)">${esc(q.opts[q.ans])}</b>`)}</p><p class="small mute">${esc(q.exp)}</p><a href="#grammar-${q.g.id}">챕터 복습 →</a></div>`).join('')}</div>` : '<p class="mute">틀린 문법 문제가 없어요.</p>';
  return `<h2>오답노트</h2><div class="row" style="margin-bottom:16px">${tabs.map(t => `<button class="chip ${NT === t[0] ? 'on' : ''}" data-act="ntab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;
}

// ---------- 설정 ----------
function vPrefs() {
  const acc = [['en-US', '미국'], ['en-GB', '영국'], ['en-AU', '호주'], ['en-CA', '캐나다']];
  const has = l => voices.some(v => v.lang.replace('_', '-') === l);
  return `<h2>설정</h2><div class="grid" style="align-items:start">
<div class="card"><h3>발음</h3><p class="small mute">토익 LC에는 미국·영국·호주·캐나다 발음이 섞여 나와요. 바꿔 가며 들어보세요.</p>
 <div class="row">${acc.map(a => `<button class="chip ${S.acc === a[0] ? 'on' : ''}" data-act="acc" data-v="${a[0]}">${a[1]}${voices.length && !has(a[0]) ? ' (기기에 없음)' : ''}</button>`).join('')}</div>
 <label style="display:block;margin-top:16px">말하기 속도 <b id="ratev">${S.rate.toFixed(1)}</b>배<br><input id="rate" type="range" min="0.6" max="1.3" step="0.1" value="${S.rate}" style="width:100%;border:0"></label>
 <label class="row" style="margin-top:8px"><input type="checkbox" id="autosay" ${S.autoSay ? 'checked' : ''} style="min-height:auto;width:20px;height:20px"> 카드 넘길 때 자동으로 발음 듣기</label>
 <button data-act="say" data-t="The quarterly report will be distributed to all department heads." style="margin-top:10px">🔊 예문으로 테스트</button></div>
<div class="card"><h3>목표</h3>
 <label>하루 목표 (기초 DAY)<br><select id="goal">${[2, 3, 4, 5].map(n => `<option value="${n}" ${S.goalDays === n ? 'selected' : ''}>하루 ${n}과 (${n * 20}단어)${n === 2 ? ' · 최소' : ''}</option>`).join('')}</select></label>
 <label style="display:block;margin-top:12px">토익 시험일 (D-day)<br><input id="dday" type="date" value="${esc(S.dday)}"></label>
 <p class="small mute">학습 기록은 이 기기의 브라우저에만 저장돼요.</p>
 <button data-act="resetask" style="background:var(--bad);color:#fff;margin-top:8px">학습 기록 초기화</button></div></div>`;
}

// ---------- 라우터 ----------
const NAV = ['home', 'learn', 'list', 'quiz', 'listen', 'grammar', 'mock', 'notes', 'prefs'];
function render() {
  const h = location.hash.slice(1) || 'home';
  const base = h.startsWith('grammar') ? 'grammar' : NAV.includes(h) ? h : 'home';
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + base));
  if (base !== 'mock') clearInterval(M.timer);
  const v = {home:vHome, learn:vLearn, list:vList, quiz:vQuiz, listen:vListen, grammar:() => vGrammar(h.slice(8)), mock:vMock, notes:vNotes, prefs:vPrefs}[base];
  app.innerHTML = v();
}
let lastBase = '';
addEventListener('hashchange', () => {
  const b = location.hash.slice(1);
  if (T.playing && b !== 'list') { T.playing = false; hush(); }
  render();
  if (b !== lastBase) scrollTo(0, 0);
  lastBase = b;
});

// ---------- 이벤트 ----------
app.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, v = el.dataset.v;
  if (a !== 'flip') e.stopPropagation();
  switch (a) {
    case 'say': hush(); say(el.dataset.t); break;
    case 'star': S.star[el.dataset.w] ? delete S.star[el.dataset.w] : S.star[el.dataset.w] = 1; save(); render(); break;
    case 'flip': if (e.target.closest('button') && e.target.closest('button') !== el) return; L.flip = !L.flip; render(); break;
    case 'rate': rateCard(+v); break;
    case 'llv': L.lv = v; buildDeck(); render(); break;
    case 'dayGo': L.lv = 'basic'; L.day = +v; L.f = dayPct(+v) === 100 ? 'all' : 'todo'; L.init = 1; buildDeck(); location.hash = 'learn'; render(); scrollTo(0, 0); break;
    case 'dayTest': Q.lv = 'basic'; Q.day = +v; Q.type = 'mix'; Q.n = 20; startQuiz(); scrollTo(0, 0); break;
    case 'planMore': { const n = planMore(); render(); if (n) toast(`DAY ${n}을 오늘 목표에 추가했어요`); break; }
    case 'tlv': T.lv = v; render(); break;
    case 'unhide': el.classList.toggle('hide'); break;
    case 'play': T.playing = !T.playing; hush(); if (T.playing) playFrom(T.cur > 0 ? T.cur : 0); else { T.cur = -1; } render(); if (T.playing && T.cur >= 0) { const r = $('row' + T.cur); r && (r.style.outline = '3px solid var(--acc)'); } break;
    case 'qlv': Q.lv = v; render(); break;
    case 'qtype': Q.type = v; render(); break;
    case 'qn': Q.n = +v; render(); break;
    case 'qstart': startQuiz(); break;
    case 'qreset': Q.items = null; render(); break;
    case 'qretry': { const ws = Q.wrongs; Q.items = shuffle(ws).map(x => makeQ(x, Q.type === 'mix' ? shuffle(Object.keys(QT))[0] : Q.type)); Q.i = 0; Q.score = 0; Q.picked = null; Q.wrongs = []; render(); autoQ(); break; }
    case 'qpick': { if (Q.picked != null) return; const it = Q.items[Q.i]; Q.picked = +v; const ok = +v === it.ans; if (ok) Q.score++; else Q.wrongs.push(it.x); grade(it.x, ok); render(); if (it.type === 'blank') say(it.x.ex); break; }
    case 'lqmode': LQ.mode = v; render(); break;
    case 'lqlv': LQ.lv = v; render(); break;
    case 'lqn': LQ.n = +v; render(); break;
    case 'lqstart': startListen(); scrollTo(0, 0); break;
    case 'lqreset': LQ.items = null; hush(); render(); break;
    case 'lqplay': playLQ(); break;
    case 'lqslow': playLQ(true); break;
    case 'lqpick': { if (LQ.picked != null) return; const it = LQ.items[LQ.i]; LQ.picked = +v; const ok = +v === it.ans; if (ok) LQ.score++; else LQ.wrongs.push(it); grade(it.x, ok); render(); break; }
    case 'lqnext': LQ.i++; LQ.picked = null; render(); playLQ(); scrollTo(0, 0); break;
    case 'lqretry': { const ws = LQ.wrongs; LQ.items = shuffle(ws).map(it => { const all = shuffle([it.x, ...distract(it.x, 3, it.mode === 'word')]); return {x:it.x, mode:it.mode, all, ans:all.indexOf(it.x)}; }); LQ.i = 0; LQ.score = 0; LQ.picked = null; LQ.wrongs = []; render(); playLQ(); break; }
    case 'qnext': Q.i++; Q.picked = null; render(); autoQ(); scrollTo(0, 0); break;
    case 'gpick': gPick(el.dataset.k, +v); break;
    case 'greset': GRAMMAR.find(g => g.id === v).q.forEach((_, i) => delete G[v + ':' + i]); render(); break;
    case 'mlv': M.lv = v; render(); break;
    case 'mn': M.n = +v; render(); break;
    case 'mstart': startMock(); break;
    case 'mreset': M.qs = null; render(); break;
    case 'mpick': mPick(+v); break;
    case 'mnext': M.i++; M.picked = null; render(); if (M.i < M.qs.length) mTimer(); scrollTo(0, 0); break;
    case 'ntab': NT = v; render(); break;
    case 'nquiz': Q.lv = v; Q.type = 'mix'; startQuiz(); break;
    case 'nclear': S[v] = {}; save(); render(); toast('비웠어요'); break;
    case 'acc': S.acc = v; save(); render(); say('Welcome to the TOEIC listening test.'); break;
    case 'resetask': confirmBox('학습 기록(외운 단어, 오답, 별표, 실전 기록)을 모두 지울까요?', () => { const keep = {rate:S.rate, acc:S.acc, daily:S.daily, dday:S.dday, autoSay:S.autoSay}; S = {...DEF, box:{}, wrong:{}, star:{}, gw:{}, gok:{}, days:{}, mock:[], dayDone:{}, plan:null, goalDays:S.goalDays, ...keep}; L.deck = []; L.i = 0; L.init = 0; L.day = 0; save(); render(); toast('초기화했어요'); }); break;
  }
});
app.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'tq') { T.q = t.value; const pos = t.selectionStart; render(); const n = $('tq'); n.focus(); n.setSelectionRange(pos, pos); }
  if (t.id === 'rate') { S.rate = +t.value; $('ratev').textContent = S.rate.toFixed(1); save(); }
});
app.addEventListener('change', e => {
  const t = e.target, id = t.id;
  if (id === 'lday') { L.day = +t.value; buildDeck(); render(); }
  if (id === 'tday') { T.day = +t.value; render(); }
  if (id === 'qday') { Q.day = +t.value; }
  if (id === 'lqday') { LQ.day = +t.value; }
  if (id === 'goal') { S.goalDays = +t.value; S.plan = null; save(); toast(`하루 ${S.goalDays}과로 바꿨어요`); }
  if (id === 'lth') { L.th = t.value; buildDeck(); render(); }
  if (id === 'lf') { L.f = t.value; buildDeck(); render(); }
  if (id === 'tth') { T.th = t.value; render(); }
  if (id === 'thide') { T.hide = t.value; render(); }
  if (id === 'tko') T.ko = t.checked;
  if (id === 'tex') T.ex = t.checked;
  if (id === 'trep') T.rep = +t.value;
  if (id === 'autosay') { S.autoSay = t.checked; save(); }
  if (id === 'daily') { S.daily = +t.value; save(); }
  if (id === 'dday') { S.dday = t.value; save(); toast('시험일을 저장했어요'); }
});
addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const h = location.hash.slice(1);
  if (h === 'learn') {
    if (e.key === ' ') { e.preventDefault(); L.flip = !L.flip; render(); }
    if (L.flip && '123'.includes(e.key)) rateCard(+e.key - 1);
  }
  if (h === 'listen' && LQ.items && LQ.i < LQ.items.length) {
    if (e.key.toLowerCase() === 'r') { playLQ(); return; }
    if (e.key.toLowerCase() === 's') { playLQ(true); return; }
  }
  if ((h === 'listen' && LQ.items && LQ.picked == null) || (h === 'quiz' && Q.items && Q.picked == null) || (h === 'mock' && M.qs && M.picked == null)) {
    const i = 'abcd1234'.indexOf(e.key.toLowerCase()) % 4;
    if (i >= 0 && 'abcd1234'.includes(e.key.toLowerCase())) { const b = app.querySelectorAll('.opt')[i]; b && b.click(); }
  }
  if (e.key === 'Enter') { const n = app.querySelector('[data-act=qnext],[data-act=mnext],[data-act=lqnext]'); if (n) { e.preventDefault(); n.click(); } }
});
function confirmBox(msg, yes) {
  const d = document.createElement('div'); d.className = 'dlg';
  d.innerHTML = `<div class="card"><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button id="dno">취소</button><button id="dyes" style="background:var(--bad);color:#fff">지우기</button></div></div>`;
  document.body.append(d);
  d.querySelector('#dno').onclick = () => d.remove();
  d.querySelector('#dyes').onclick = () => { d.remove(); yes(); };
}

// ---------- 시작 ----------
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({S}));
const boot = d => { if (!load() && d && d.S) S = {...DEF, ...d.S}; lastBase = location.hash.slice(1); render(); };
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});
}

{
// ---------- 데이터 ----------
const LV = {basic:'기초', lv800:'800', lv900:'900'};
const W = [];
DAYS.forEach((d, i) => d.w.forEach(a => W.push({lv:'basic', day:i + 1, w:a[0], pos:a[1], ko:a[2], pr:a[3], mn:a[4], pic:a[5], ex:a[6], exKo:a[7], tip:a[8], th:d.t})));
for (const k in WORD_DATA) WORD_DATA[k].forEach(a => W.push({lv:k, day:0, w:a[0], pos:a[1], ko:a[2], pr:a[3], mn:a[4], pic:a[5], ex:a[6], exKo:a[7], tip:a[8], th:a[9]}));
// 파랭이 코스: 단어 파일이 있거나 비밀번호로 열었을 때만 켜져요. day는 101~130 (= 파랭이 DAY 1~30)
const hasDay = lv => lv === 'basic' || lv === 'nor' || lv === 'gi' || lv === 'gv';
const NB = 100, hasNor = typeof NORANGI !== 'undefined';
if (hasNor) {
  LV.nor = '파랭이';
  const base = Object.fromEntries(W.map(x => [x.w, x]));
  NORANGI.forEach(a => {
    const b = base[a[1]] || {}, e = typeof EXTRA_EX !== 'undefined' && EXTRA_EX[a[1]];  // 새 예문이 있으면 우선, 없으면 다른 코스의 같은 단어 예문을 빌려 써요
    const [pos, ex, exKo] = e || [b.pos || '', b.ex || '', b.exKo || ''];
    W.push({lv:'nor', day:NB + a[0], w:a[1], pos, ko:a[2], pr:b.pr || '', mn:e ? '' : b.mn || '', pic:e ? '' : b.pic || '', ex, exKo, tip:a[3], th:'파랭이'});
  });
}
const NN = hasNor ? Math.max(...NORANGI.map(a => a[0])) : 0;
// 기출 단어장: 파랭이와 같은 방식으로 열려요. day는 201~230 (= 기출 DAY 1~30)
const GB = 200, hasGi = typeof GICHUL !== 'undefined', hasGn = typeof GNOTE !== 'undefined';
if (hasGi) {
  LV.gi = '기출 단어장';
  const base = {};
  W.forEach(x => { if (!base[x.w] || !base[x.w].ex) base[x.w] = x; });  // 예문·발음은 다른 코스의 같은 단어에서 빌려 써요
  GICHUL.words.forEach(([d, w, pos, ko, tip]) => {
    const b = Object.hasOwn(base, w) ? base[w] : {};
    W.push({lv:'gi', day:GB + d, w, pos, ko, pr:b.pr || '', mn:b.mn || '', pic:b.pic || '', ex:b.ex || '', exKo:b.exKo || '', tip, th:'기출 단어장'});
  });
  // 변형 문제는 하루 3개씩 한 묶음, 총정리는 필기노트처럼 정리+암기로 보여줘요
  for (let d = 1; d <= Math.max(...GICHUL.words.map(a => a[0])); d++) GRAMMAR.push({id:'gi' + d, own:'gi', day:d, title:'기출 단어장 DAY ' + d, tag:'기출', q:GICHUL.quiz.filter(q => q[0] === d).map(q => q.slice(1))});
  GRAMMAR.push(Object.assign(GICHUL.sum, {own:'gi', lec:1}));
}
const NG = hasGi ? Math.max(...GICHUL.words.map(a => a[0])) : 0;
if (hasGn) GNOTE.forEach((g, n) => GRAMMAR.push(Object.assign(g, {own:'gn', lec:n + 1, tag:'필기노트', q:g.q.map(lecQ)})));
// 필기 단어장: 필기노트에 나오는 영어 단어. day는 301~ (= 필기 DAY 1~)
const VB = 300, hasGv = typeof GVOCA !== 'undefined', NV = hasGv ? GVOCA.length : 0;
if (hasGv) {
  LV.gv = '필기 단어장';
  const base = {};
  W.forEach(x => { if (!base[x.w] || (!base[x.w].mn && x.mn)) base[x.w] = x; });
  GVOCA.forEach((d, i) => {
    d.w.forEach(([w, pos, ko, ex, exKo, tip, g]) => {
      const o = Object.hasOwn(base, w) ? base[w] : {}, b = o.pos && o.pos[0] === pos[0] ? o : {};  // 품사가 다르면 발음·연상법이 달라서 빌리지 않아요
      W.push({lv:'gv', day:VB + i + 1, w, pos, ko, pr:b.pr || '', mn:b.mn || '', pic:b.pic || '', ex, exKo, tip, g, th:'필기 단어장'});
    });
    GRAMMAR.push({id:'gv' + (i + 1), own:'gv', day:i + 1, title:'필기 단어장 DAY ' + (i + 1), tag:'필기 단어', q:d.q.map(lecQ)});
  });
}
const lecSet = g => g.own === 'gn' ? GNOTE : g.own === 'gi' ? [GICHUL.sum] : LECTURE;
const byW = {};
W.forEach(x => { if (!Object.hasOwn(byW, x.w)) byW[x.w] = x; });
const uniq = x => byW[x.w] === x;  // 코스끼리 겹치는 단어는 '전체·오답·별표'에서 한 번만
const THEMES = [...new Set(W.filter(x => !hasDay(x.lv)).map(x => x.th))];
const ND = DAYS.length;
const GQ = [];
GRAMMAR.forEach(g => g.q.forEach((q, i) => GQ.push({g, i, key:g.id + ':' + i, text:q[0], opts:q[1], ans:q[2], exp:q[3]})));

// ---------- 저장 ----------
// 두 사람이 따로 기록해요. 이 기기를 쓰는 사람은 'toeic-who'에 저장
const PEOPLE = {gah:{n:'갛', c:'#1f6fd1'}, eun:{n:'은', c:'#e8553f'}};
const OLD_KEY = 'toeic900-v1';
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
let WHO = lsGet('toeic-who'); if (!Object.hasOwn(PEOPLE, WHO || '')) WHO = '';
const KEY = OLD_KEY + ':' + WHO;
const DEF = {box:{}, wrong:{}, star:{}, gw:{}, gok:{}, days:{}, mock:[], rate:0.9, acc:'en-US', daily:20, dday:'', autoSay:true, dayDone:{}, plan:null, goalDays:2, course:'nor'};
let S = {...DEF};
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v) S = {...DEF, ...v}; return !!v; } catch (e) { return false; } };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { store(); SYNC.changed(S); };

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
const streakOf = days => { let n = 0; const d = new Date(); if (!days[ds(d)]) d.setDate(d.getDate() - 1); while (days[ds(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const streak = () => streakOf(S.days);
const dday = () => S.dday ? Math.round((new Date(S.dday + 'T00:00') - new Date(today() + 'T00:00')) / 864e5) : null;
const toast = t => { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 1800); };
const lvChips = (cur, act, extra = [], skip = []) => [...Object.entries(LV).filter(e => !skip.includes(e[0])), ...extra].map(([k, v]) => `<button class="chip ${cur === k ? 'on' : ''}" data-act="${act}" data-v="${k}">${v}</button>`).join('');
// ---------- DAY 목표 ----------
const dayWords = d => W.filter(x => x.day === d);
const COURSE = {basic:{name:'기초', from:0, len:ND, per:'20'}, nor:{name:'파랭이', from:NB, len:NN, per:'약 40'}, gi:{name:'기출', from:GB, len:NG, per:'30'}, gv:{name:'필기 단어', from:VB, len:NV, per:'약 40'}};
const dayTitle = d => dayLv(d) === 'basic' ? DAYS[d - 1].t : dayLv(d) === 'gv' ? GVOCA[shortDay(d) - 1].t : '';
const dayLv = d => d > VB ? 'gv' : d > GB ? 'gi' : d > NB ? 'nor' : 'basic';
const shortDay = d => d - COURSE[dayLv(d)].from;
const dayName = d => (dayLv(d) === 'basic' ? '' : COURSE[dayLv(d)].name + ' ') + 'DAY ' + shortDay(d);
const nextDay = d => shortDay(d) === COURSE[dayLv(d)].len ? 0 : d + 1;
const inLv = (x, lv, day) => lv === 'all' ? uniq(x) : x.lv === lv && (!hasDay(lv) || !day || x.day === day);
const prt = x => x.pr ? `[${esc(x.pr)}]` : '';
const tipName = x => x.lv === 'nor' ? '함께 보기' : x.lv === 'gv' ? '필기 포인트' : x.lv === 'gi' ? '출제 포인트' : '토익 포인트';
const dayPct = d => { const a = dayWords(d); return Math.round(a.filter(x => known(x.w)).length / a.length * 100); };
const course = () => hasGv && S.course === 'gv' ? 'gv' : hasGi && S.course === 'gi' ? 'gi' : hasNor && S.course !== 'basic' ? 'nor' : 'basic';  // 오늘의 목표로 삼는 코스
const lvDays = lv => Array.from({length:COURSE[lv].len}, (_, i) => COURSE[lv].from + i + 1);
const firstDay = lv => hasDay(lv) ? lvDays(lv).find(d => !S.dayDone[d]) || 0 : 0;
function plan() {
  const co = course();
  if (!S.plan || S.plan.date !== today() || (S.plan.co || 'basic') !== co) {
    S.plan = {date:today(), co, days:lvDays(co).filter(d => !S.dayDone[d]).slice(0, S.goalDays)}; save();
  }
  return S.plan.days;
}
function planMore() {
  const p = plan(), d = lvDays(course()).find(d => !S.dayDone[d] && !p.includes(d));
  if (d) { p.push(d); save(); }
  return d || 0;
}
function checkDay(w) {
  W.filter(x => x.w === w && x.day && !S.dayDone[x.day]).forEach(({day:d}) => {
    if (dayWords(d).every(x => known(x.w))) { S.dayDone[d] = today(); save(); toast(`${dayName(d)} 완료! 🎉`); }
  });
}
const daySel = (id, cur, lv = 'basic') => {
  const opt = (n, t) => `<option value="${n}" ${cur === n ? 'selected' : ''}>DAY ${shortDay(n)}${t} ${S.dayDone[n] ? '✓' : dayPct(n) ? dayPct(n) + '%' : ''}</option>`;
  return `<select id="${id}" aria-label="DAY 선택"><option value="0">DAY 전체 (${W.filter(x => x.lv === lv).length}단어)</option>${lvDays(lv).map(n => opt(n, ' · ' + (dayTitle(n) || dayWords(n).length + '단어'))).join('')}</select>`;
};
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
  if (lang.startsWith('en')) u.text = u.text.replace(/\([^)]*[가-힣][^)]*\)|\+?\s*[가-힣]+/g, '').trim();  // be known for (이유) → 영어만 읽기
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
function distract(word, n, samePos, needEx) {
  // 뜻이 겹치는 단어(예: entirely·completely)는 보기에서 빼서 정답이 둘이 되지 않게 해요
  const ks = x => x.ko.replace(/\([^)]*\)/g, '').split(/[,;\/]/).map(t => t.replace(/[~\s.]/g, '')).filter(Boolean);
  const mine = ks(word), ok = x => x.w !== word.w && !ks(x).some(k => mine.includes(k)) && (!needEx || x.ex && !(word.g && x.g === word.g));
  let pool = W.filter(x => x.lv === word.lv && (!samePos || x.pos === word.pos) && ok(x));
  if (pool.length < n) pool = W.filter(x => uniq(x) && (!samePos || x.pos[0] === word.pos[0]) && ok(x));
  if (pool.length < n) pool = W.filter(x => uniq(x) && ok(x));
  const out = [];
  for (const x of shuffle(pool)) { if (out.length === n) break; if (!out.some(o => ks(o).some(k => ks(x).includes(k)))) out.push(x); }
  return out;
}
function grade(word, ok) {
  if (ok) S.box[word.w] = Math.min(3, box(word.w) + 1);
  else { S.box[word.w] = 0; S.wrong[word.w] = (S.wrong[word.w] || 0) + 1; }
  tick(); checkDay(word.w);
}

// ---------- 파랭이 열기 ----------
const lockCard = () => `<section class="card" id="lock" style="margin-bottom:20px;border:3px solid var(--blue)">
 <h3>🔒 ${hasNor ? '새 자료 열기: ' + [hasGi ? '' : '기출 단어장', hasGn ? '' : '필기노트', hasGv ? '' : '필기 단어장'].filter(Boolean).join(' · ') : '파랭이 · 기출 단어장 · 필기노트 · 필기 단어장 열기'}</h3><p style="margin:0 0 12px">${hasNor ? '자료가 추가됐어요. 파랭이 비밀번호를 한 번만 더 입력해 주세요. 학습 기록은 그대로 있어요.' : '비밀번호는 이 기기에서 한 번만 입력하면 돼요.'}</p>
 <form id="lockf" class="row"><input id="lockpw" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="비밀번호" aria-label="파랭이 비밀번호" style="flex:1;min-width:180px"><button class="pri" id="lockb">열기</button></form>
 <p id="lockm" class="small" role="status" style="margin:8px 0 0;color:var(--bad)"></p></section>`;
const unlocked = hasNor && hasGi && hasGn && hasGv;
const lockLink = () => unlocked ? '' : `<a href="#home"><button class="chip">🔒 ${hasNor ? '새 자료' : '파랭이·기출'} 열기</button></a>`;
app.addEventListener('submit', async e => {
  if (e.target.id !== 'lockf') return;
  e.preventDefault();
  const b = $('lockb'), m = $('lockm'), pw = $('lockpw').value;
  if (!pw.trim()) { m.textContent = '비밀번호를 입력해 주세요.'; return; }
  b.disabled = true; b.textContent = '여는 중…'; m.textContent = '';
  try { await PARAENGI.open(pw); if (!hasNor) S.course = 'nor'; save(); location.reload(); }
  catch (err) {
    b.disabled = false; b.textContent = '열기';
    m.textContent = err.message === 'password' ? '비밀번호가 맞지 않아요. 다시 확인해 주세요.' : err.message === 'load' || err instanceof TypeError ? '단어 파일을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.' : '이 브라우저에 저장하지 못했어요. 시크릿 모드라면 일반 창에서 열어 주세요.';
  }
});

// ---------- 홈 ----------
const dayMap = (lv, act, cur, p = []) => `<div class="days">${lvDays(lv).map(n => { const ok = S.dayDone[n], pc = dayPct(n); return `<button class="dt ${ok ? 'done' : ''} ${n === cur || p.includes(n) ? 'today' : ''}" data-act="${act}" data-v="${n}" title="${esc(dayTitle(n) || dayName(n))}" style="${!ok && pc ? `background:linear-gradient(to top,var(--soft2) ${pc}%,var(--card) ${pc}%)` : ''}"><b>DAY ${shortDay(n)}</b><span>${lv === 'basic' ? DAYS[n - 1].t.split('·')[0] : dayWords(n).length + '단어'}</span></button>`; }).join('')}</div>`;
function vHome() {
  const TW = W.filter(x => x.lv !== 'nor' && x.lv !== 'gi' && x.lv !== 'gv'), tw = TW[Math.floor(new Date(today() + 'T00:00') / 864e5) % TW.length];
  const p = plan(), goal = S.goalDays, doneT = p.filter(d => S.dayDone[d]).length;
  const co = course(), all = lvDays(co), short = shortDay, title = COURSE[co].name;
  const doneAll = all.filter(d => S.dayDone[d]).length, rem = all.length - doneAll, d = dday();
  const need = Math.ceil(rem / goal), fin = new Date();
  fin.setDate(fin.getDate() + (doneT >= p.length ? need : need - 1));
  let pace = rem ? `하루 ${goal}과씩이면 <b>${fin.getMonth() + 1}월 ${fin.getDate()}일</b>에 ${title} ${W.filter(x => x.lv === co).length}단어 완주!` : `${title} ${all.length}일 코스 완주! 이제 800·900 단어로 넘어가요.`;
  if (rem && d != null && d > 0 && need > d) pace += ` <span style="color:var(--acc)">시험 전에 끝내려면 하루 ${Math.ceil(rem / d)}과가 필요해요.</span>`;
  const gDone = GQ.filter(q => S.gok[q.key]).length;
  const stats = [[`${doneT}<small class="small">/${p.length || goal}과</small>`, '오늘 목표'], [`${doneAll}<small class="small">/${all.length}</small>`, '완료한 DAY'], [streak() + '일', '연속 학습'], [d == null ? '–' : d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : '종료', '시험까지']];
  const steps = [['learn', `${title} DAY ${p.map(short).join('·') || '–'} 카드 암기`, '뜻과 예문 보며 외웠어요 체크'], ['list', '전체 암기 틀어두기', '이동하며 귀로 반복'], ['quiz', 'DAY 테스트', '80% 넘으면 다음 과로'], ['grammar', '문법 1챕터', '핵심 정리 + 문제'], ['mock', 'Part 5 실전', '문제당 20초 연습'], ['notes', '오답노트', '틀린 것만 다시']];
  const planCard = n => { const pc = dayPct(n), ok = S.dayDone[n]; return `<div class="card" style="padding:16px">
   <div class="row" style="justify-content:space-between"><b class="big" style="font-size:22px;margin:0">DAY ${short(n)}</b><span class="tag">${ok ? '완료 ✓' : pc + '%'}</span></div>
   <div class="mute small">${dayTitle(n) || COURSE[dayLv(n)].name} · ${dayWords(n).length}단어</div>
   <div class="prog" style="margin:10px 0"><i style="width:${ok ? 100 : pc}%;${ok ? 'background:var(--ok)' : ''}"></i></div>
   <div class="row"><button class="pri" data-act="dayGo" data-v="${n}">외우기</button><button data-act="dayTest" data-v="${n}">테스트</button></div></div>`; };
  const coBtn = hasNor || hasGi || hasGv ? `<div class="row" style="margin-bottom:12px">${Object.keys(COURSE).filter(k => COURSE[k].len).map(k => [k, COURSE[k].name + ' 코스']).map(([k, v]) => `<button class="chip ${co === k ? 'on' : ''}" data-act="course" data-v="${k}">${v}</button>`).join('')}</div>` : '';
  return `
${unlocked ? '' : lockCard()}
<section class="hero">
 <div>
  <div class="row" style="margin-bottom:10px"><span class="tag"><i class="du-key" style="background:${PEOPLE[WHO].c}"></i>${PEOPLE[WHO].n}의 기록</span>${syncChip()}</div>${coBtn}<p class="tag">오늘의 목표 · 하루 ${goal}과</p>
  <h1>${p.length ? `오늘은 ${co === 'basic' ? '' : title + ' '}DAY ${p.map(short).join(' · DAY ')}` : `${title} ${all.length}일 완주! 🎉`}</h1>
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
${duelCard()}
${['gv', 'gi', 'nor', 'basic'].filter(lv => COURSE[lv].len && (lv !== 'gi' && lv !== 'gv' || co === lv)).map(lv => `<section class="card" style="margin-top:24px">
 <div class="row" style="justify-content:space-between"><h3 style="margin:0">${COURSE[lv].name} ${COURSE[lv].len}일 지도</h3><span class="small mute">${W.filter(x => x.lv === lv).length}단어 · 칸을 누르면 바로 외우기</span></div>
 <div style="margin-top:12px">${dayMap(lv, 'dayGo', 0, p)}</div>
</section>`).join('')}
<section style="margin-top:24px" class="grid">
 <div class="card"><h3>수준별 진도</h3>${Object.entries(LV).map(([lv, n]) => { const a = W.filter(x => x.lv === lv), kk = a.filter(x => known(x.w)).length; return `<div style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>${n} 단어</b><span class="mute small">${kk}/${a.length}</span></div><div class="prog"><i style="width:${kk / a.length * 100}%"></i></div></div>`; }).join('')}
  <div style="margin:14px 0"><div class="row" style="justify-content:space-between"><b>문법 문제</b><span class="mute small">${gDone}/${GQ.length}</span></div><div class="prog"><i style="width:${gDone / GQ.length * 100}%;background:var(--acc)"></i></div></div></div>
 <div class="card"><h3>하루 학습 루틴</h3><ol style="padding-left:1.2em;margin:0">${steps.map(s => `<li style="margin:8px 0"><a href="#${s[0]}"><b>${s[1]}</b></a> <span class="mute small">— ${s[2]}</span></li>`).join('')}</ol></div>
</section>`;
}


// ---------- 단어 암기 (플래시카드) ----------
const L = {lv:'basic', day:0, th:'', f:'todo', deck:[], i:0, flip:false, hist:[]};
function buildDeck() {
  if (!L.init) { L.lv = course(); L.day = plan()[0] || firstDay(L.lv); } L.init = 1;
  let a = W.filter(x => inLv(x, L.lv, L.day) && (hasDay(L.lv) || !L.th || x.th === L.th));
  if (L.f === 'todo') a = a.filter(x => !known(x.w));
  if (L.f === 'star') a = a.filter(x => S.star[x.w]);
  L.deck = shuffle(a).sort((p, q) => box(p.w) - box(q.w)); L.i = 0; L.flip = false; L.hist = [];
}
function vLearn() {
  if (!L.deck.length && L.i === 0) buildDeck();
  const c = L.deck[L.i];
  const top = `<h2>단어 암기</h2>
<div class="row">${lvChips(L.lv, 'llv', [['all', '전체']])}${lockLink()}</div>
<div class="row" style="margin:10px 0 18px">
 ${hasDay(L.lv) ? daySel('lday', L.day, L.lv) : `<select id="lth" aria-label="테마"><option value="">모든 테마</option>${THEMES.map(t => `<option ${L.th === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`}
 <select id="lf" aria-label="범위"><option value="todo" ${L.f === 'todo' ? 'selected' : ''}>아직 못 외운 단어</option><option value="all" ${L.f === 'all' ? 'selected' : ''}>모든 단어</option><option value="star" ${L.f === 'star' ? 'selected' : ''}>별표 단어</option></select>
</div>`;
  const back = L.hist.length ? '<button data-act="lback">← 이전 단어</button>' : '';
  if (!c) return top + `<div class="card" style="text-align:center"><div class="pic">🎉☁️</div><h3>${hasDay(L.lv) && L.day ? dayName(L.day) + ' 단어를 다 외웠어요!' : '이 범위는 다 외웠어요!'}</h3><p class="mute">테스트로 확인하고 다음 과로 넘어가요.</p><div class="row" style="justify-content:center">${back}${hasDay(L.lv) && L.day ? `<button class="pri" data-act="dayTest" data-v="${L.day}">${dayName(L.day)} 테스트</button>${nextDay(L.day) ? `<button class="hot" data-act="dayGo" data-v="${nextDay(L.day)}">${dayName(nextDay(L.day))} 시작 →</button>` : ''}` : '<a href="#quiz"><button class="pri">퀴즈로 확인하기</button></a>'}</div></div>`;
  return top + `
<div class="row small mute" style="justify-content:space-between;margin-bottom:6px"><span>${L.i + 1} / ${L.deck.length}</span><span>${boxDot(c.w)} ${boxLabel(c.w)} · ${c.day ? dayName(c.day) + ' ' : ''}${c.lv === 'nor' || c.lv === 'gi' ? '' : c.lv === 'gv' ? esc(dayTitle(c.day)) : c.th}</span></div>
<div class="prog" style="margin-bottom:14px"><i style="width:${(L.i) / L.deck.length * 100}%"></i></div>
<div class="card flash" data-act="flip" style="max-width:720px;margin:auto">
 <div class="row" style="justify-content:space-between"><span class="tag">${c.day ? dayName(c.day) : LV[c.lv]}${c.pos ? ' · ' + esc(c.pos) : ''}</span><div class="row"><button class="ico" data-act="star" data-w="${esc(c.w)}" aria-label="별표">${S.star[c.w] ? '★' : '☆'}</button></div></div>
 ${c.pic ? `<div class="pic">${c.pic}</div>` : ''}
 <div class="word"${c.pic ? '' : ' style="margin-top:auto"'}>${esc(c.w)}</div>
 ${c.pr ? `<p style="text-align:center;margin:0" class="mute">${prt(c)}</p>` : ''}
 <button class="bigsay" data-act="say" data-t="${esc(c.w)}" aria-label="발음 듣기">🔊 듣기</button>
 ${L.flip ? `
 <p class="big" style="text-align:center;font-size:30px;margin:6px 0;color:var(--blue)">${esc(c.ko)}</p>
 ${c.mn ? `<div class="mn">💡 <b>연상법</b> ${esc(c.mn)}</div>` : ''}
 ${c.ex ? `<div class="exs"><span class="tag">토익 예문</span><br>${hl(c.ex)}<br><span class="mute small">${esc(c.exKo)}</span><button class="bigsay ex" data-act="say" data-t="${esc(plain(c.ex))}" aria-label="예문 듣기">🔊 예문 듣기</button></div>` : ''}
 ${c.tip ? `<div class="tip small"><b>${tipName(c)}</b> ${esc(c.tip)}</div>` : ''}${c.ex ? '' : '<div style="margin-bottom:auto"></div>'}` : `<p style="text-align:center;margin-top:auto" class="mute">카드를 눌러 뜻${c.mn ? '과 연상법' : ''} 보기 (스페이스)</p>`}
</div>
<div class="row" style="justify-content:center;margin-top:16px">
 ${L.flip ? `<button data-act="rate" data-v="0" style="background:var(--bad);color:#fff">몰라요 (1)</button><button data-act="rate" data-v="1">헷갈려요 (2)</button><button class="pri" data-act="rate" data-v="2">외웠어요 (3)</button>`
 : `<button class="pri" data-act="flip">뜻 보기</button>`}
</div>
${back ? `<div class="row" style="justify-content:center;margin-top:10px">${back}</div>` : ''}`;
}
function rateCard(v) {
  const c = L.deck[L.i]; if (!c) return;
  L.hist.push({w:c.w, box:S.box[c.w], wrong:S.wrong[c.w], done:{...S.dayDone}, pushed:v < 2});
  if (v === 0) { S.box[c.w] = 0; S.wrong[c.w] = (S.wrong[c.w] || 0) + 1; L.deck.push(c); }
  else if (v === 1) { S.box[c.w] = 1; L.deck.push(c); }
  else S.box[c.w] = Math.max(2, Math.min(3, box(c.w) + 1));
  tick(); checkDay(c.w); L.i++; L.flip = false; render();
  const n = L.deck[L.i]; if (n && S.autoSay) say(n.w);
}

// 이전 단어로: 방금 매긴 평가를 되돌려서 다시 고를 수 있게 해요
function backCard() {
  const h = L.hist.pop(); if (!h) return;
  if (h.pushed) L.deck.pop();
  const put = (o, v) => { if (v === undefined) delete o[h.w]; else o[h.w] = v; };
  put(S.box, h.box); put(S.wrong, h.wrong); S.dayDone = h.done; save();
  L.i--; L.flip = true; hush(); render();
}

// ---------- 전체 암기 (단어장 + 틀어두기) ----------
const T = {lv:'basic', day:0, th:'', q:'', hide:'none', ko:true, ex:true, rep:2, playing:false, cur:-1};
const listWords = () => W.filter(x => inLv(x, T.lv, T.day) && (hasDay(T.lv) || !T.th || x.th === T.th) && (!T.q || (x.w + x.ko).toLowerCase().includes(T.q.toLowerCase())));
function vList() {
  const a = listWords();
  return `<h2>전체 암기</h2>
<p class="mute">'틀어두기'를 누르면 단어 → 뜻 → 예문 순서로 자동으로 읽어줘요. 출퇴근길에 귀로 외워 보세요.</p>
<div class="row">${lvChips(T.lv, 'tlv', [['all', '전체']])}${lockLink()}</div>
<div class="row" style="margin:10px 0">
 <input id="tq" type="search" placeholder="단어·뜻 검색" value="${esc(T.q)}" style="flex:1;min-width:160px" aria-label="검색">
 ${hasDay(T.lv) ? daySel('tday', T.day, T.lv) : `<select id="tth" aria-label="테마"><option value="">모든 테마</option>${THEMES.map(t => `<option ${T.th === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`}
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
 <div><span class="en ${T.hide === 'en' ? 'hide' : ''}" data-act="unhide">${esc(x.w)}</span> <span class="small mute">${prt(x)} ${esc(x.pos)}</span></div>
 <div class="ko ${T.hide === 'ko' ? 'hide' : ''}" data-act="unhide">${esc(x.ko)} <span class="small mute">${x.pic}</span>${(x.lv === 'gi' || x.lv === 'gv') && x.tip ? `<div class="small mute">${esc(x.tip)}</div>` : ''}</div>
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
  if (T.ex && x.ex) seq.push([x.ex]);
  const next = k => { if (!T.playing) return; if (k >= seq.length) { setTimeout(() => playFrom(i + 1), 700); return; } say(seq[k][0], seq[k][1], () => setTimeout(() => next(k + 1), 350)); };
  next(0);
}

// ---------- 문제 앞뒤로 이동 ----------
// 이미 푼 문제는 고른 답이 item.pk에 남아 있어서, 돌아가도 다시 채점되지 않아요
const prevBtn = (i, act) => i > 0 ? `<button data-act="${act}" style="margin-top:14px">← 이전 문제</button>` : '';
function moveQ(st, items, d) {
  st.i = Math.max(0, st.i + d);
  const it = items[st.i]; st.picked = it && it.pk != null ? it.pk : null;
  hush(); render(); scrollTo(0, 0);
  return it && st.picked == null;  // 아직 안 푼 문제인가
}

// ---------- 단어 퀴즈 ----------
const QT = {mean:'뜻 고르기', word:'단어 고르기', listen:'듣고 고르기', blank:'빈칸 채우기 (Part 5)'};
const Q = {lv:'basic', day:0, type:'mean', n:10, items:null, i:0, score:0, picked:null, wrongs:[]};
function makeQ(x, type) {
  const ds_ = distract(x, 3, type === 'blank', type === 'blank');
  const all = shuffle([x, ...ds_]);
  return {x, type, all, ans:all.indexOf(x)};
}
const qType = x => Q.type === 'mix' ? shuffle(Object.keys(QT).filter(k => k !== 'blank' || x.ex))[0] : Q.type;
function startQuiz() {
  let pool = W.filter(x => Q.lv === 'wrong' ? uniq(x) && S.wrong[x.w] : Q.lv === 'star' ? uniq(x) && S.star[x.w] : inLv(x, Q.lv, Q.day));
  if (Q.type === 'blank') pool = pool.filter(x => x.ex);
  if (!pool.length) { toast(Q.type === 'blank' ? '이 범위에는 예문이 있는 단어가 없어요' : '문제를 낼 단어가 없어요'); return; }
  pool = shuffle(pool).sort((a, b) => box(a.w) - box(b.w)).slice(0, Q.n);
  Q.items = shuffle(pool).map(x => makeQ(x, qType(x)));
  Q.i = 0; Q.score = 0; Q.picked = null; Q.wrongs = [];
  location.hash = 'quiz'; render(); autoQ();
}
const autoQ = () => { const it = Q.items && Q.items[Q.i]; if (it && (it.type === 'listen' || it.type === 'mean')) say(it.x.w); };
function vQuiz() {
  if (!Q.items) return `<h2>단어 퀴즈</h2>
<div class="card" style="max-width:720px">
 <h3>범위</h3><div class="row">${lvChips(Q.lv, 'qlv', [['all', '전체'], ['wrong', '오답만'], ['star', '별표']])}${lockLink()}</div>${hasDay(Q.lv) ? `<div style="margin-top:10px">${daySel('qday', Q.day, Q.lv)}</div>` : ''}
 <h3 style="margin-top:18px">유형</h3><div class="row">${[...Object.entries(QT), ['mix', '섞어서']].map(([k, v]) => `<button class="chip ${Q.type === k ? 'on' : ''}" data-act="qtype" data-v="${k}">${v}</button>`).join('')}</div>
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 20, 30, 40].map(n => `<button class="chip ${Q.n === n ? 'on' : ''}" data-act="qn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <p class="small mute">빈칸 채우기는 실제 토익 Part 5처럼 문장 속에서 알맞은 어휘를 고르는 문제예요. 보기는 기본형으로 보여요.</p>
 <button class="pri" data-act="qstart" style="margin-top:8px;width:100%">퀴즈 시작</button>
</div>`;
  if (Q.i >= Q.items.length) {
    const p = Math.round(Q.score / Q.items.length * 100);
    return `<h2>${hasDay(Q.lv) && Q.day ? dayName(Q.day) + ' 테스트 결과' : '퀴즈 결과'}</h2><div class="card" style="max-width:720px">
<div class="stat" style="font-size:56px">${Q.score} / ${Q.items.length}</div><p class="mute">정답률 ${p}% ${p >= 90 ? '— 900점 페이스예요!' : p >= 70 ? '— 조금만 더! 오답만 다시 풀어봐요.' : '— 카드로 연상법을 한 번 더 보고 오세요.'}</p>
${Q.wrongs.length ? `<h3>틀린 단어</h3><div class="list">${Q.wrongs.map(x => `<div class="li" style="background:var(--soft)">${boxDot(x.w)}<div class="en">${esc(x.w)}</div><div>${esc(x.ko)}</div>${sayBtn(x.w, '🔊')}</div>`).join('')}</div>` : '<p>전부 맞혔어요! 🎉</p>'}
${hasDay(Q.lv) && Q.day && S.dayDone[Q.day] ? `<p><b>${dayName(Q.day)} 완료!</b> ${nextDay(Q.day) ? `<button class="hot" data-act="dayGo" data-v="${nextDay(Q.day)}">${dayName(nextDay(Q.day))} 외우러 가기 →</button>` : ''}</p>` : hasDay(Q.lv) && Q.day ? `<p class="mute small">${dayName(Q.day)}의 ${dayWords(Q.day).length}단어를 모두 '외움' 이상으로 만들면 완료돼요 (현재 ${dayPct(Q.day)}%).</p>` : ''}
<div class="row" style="margin-top:16px">${Q.wrongs.length ? '<button class="hot" data-act="qretry">틀린 것만 다시</button>' : ''}<button class="pri" data-act="qstart">같은 설정으로 다시</button><button data-act="qprev">← 문제 다시 보기</button><button data-act="qreset">설정 바꾸기</button></div></div>`;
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
${done ? `<div style="margin-top:14px" class="exs"><b>${esc(x.w)}</b> ${prt(x)} ${esc(x.ko)} ${x.ex ? sayBtn(x.ex, '🔊 예문') : ''}${x.mn ? `<div class="small" style="margin-top:6px">💡 ${esc(x.mn)}</div>` : ''}${x.ex ? `<div class="small mute" style="margin-top:4px">${hl(x.ex)}</div>` : x.tip ? `<div class="small mute" style="margin-top:4px">${tipName(x)}: ${esc(x.tip)}</div>` : ''}</div>
<button class="pri" data-act="qnext" style="width:100%;margin-top:14px">다음 문제 →</button>` : ''}${prevBtn(Q.i, 'qprev')}</div>`;
}

// ---------- 듣기 퀴즈 ----------
const LQ = {lv:'basic', day:0, mode:'word', n:10, items:null, i:0, score:0, picked:null, wrongs:[], plays:0};
function startListen() {
  let pool = W.filter(x => LQ.lv === 'wrong' ? uniq(x) && S.wrong[x.w] : inLv(x, LQ.lv, LQ.day));
  if (LQ.mode === 'sent') pool = pool.filter(x => x.ex);
  if (pool.length < 4) { toast('문제를 낼 단어가 부족해요'); return; }
  pool = shuffle(pool).sort((a, b) => box(a.w) - box(b.w)).slice(0, LQ.n);
  LQ.items = shuffle(pool).map(x => { const mode = LQ.mode === 'mix' ? (!x.ex || Math.random() < .5 ? 'word' : 'sent') : LQ.mode; const all = shuffle([x, ...distract(x, 3, mode === 'word' && !!x.pos, mode === 'sent')]); return {x, mode, all, ans:all.indexOf(x)}; });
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
 <h3 style="margin-top:18px">범위</h3><div class="row">${lvChips(LQ.lv, 'lqlv', [['all', '전체'], ['wrong', '오답만']])}${lockLink()}</div>
 ${hasDay(LQ.lv) ? `<div style="margin-top:10px">${daySel('lqday', LQ.day, LQ.lv)}</div>` : ''}
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 20, 30, 40].map(n => `<button class="chip ${LQ.n === n ? 'on' : ''}" data-act="lqn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <p class="small mute">발음 국가(미국·영국·호주·캐나다)는 설정에서 바꿀 수 있어요. 단축키: R 다시 듣기 · S 천천히 · A~D 답 고르기 · Enter 다음</p>
 <button class="pri" data-act="lqstart" style="margin-top:8px;width:100%">🎧 듣기 시작</button>
</div>`;
  if (LQ.i >= LQ.items.length) {
    const p = Math.round(LQ.score / LQ.items.length * 100);
    return `<h2>듣기 퀴즈 결과</h2><div class="card" style="max-width:720px">
<div class="stat" style="font-size:56px">${LQ.score} / ${LQ.items.length}</div><p class="mute">정답률 ${p}% · 다시 듣기 ${LQ.plays - LQ.items.length}번 ${p >= 90 ? '— 귀가 트였어요!' : '— 틀린 단어는 전체 암기에서 틀어두기로 반복해 보세요.'}</p>
${LQ.wrongs.length ? `<h3>못 알아들은 것</h3><div class="list">${LQ.wrongs.map(it => `<div class="li" style="background:var(--soft)">${boxDot(it.x.w)}<div><span class="en">${esc(it.x.w)}</span> <span class="small mute">${prt(it.x)}</span>${it.mode === 'sent' ? `<div class="small">${hl(it.x.ex)}</div>` : ''}</div><div>${esc(it.mode === 'sent' ? it.x.exKo : it.x.ko)}</div>${sayBtn(lqText(it), '🔊')}</div>`).join('')}</div>` : '<p>전부 알아들었어요! 🎉</p>'}
<div class="row" style="margin-top:16px">${LQ.wrongs.length ? '<button class="hot" data-act="lqretry">틀린 것만 다시</button>' : ''}<button class="pri" data-act="lqstart">같은 설정으로 다시</button><button data-act="lqprev">← 문제 다시 보기</button><button data-act="lqreset">설정 바꾸기</button></div></div>`;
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
  ${done ? (it.mode === 'word' ? `<div class="word" style="font-size:40px">${esc(x.w)}</div><p class="mute">${prt(x)} ${esc(x.pos)}</p>` : `<p class="qtext">${hl(x.ex)}</p>`) : ''}
 </div>
 <div style="margin-top:14px">${optsHTML(opts, LQ.picked, it.ans, 'lqpick')}</div>
 ${done ? `<div style="margin-top:14px" class="exs"><b>${esc(x.w)}</b> ${esc(x.ko)}${x.mn ? `<div class="small" style="margin-top:6px">💡 ${esc(x.mn)}</div>` : ''}${it.mode === 'word' && x.ex ? `<div class="small mute" style="margin-top:4px">${hl(x.ex)} ${sayBtn(x.ex, '🔊')}</div>` : ''}</div>
 <button class="pri" data-act="lqnext" style="width:100%;margin-top:14px">다음 문제 →</button>` : ''}${prevBtn(LQ.i, 'lqprev')}
</div>`;
}

// ---------- 문법 ----------
const G = {};  // 문제별 선택 기록 (화면용)
const gCards = g => `<div class="grid">${g.q.map((q, i) => { const k = g.id + ':' + i, p = G[k]; return `<div class="card"><p class="qtext" style="font-size:18px">${i + 1}. ${esc(q[0])}</p>${optsHTML(q[1].map(esc), p, q[2], 'gpick" data-k="' + k)}
 ${p != null ? `<div class="exs small" style="margin-top:10px">${p === q[2] ? '⭕ 정답!' : '❌ 정답은 ' + 'ABCD'[q[2]]} — ${esc(q[3])}</div>` : ''}</div>`; }).join('')}</div>`;

// ---------- 문법 총정리 8강 (정리 → 암기 → 문제) ----------
// 암기 기록은 S.box에 'lec:'을 붙여 저장해서 기기 연동에도 함께 들어가요
const LC = {id:'', tab:'note', hide:true, items:null, m:0, i:0, picked:null, miss:0};
const memKey = (g, m, c) => 'lec:' + g.id + ':' + m + ':' + c[0];
const memOk = (g, m) => g.mem[m].c.filter(c => box(memKey(g, m, c))).length;
const memAll = g => g.mem.reduce((n, d) => n + d.c.length, 0);
const memDone = g => g.mem.reduce((n, _, m) => n + memOk(g, m), 0);
function startMem(m) {
  const g = GRAMMAR.find(x => x.id === LC.id), d = g.mem[m];
  LC.m = m; LC.i = 0; LC.miss = 0; LC.picked = null;
  LC.items = shuffle(d.c).sort((a, b) => box(memKey(g, m, a)) - box(memKey(g, m, b))).map(c => memQ(d, c));
}
const memQ = (d, c) => { const opts = shuffle([c[1], ...shuffle([...new Set(d.c.map(x => x[1]))].filter(x => x !== c[1])).slice(0, 3)]); return {c, opts, ans:opts.indexOf(c[1])}; };
function memPick(v) {
  const g = GRAMMAR.find(x => x.id === LC.id), it = LC.items && LC.items[LC.i];
  if (!it || LC.picked != null) return;
  const k = memKey(g, LC.m, it.c); LC.picked = v;
  if (v === it.ans) S.box[k] = Math.min(3, box(k) + 1);
  else { S.box[k] = 0; LC.miss++; LC.items.push(memQ(g.mem[LC.m], it.c)); }  // 틀리면 맨 뒤에 한 번 더
  tick(); render();
}
function vMem(g) {
  if (!LC.items) return `<div class="row" style="margin-bottom:12px"><span class="mute small" style="flex:1;min-width:200px">가려진 답을 떠올린 뒤 눌러서 확인하고, 테스트로 마무리하세요.</span><button class="chip ${LC.hide ? 'on' : ''}" data-act="lchide">${LC.hide ? '답 모두 보기' : '답 가리기'}</button></div>
${g.mem.map((d, m) => `<section class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${d.t}</h3><span class="small mute">${memOk(g, m)}/${d.c.length} 외움</span></div>
 <div class="mn small" style="margin:12px 0">💡 ${esc(d.tip)}</div>
 <div class="grid" style="gap:8px">${d.c.map(c => `<div class="exs"><div style="font-weight:700">${box(memKey(g, m, c)) ? '<span style="color:var(--ok)" title="외움">✓</span> ' : ''}${esc(c[0])}</div><div class="${LC.hide ? 'hide' : ''}" data-act="unhide">${esc(c[1])}${c[2] ? ` <span class="small mute">${esc(c[2])}</span>` : ''}</div></div>`).join('')}</div>
 <button class="pri" data-act="memgo" data-v="${m}" style="margin-top:14px;width:100%">암기 테스트 (${d.c.length}개)</button></section>`).join('')}`;
  const d = g.mem[LC.m], it = LC.items[LC.i];
  if (!it) return `<div class="card" style="max-width:720px;margin:auto;text-align:center"><div class="pic">🎉</div><h3>${d.t} 완료!</h3><p class="mute">${LC.miss ? `${LC.miss}번 틀렸지만 모두 다시 맞혔어요.` : '한 번에 다 맞혔어요!'}</p>
 <div class="row" style="justify-content:center"><button data-act="memgo" data-v="${LC.m}">다시 테스트</button>${g.mem[LC.m + 1] ? `<button class="pri" data-act="memgo" data-v="${LC.m + 1}">다음: ${g.mem[LC.m + 1].t} →</button>` : g.q.length ? '<button class="hot" data-act="lctab" data-v="quiz">문제 풀러 가기 →</button>' : ''}<button data-act="memend">목록으로</button></div></div>`;
  const done = LC.picked != null;
  return `<div class="row" style="justify-content:space-between"><h3 style="margin:0">${d.t}</h3><span class="mute">${LC.i + 1}/${LC.items.length}</span></div>
<div class="prog" style="margin:10px 0 16px"><i style="width:${LC.i / LC.items.length * 100}%"></i></div>
<div class="card" style="max-width:720px;margin:auto"><p class="qtext" style="text-align:center;font-weight:700;font-size:24px">${esc(it.c[0])}</p>${optsHTML(it.opts.map(esc), LC.picked, it.ans, 'mempick')}
${done ? `<div class="exs small" style="margin-top:12px">${LC.picked === it.ans ? '⭕ 정답!' : '❌ 조금 뒤에 한 번 더 나와요.'} <b>${esc(it.c[0])}</b> → ${esc(it.c[1])}${it.c[2] ? ' · ' + esc(it.c[2]) : ''}</div><button class="pri" data-act="memnext" style="width:100%;margin-top:14px">다음 →</button>` : ''}
<button data-act="memend" style="margin-top:14px">그만하고 목록으로</button></div>`;
}
function vLecture(g) {
  if (LC.id !== g.id) Object.assign(LC, {id:g.id, tab:'note', items:null});
  const nx = lecSet(g)[g.lec], nm = x => x.own ? x.title : `${x.lec}강. ${x.title}`, ok = g.q.filter((_, i) => S.gok[g.id + ':' + i]).length;
  const tabs = [['note', '① 핵심 정리'], ['mem', `② 암기 ${memDone(g)}/${memAll(g)}`], ...(g.q.length ? [['quiz', `③ 문제 ${ok}/${g.q.length}`]] : [])];
  const go = (t, n) => `<button class="pri" data-act="lctab" data-v="${t}">${n} →</button>`;
  const body = LC.tab === 'mem' ? vMem(g) : LC.tab === 'quiz' ? `<div class="row" style="margin-bottom:14px"><button class="hot" data-act="lcmock" data-v="${g.id}">⏱ 문제당 20초 실전으로 풀기</button><button data-act="greset" data-v="${g.id}">문제 다시 풀기</button></div>${gCards(g)}
<div class="row" style="margin-top:20px">${nx ? `<a href="#grammar-${nx.id}"><button class="pri">다음: ${nm(nx)} →</button></a>` : `<button class="hot" data-act="lcmock" data-v="${g.own || 'lec'}">전체 섞어 풀기 →</button>`}</div>`
  : `<div class="grid" style="align-items:start">${g.notes.map(n => `<div class="card"><h3>${n[0]}</h3><ul class="gpoints" style="padding-left:1.2em;margin:0">${n[1].map(p => `<li>${p}</li>`).join('')}</ul></div>`).join('')}</div>
${g.trap ? `<div class="card" style="margin-top:16px"><div class="tip"><b>함정 주의</b><br>${g.trap}</div></div>` : ''}<div class="row" style="margin-top:20px">${go('mem', '암기하러 가기')}</div>`;
  return `<a href="#${OWN[g.own] || 'grammar'}">← ${g.own === 'gn' ? '필기노트 목차' : g.own === 'gi' ? '기출 단어장' : '문법 목차'}</a><h2 style="margin-top:12px">${nm(g)}</h2><p class="mute">📌 ${g.sum}</p>
<div class="row" style="margin-bottom:16px">${tabs.map(t => `<button class="chip ${LC.tab === t[0] ? 'on' : ''}" data-act="lctab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;
}

// ---------- 기출 단어장 · 필기노트 ----------
const OWN = {gi:'gichul', gn:'gnote', gv:'gvoca'};  // 자료 → 화면 이름
const GI = {gi:0, gv:0};  // 단어장마다 보고 있는 DAY
const lecCards = set => `<div class="grid" style="margin-bottom:32px">${set.map(g => { const ok = g.q.filter((_, i) => S.gok[g.id + ':' + i]).length, md = memDone(g), ma = memAll(g); return `<a href="#grammar-${g.id}" style="text-decoration:none;color:inherit"><div class="card" style="height:100%">
 <div class="row" style="justify-content:space-between"><span class="tag">${g.own ? g.tag || '총정리' : g.lec + '강'}</span><span class="small mute">암기 ${md}/${ma}${g.q.length ? ` · 문제 ${ok}/${g.q.length}` : ''}</span></div>
 <h3 style="margin-top:10px">${g.title}</h3><p class="small mute" style="margin:0">${g.sum}</p>
 <div class="prog" style="margin-top:12px"><i style="width:${(md + ok) / (ma + g.q.length) * 100}%;background:var(--acc)"></i></div></div></a>`; }).join('')}</div>`;
function vGichul() {
  if (!hasGi) return `<h2>기출 단어장</h2>${lockCard()}`;
  return vBook('gi', '기출 단어장', '30일 · 하루 단어 25개 + 콜로케이션 5개 + 변형 문제 3개.', '변형 문제') + `<h3>시험 전 총정리</h3>${lecCards([GICHUL.sum])}`;
}
function vGvoca() {
  if (!hasGv) return `<h2>필기 단어장</h2>${lockCard()}`;
  return vBook('gv', '필기 단어장', `문법 필기노트에 나오는 영어 단어·표현을 단원 순서로 모두 모았어요. 카드로 외우고 → 테스트하고 → 헷갈리는 짝 문제로 마무리하세요. DAY ${NV}는 아는지 확인만 하는 쉬운 단어예요.`, '헷갈리는 짝 문제');
}
function vBook(lv, name, intro, qname) {
  if (!GI[lv]) GI[lv] = shortDay(firstDay(lv) || COURSE[lv].from + 1);
  const D = GI[lv], n = COURSE[lv].from + D, g = GRAMMAR.find(x => x.id === lv + D), a = W.filter(x => x.lv === lv), qs = GQ.filter(q => q.g.own === lv && q.g.day);
  return `<h2>${name}</h2>
<p class="mute">${intro} 외운 단어 ${a.filter(x => known(x.w)).length}/${a.length} · 맞힌 문제 ${qs.filter(q => S.gok[q.key]).length}/${qs.length}</p>
<section class="card">${dayMap(lv, 'giday', n)}</section>
<section class="card" id="gipanel" style="margin:20px 0;scroll-margin-top:72px">
 <div class="row" style="justify-content:space-between"><h3 style="margin:0">DAY ${D}${dayTitle(n) ? ' · ' + dayTitle(n) : ''}</h3><span class="tag">${S.dayDone[n] ? '완료 ✓' : dayPct(n) + '% 외움'}</span></div>
 <div class="row" style="margin-top:12px"><button class="pri" data-act="dayGo" data-v="${n}">카드로 외우기</button><button data-act="gilist" data-v="${n}">목록 보기 · 뜻 가리기</button><button class="hot" data-act="dayTest" data-v="${n}">단어 테스트 (${dayWords(n).length}문제)</button><button data-act="gilisten" data-v="${n}">🎧 듣기 테스트</button></div>
</section>
<div class="row" style="justify-content:space-between;margin-bottom:12px"><h3 style="margin:0">DAY ${D} ${qname}</h3><div class="row"><button data-act="greset" data-v="${g.id}">다시 풀기</button><button class="hot" data-act="lcmock" data-v="${lv}">⏱ ${qs.length}문제에서 섞어 실전</button></div></div>
${gCards(g)}
<div class="row" style="margin:20px 0 32px">${D > 1 ? `<button data-act="giday" data-v="${n - 1}">← DAY ${D - 1}</button>` : ''}${D < COURSE[lv].len ? `<button class="pri" data-act="giday" data-v="${n + 1}">DAY ${D + 1} →</button>` : ''}</div>`;
}
function vGnote() {
  if (!hasGn) return `<h2>문법 필기노트</h2>${lockCard()}`;
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">문법 필기노트</h2><button class="hot" data-act="lcmock" data-v="gn">⏱ 전체 문제 섞어 풀기</button></div>
<p class="mute">필기를 읽고 → 가린 답을 떠올려 외우고 → 문제로 확인하는 순서예요. 암기 ${GNOTE.reduce((n, g) => n + memAll(g), 0)}개 · 문제 ${GNOTE.reduce((n, g) => n + g.q.length, 0)}개</p>${lecCards(GNOTE)}`;
}

function vGrammar(id) {
  const g = GRAMMAR.find(x => x.id === id);
  if (g && g.lec) return vLecture(g);
  if (g && g.day) { GI[g.own] = g.day; return g.own === 'gv' ? vGvoca() : vGichul(); }
  const CH = GRAMMAR.filter(x => !x.lec && !x.own);
  if (!g) return `<h2>토익 문법</h2>
<div class="row" style="justify-content:space-between"><h3 style="margin:0">문법 총정리 8강</h3><button class="hot" data-act="lcmock" data-v="lec">⏱ 8강 문제 섞어 풀기</button></div>
<p class="mute">핵심 정리를 읽고 → 외울 것을 외우고 → 비슷한 문제로 확인하는 순서예요. 암기 ${LECTURE.reduce((n, g) => n + memAll(g), 0)}개 · 문제 ${LECTURE.reduce((n, g) => n + g.q.length, 0)}개</p>
${lecCards(LECTURE)}
<h3>챕터별 문법</h3><p class="mute">Part 5·6에 매번 나오는 핵심 문법을 챕터별로 정리했어요. 정리를 읽고 바로 아래 실전 문제로 확인하세요.</p>
<div class="grid">${CH.map((g, n) => { const ok = g.q.filter((_, i) => S.gok[g.id + ':' + i]).length; return `<a href="#grammar-${g.id}" style="text-decoration:none;color:inherit"><div class="card" style="height:100%">
 <div class="row" style="justify-content:space-between"><span class="tag">${g.tag}</span><span class="small mute">${ok}/${g.q.length} 정답</span></div>
 <h3 style="margin-top:10px">${n + 1}. ${g.title}</h3><p class="small mute" style="margin:0">${g.formula.replace(/<[^>]+>/g, '')}</p>
 <div class="prog" style="margin-top:12px"><i style="width:${ok / g.q.length * 100}%;background:var(--acc)"></i></div></div></a>`; }).join('')}</div>`;
  const n = CH.indexOf(g), nx = CH[n + 1];
  return `<a href="#grammar">← 문법 목차</a>
<h2 style="margin-top:12px">${n + 1}. ${g.title} <span class="tag">${g.tag}</span></h2>
<div class="grid" style="align-items:start">
 <div class="card"><h3>핵심 정리</h3><ul class="gpoints" style="padding-left:1.2em">${g.points.map(p => `<li>${p}</li>`).join('')}</ul>
  <div class="formula">📌 ${g.formula}</div>
  <div class="tip" style="margin-top:12px"><b>함정 주의</b><br>${g.trap}</div></div>
 <div class="card"><h3>토익 예문</h3>${g.ex.map(e => `<div class="exs" style="margin-bottom:10px">${esc(e[0])} ${sayBtn(e[0], '🔊')}<br><span class="small mute">${esc(e[1])}</span></div>`).join('')}</div>
</div>
<h3 style="margin-top:24px">실전 문제</h3>
${gCards(g)}
<div class="row" style="margin-top:20px"><button data-act="greset" data-v="${g.id}">문제 다시 풀기</button>${nx ? `<a href="#grammar-${nx.id}"><button class="pri">다음: ${nx.title} →</button></a>` : '<a href="#mock"><button class="hot">Part 5 실전으로 →</button></a>'}</div>`;
}
function gPick(k, v) {
  const q = GQ.find(x => x.key === k); if (!q || G[k] != null) return;
  G[k] = v;
  if (v === q.ans) { S.gok[k] = 1; delete S.gw[k]; } else { S.gw[k] = (S.gw[k] || 0) + 1; }
  tick(); render();
}

// ---------- Part 5 실전 ----------
const M = {src:'', lv:'lv800', n:15, qs:null, i:0, score:0, picked:null, left:20, times:[], timer:null};
function startMock() {
  // src: '' 어휘+문법 / 'lec' 총정리 8강 전체 / 'gi' 기출 변형 문제 / 'gn' 필기노트 / 'lec1'… 한 강만
  const nv = M.src ? 0 : Math.round(M.n / 2), ng = M.n - nv;
  const vp = shuffle(W.filter(x => x.ex && inLv(x, M.lv, 0))).slice(0, nv).map(x => { const all = shuffle([x, ...distract(x, 3, true, true)]); return {text:blank(x.ex), done:hl(x.ex), opts:all.map(o => esc(o.w)), ans:all.indexOf(x), exp:`<b>${esc(x.w)}</b> ${esc(x.ko)} — ${esc(x.exKo)}<br>💡 ${esc(x.tip)}`, w:x.w}; });
  const gp = shuffle(GQ.filter(q => !M.src || (M.src === 'lec' ? q.g.lec && !q.g.own : OWN[M.src] ? q.g.own === M.src : q.g.id === M.src))).slice(0, ng).map(q => ({text:esc(q.text), done:esc(q.text), opts:q.opts.map(esc), ans:q.ans, exp:`[${q.g.title}] ${esc(q.exp)}`, gk:q.key}));
  M.qs = shuffle([...vp, ...gp]); M.i = 0; M.score = 0; M.picked = null; M.times = [];
  render(); mTimer();
}
function mTimer() {
  clearInterval(M.timer); const q = M.qs[M.i]; M.left = q.left || 20;
  M.timer = setInterval(() => { M.left--; const e = $('tm'); if (e) e.textContent = M.left > 0 ? M.left + '초' : '시간 초과!'; if (M.left <= 0) mPick(-1); }, 1000);
}
function mPick(v) {
  if (!M.qs || M.picked != null) return;
  clearInterval(M.timer);
  const q = M.qs[M.i]; M.picked = q.pk = v; q.sec = 20 - Math.max(0, M.left); M.times.push(q.sec);
  const ok = v === q.ans; if (ok) M.score++;
  if (q.w) grade(byW[q.w], ok);
  if (q.gk) { if (ok) { S.gok[q.gk] = 1; delete S.gw[q.gk]; } else S.gw[q.gk] = (S.gw[q.gk] || 0) + 1; tick(); }
  if (M.i === M.qs.length - 1) { S.mock.push({at:Date.now(), d:today(), s:M.score, n:M.qs.length, t:Math.round(M.times.reduce((a, b) => a + b, 0) / M.times.length)}); S.mock = S.mock.slice(-10); save(); }
  render();
}
const MSRC = [['', '어휘 + 문법'], ['lec', '문법 총정리 8강'], ...(hasGi ? [['gi', '기출 변형 문제']] : []), ...(hasGn ? [['gn', '필기노트']] : []), ...(hasGv ? [['gv', '필기 단어 짝 문제']] : [])];
function vMock() {
  if (!M.qs) return `<h2>Part 5 실전 모의</h2>
<p class="mute">실제 토익 Part 5처럼 어휘 문제와 문법 문제가 섞여 나와요. 900점을 노린다면 <b>문제당 20초 안에</b> 풀어야 Part 7 시간을 벌 수 있어요.</p>
<div class="card" style="max-width:720px">
 <h3>문제 종류</h3><div class="row">${MSRC.map(([k, v]) => `<button class="chip ${M.src === k ? 'on' : ''}" data-act="msrc" data-v="${k}">${v}</button>`).join('')}</div>
 ${M.src ? '' : `<h3 style="margin-top:18px">어휘 수준</h3><div class="row">${lvChips(M.lv, 'mlv', [['all', '전체']], ['nor', 'gi', 'gv'])}</div>`}
 <h3 style="margin-top:18px">문제 수</h3><div class="row">${[10, 15, 30].map(n => `<button class="chip ${M.n === n ? 'on' : ''}" data-act="mn" data-v="${n}">${n}문제</button>`).join('')}</div>
 <button class="hot" data-act="mstart" style="margin-top:16px;width:100%">시작 (문제당 20초)</button>
</div>
${S.mock.length ? `<div class="card" style="max-width:720px;margin-top:16px"><h3>최근 기록</h3>${S.mock.slice().reverse().map(r => `<div style="margin:8px 0"><div class="row small" style="justify-content:space-between"><span>${r.d}</span><span>${r.s}/${r.n} · 평균 ${r.t}초</span></div><div class="prog"><i style="width:${r.s / r.n * 100}%;background:${r.t <= 20 ? 'var(--ok)' : 'var(--acc)'}"></i></div></div>`).join('')}</div>` : ''}`;
  if (M.i >= M.qs.length) {
    const avg = Math.round(M.times.reduce((a, b) => a + b, 0) / M.times.length);
    return `<h2>실전 결과</h2><div class="card" style="max-width:720px"><div class="stat" style="font-size:56px">${M.score} / ${M.qs.length}</div>
<p>문제당 평균 <b>${avg}초</b> ${avg <= 20 ? '— 시간 관리 좋아요!' : '— 목표는 20초! 문법 공식을 떠올리는 속도를 올려봐요.'}</p>
<p class="mute small">틀린 문제는 오답노트에 모였어요.</p>
<div class="row"><button class="hot" data-act="mstart">다시 풀기</button><button data-act="mprev">← 문제 다시 보기</button><a href="#notes"><button>오답노트 보기</button></a><button data-act="mreset">설정 바꾸기</button></div></div>`;
  }
  const q = M.qs[M.i], done = M.picked != null;
  return `<div class="row" style="justify-content:space-between"><h2 style="margin:0">Part 5 · ${M.i + 1}/${M.qs.length}</h2><span class="timer" id="tm">${done ? (M.picked === -1 ? '시간 초과!' : q.sec + '초') : M.left + '초'}</span></div>
<div class="prog" style="margin:10px 0 16px"><i style="width:${M.i / M.qs.length * 100}%;background:var(--acc)"></i></div>
<div class="card" style="max-width:760px;margin:auto"><p class="qtext">${done ? q.done : q.text}</p>${optsHTML(q.opts, done ? M.picked : null, q.ans, 'mpick')}
${done ? `<div class="exs small" style="margin-top:12px">${M.picked === q.ans ? '⭕ 정답!' : '❌ 정답은 ' + 'ABCD'[q.ans]} — ${q.exp}</div><button class="pri" data-act="mnext" style="width:100%;margin-top:14px">다음 →</button>` : ''}${prevBtn(M.i, 'mprev')}</div>`;
}

// ---------- 2026 트렌드 ----------
const TR = {tab:'info', p6:0, p2:0, a6:{}, a2:{}};
const letters = i => 'ABCD'[i];
function vTrend() {
  const tabs = [['info', '경향 분석'], ['p5', 'Part 5·6 문법·어휘'], ['p6', 'Part 6 지문'], ['p2', 'Part 2 간접 응답']];
  const head = `<h2>2026 토익 트렌드</h2><div class="row" style="margin-bottom:16px">${tabs.map(t => `<button class="chip ${TR.tab === t[0] ? 'on' : ''}" data-act="trtab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  if (TR.tab === 'p5') return head + `<p class="mute">최근 시험에서 어려웠거나 정답으로 나온 유형을 본떠 새로 만든 문제예요. Part 5 실전에도 섞여 나와요.</p><div class="grid">${TREND_P5.map(g => { const ok = g.q.filter((_, i) => S.gok[g.id + ':' + i]).length; return `<a href="#grammar-${g.id}" style="text-decoration:none;color:inherit"><div class="card" style="height:100%"><div class="row" style="justify-content:space-between"><span class="tag">2026</span><span class="small mute">${ok}/${g.q.length} 정답</span></div><h3 style="margin-top:10px">${g.title}</h3><p class="small mute" style="margin:0">${g.formula.replace(/<[^>]+>/g, '')}</p></div></a>`; }).join('')}</div>`;
  if (TR.tab === 'p6') {
    const n = TR.p6, p = TREND_P6[n], all = p.q.every((_, i) => TR.a6[n + ':' + i] != null);
    const text = esc(p.x).replace(/\[(\d)\]/g, (_, k) => { const q = p.q[k - 1], a = TR.a6[n + ':' + (k - 1)]; return a == null ? `<b>[${k}]_____</b>` : `<b>${esc(q[0][q[1]])}</b>`; }).replace(/\n/g, '<br>');
    return head + `<div class="row" style="justify-content:space-between"><h3 style="margin:0">${p.t}</h3><span class="mute">${n + 1}/${TREND_P6.length}</span></div>
<div class="grid" style="align-items:start;margin-top:12px"><div class="card"><p style="margin:0;font-size:17px;line-height:1.8">${text}</p>${all ? `<div class="exs small" style="margin-top:14px"><b>해석</b><br>${esc(p.k)}</div>` : ''}</div>
<div>${p.q.map((q, i) => { const a = TR.a6[n + ':' + i]; return `<div class="card" style="margin-bottom:12px"><b>[${i + 1}]</b>${optsHTML(q[0].map(esc), a, q[1], 'p6pick" data-k="' + i)}${a != null ? `<div class="exs small" style="margin-top:10px">${a === q[1] ? '⭕ 정답!' : '❌ 정답은 ' + letters(q[1])} — ${esc(q[2])}</div>` : ''}</div>`; }).join('')}</div></div>
<div class="row" style="margin-top:8px">${n > 0 ? '<button data-act="p6prev">← 이전 지문</button>' : ''}<button data-act="p6reset">이 지문 다시 풀기</button>${n < TREND_P6.length - 1 ? '<button class="pri" data-act="p6next">다음 지문 →</button>' : ''}</div>`;
  }
  if (TR.tab === 'p2') {
    const n = TR.p2, q = TREND_P2[n], a = TR.a2[n], done = a != null;
    return head + `<p class="mute">질문과 보기 세 개를 소리로만 듣고 고르세요. 답을 고르면 문장과 해설이 나와요.</p>
<div class="card" style="max-width:720px;margin:auto"><div class="row" style="justify-content:space-between"><span class="tag">Part 2</span><span class="mute">${n + 1}/${TREND_P2.length}</span></div>
<button class="bigsay" data-act="p2play" style="display:block;margin:14px auto">🔊 ${done ? '다시 ' : ''}듣기</button>
${done ? `<p class="qtext" style="text-align:center"><b>${esc(q[0])}</b><br><span class="mute small">${esc(q[3])}</span></p>` : ''}
<div class="opts">${q[1].map((o, i) => `<button class="opt ${done ? i === q[2] ? 'ok' : i === a ? 'no' : '' : ''}" data-act="p2pick" data-v="${i}" ${done ? 'disabled' : ''}>${letters(i)}. ${done ? esc(o) : ''}</button>`).join('')}</div>
${done ? `<div class="exs small" style="margin-top:12px">${a === q[2] ? '⭕ 정답!' : '❌ 정답은 ' + letters(q[2])} — ${esc(q[4])}</div>` : ''}
<div class="row" style="margin-top:14px">${n > 0 ? '<button data-act="p2prev">← 이전 문제</button>' : ''}${done && n < TREND_P2.length - 1 ? '<button class="pri" data-act="p2next" style="flex:1">다음 문제 →</button>' : ''}${done && n === TREND_P2.length - 1 ? `<b>${TREND_P2.filter((x, i) => TR.a2[i] === x[2]).length} / ${TREND_P2.length} 정답</b><button data-act="p2reset">처음부터 다시</button>` : ''}</div></div>`;
  }
  const li = a => `<ul style="padding-left:1.2em;margin:0">${a.map(x => `<li style="margin:8px 0">${x}</li>`).join('')}</ul>`;
  return head + `<div class="grid" style="align-items:start">
<div class="card"><h3>실제 시험에서 확인된 것</h3><p class="small mute">2026년 11월 29일 시험, 해커스 분석 기준</p>${li([
  'RC 난이도가 8월 <b>중</b> → 9월 <b>중상</b> → 10~11월 대체로 <b>상</b>으로 올라갔어요.',
  'Part 5 오답률 <b>21.7%</b> (1년 평균 16.8%). 어휘보다 <b>문법</b>이 까다로웠어요: 인칭대명사의 격, by means of, 능동·수동.',
  'Part 6 오답률 27.3%. there, through, rather than이 정답이었고, 문맥으로 푸는 <b>형용사 어휘</b>는 오답률이 67.8%였어요.',
  'Part 2는 <b>간접 응답</b>이 어려웠어요. 요청을 돌려서 거절하는 문제의 오답률이 45%였어요.',
  'Part 7은 다중 지문에 오답률 40% 이상 문제가 9개 몰렸어요. 뒤쪽 시간을 남겨 두세요.'])}</div>
<div class="card"><h3>걸러서 볼 것</h3>${li([
  '「2026 트렌드」 책자는 2025년 시험을 바탕으로 한 <b>예측</b>이에요. Part 5가 대체로 평이할 거라고 했지만 11/29 시험은 어려웠어요. 다의어와 간접 응답 예측은 실제와 맞았어요.',
  '"문법이 줄고 어휘·문맥이 70%"라는 블로그 글은 AI 도움을 받아 쓴 글이고 근거 자료가 없어요. 11/29 분석과도 반대라 쓰지 않았어요.',
  '유형별 비율(품사 32% 등)로 도는 숫자 중에는 실제 시험이 아니라 <b>사이트 자체 문제</b>를 센 것이 있어요.',
  '학원 분석도 ETS 공식 발표는 아니에요. 자세한 분석은 한 회차뿐이라, 다음 시험에 그대로 나온다는 뜻은 아니에요.'])}</div>
<div class="card"><h3>이렇게 공부하세요</h3><div class="row" style="flex-direction:column;align-items:stretch">
 <button class="pri" data-act="trtab" data-v="p5">① 문법·어휘 ${TREND_P5.reduce((n, g) => n + g.q.length, 0)}문제</button>
 <button class="pri" data-act="trtab" data-v="p6">② Part 6 지문 ${TREND_P6.length}개</button>
 <button class="pri" data-act="trtab" data-v="p2">③ Part 2 간접 응답 ${TREND_P2.length}문제</button>
 <button class="hot" data-act="trvoca">④ 트렌드 단어 ${TREND_VOCA.length}개 외우기</button></div></div></div>`;
}
let p2run = 0;
function playP2() {
  const q = TREND_P2[TR.p2], run = ++p2run; hush();
  const seq = [q[0], ...q[1].map((o, i) => letters(i) + '. ' + o)];
  const next = k => { if (run !== p2run || k >= seq.length || TR.tab !== 'p2' || location.hash !== '#trend') return; say(seq[k], null, () => setTimeout(() => next(k + 1), 500)); };
  next(0);
}

// ---------- 오답노트 ----------
let NT = 'word';
function vNotes() {
  const ww = W.filter(x => uniq(x) && S.wrong[x.w]).sort((a, b) => S.wrong[b.w] - S.wrong[a.w]);
  const st = W.filter(x => uniq(x) && S.star[x.w]);
  const gw = GQ.filter(q => S.gw[q.key]);
  const tabs = [['word', `틀린 단어 ${ww.length}`], ['star', `별표 ${st.length}`], ['gram', `틀린 문법 ${gw.length}`]];
  const wl = a => a.length ? `<div class="list">${a.map(x => `<div class="li">${boxDot(x.w)}<div><span class="en">${esc(x.w)}</span> <span class="small mute">${S.wrong[x.w] ? S.wrong[x.w] + '번 틀림' : ''}</span></div><div class="ko">${esc(x.ko)}${x.mn ? `<div class="small mute">💡 ${esc(x.mn)}</div>` : ''}</div><div class="row" style="flex-wrap:nowrap">${sayBtn(x.w, '🔊')}<button class="ico" data-act="star" data-w="${esc(x.w)}" aria-label="별표">${S.star[x.w] ? '★' : '☆'}</button></div></div>`).join('')}</div>` : '<p class="mute">아직 없어요. 퀴즈를 풀면 여기에 모여요.</p>';
  let body;
  if (NT === 'word') body = `${ww.length ? `<div class="row" style="margin-bottom:12px"><button class="hot" data-act="nquiz" data-v="wrong">오답 단어 퀴즈</button><button data-act="nclear" data-v="wrong">오답 기록 비우기</button></div>` : ''}${wl(ww)}`;
  if (NT === 'star') body = `${st.length ? `<div class="row" style="margin-bottom:12px"><button class="pri" data-act="nquiz" data-v="star">별표 단어 퀴즈</button></div>` : ''}${wl(st)}`;
  if (NT === 'gram') body = gw.length ? `<div class="row" style="margin-bottom:12px"><button data-act="nclear" data-v="gw">문법 오답 비우기</button></div><div class="grid">${gw.map(q => `<div class="card"><span class="tag">${q.g.title}</span><p style="font-weight:500">${esc(q.text).replace('____', `<b style="color:var(--acc)">${esc(q.opts[q.ans])}</b>`)}</p><p class="small mute">${esc(q.exp)}</p><a href="#grammar-${q.g.id}">챕터 복습 →</a></div>`).join('')}</div>` : '<p class="mute">틀린 문법 문제가 없어요.</p>';
  return `<h2>오답노트</h2><div class="row" style="margin-bottom:16px">${tabs.map(t => `<button class="chip ${NT === t[0] ? 'on' : ''}" data-act="ntab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`;
}

// ---------- 기기 연동 ----------
const SYNC_ERR = {token:'토큰이 맞지 않거나 만료됐어요. 새 토큰으로 다시 연결해 주세요.', scope:'토큰에 gist 권한이 없거나 GitHub가 요청을 거절했어요. 잠시 뒤에도 그대로면 새 토큰으로 연결해 주세요.', format:'저장된 기록을 읽지 못했어요. 이 기기의 기록은 그대로 있어요.', net:'인터넷에 연결되면 다시 맞출게요. 이 기기의 기록은 그대로 있어요.'};
const syncText = () => SYNC.status === 'ok' ? `☁️ 연동됨 · ${new Date(SYNC.at).toLocaleTimeString('ko-KR', {hour:'numeric', minute:'2-digit'})}에 맞춤` : SYNC.status ? '⚠️ ' + SYNC_ERR[SYNC.status] : '☁️ 기록을 맞추는 중…';
const syncChip = () => `<a href="#prefs" class="small" id="syncchip">${SYNC.token ? syncText() : '☁️ 휴대폰·컴퓨터 기록 연동하기'}</a>`;
const syncCard = () => `<div class="card" id="synccard"><h3>휴대폰·컴퓨터 기록 연동</h3>${SYNC.token ? `<p id="syncst" role="status">${syncText()}</p><p class="small mute">공부하면 ${PEOPLE[WHO].n}의 기록으로 자동 저장되고, 상대의 공부량도 1분마다 새로 가져와요.</p><div class="row"><button class="pri" data-act="syncnow">지금 맞추기</button><button data-act="syncoff">이 기기 연동 해제</button></div>`
 : `<p class="small">갛과 은의 모든 기기에서 <b>같은 GitHub 계정의 토큰</b>으로 한 번씩만 연결해 주세요. 그래야 대결 그래프에 서로의 공부량이 보여요. 기록은 사람마다 따로 저장돼요.</p><ol class="small" style="padding-left:1.3em">
 <li><a href="https://github.com/settings/tokens/new?scopes=gist&description=toeic-sync" target="_blank" rel="noopener">GitHub 토큰 만들기</a>를 열고 로그인해요.</li>
 <li><b>gist</b>만 체크된 것을 확인하고, 만료 기간(Expiration)을 시험 뒤로 정해요.</li>
 <li>맨 아래 <b>Generate token</b>을 누르고, <b>ghp_</b>로 시작하는 글자를 복사해 아래에 붙여 넣어요.</li></ol>
 <form id="syncf" class="row"><input id="synctk" type="password" autocomplete="off" placeholder="ghp_…" aria-label="GitHub 토큰" style="flex:1;min-width:160px"><button class="pri" id="syncb">연결</button></form><p id="syncm" class="small" role="status" style="color:var(--bad)"></p>
 <p class="small mute">기록은 본인 GitHub의 secret gist에 저장돼요. 목록에는 안 나오지만 주소를 아는 사람은 볼 수 있어요. 토큰은 그 GitHub 계정의 gist를 읽고 고칠 수 있는 열쇠예요. 메신저로 보내지 말고 상대 기기에 직접 입력해 주고, 둘만 쓰세요.</p>`}</div>`;
app.addEventListener('submit', async e => {
  if (e.target.id !== 'syncf') return;
  e.preventDefault();
  const tk = $('synctk').value.trim(), m = $('syncm'), b = $('syncb');
  if (!tk) { m.textContent = '토큰을 붙여 넣어 주세요.'; return; }
  b.disabled = true; b.textContent = '연결 중…'; m.textContent = '';
  try { await SYNC.connect(tk); render(); toast('기록을 연동했어요'); }
  catch (err) { b.disabled = false; b.textContent = '연결'; m.textContent = SYNC_ERR[err.code === 401 ? 'token' : err.code ? 'scope' : 'net']; }
});
// 다른 기기의 기록이 합쳐졌을 때: 저장하고, 입력·재생 중이 아니면 화면을 새로 그려요
SYNC.onMerge = () => {
  store();
  Object.keys(COURSE).flatMap(lvDays).forEach(d => { if (!S.dayDone[d] && dayWords(d).every(x => known(x.w))) S.dayDone[d] = today(); });
  save();
  if (!T.playing && !/INPUT|SELECT/.test(document.activeElement.tagName) && !document.querySelector('.dlg')) render();
};
SYNC.onStatus = () => { if ($('syncst')) $('syncst').textContent = syncText(); if ($('syncchip') && SYNC.token) $('syncchip').textContent = syncText(); };

// ---------- 두 사람: 기록 나누기와 대결 ----------
// 공부량 1개 = 카드 1장 넘기기 또는 문제 1개 풀기 (S.days에 날짜별로 쌓여요)
const rivalId = () => Object.keys(PEOPLE).find(k => k !== WHO);
const parse = k => { try { return JSON.parse(lsGet(k) || 'null'); } catch (e) { return null; } };
const learned = b => Object.keys(b).filter(k => b[k] >= 2 && !k.startsWith('lec:')).length;
SYNC.onRival = (w, f) => {
  if (!Object.hasOwn(PEOPLE, w)) return;
  const r = {days:{}, known:0, gok:0}, b = {};
  for (const k in f) { const i = k.indexOf('|'), a = k.slice(0, i), n = k.slice(i + 1); if (a === 'days') r.days[n] = f[k]; else if (a === 'box') b[n] = f[k]; else if (a === 'gok') r.gok++; }
  r.known = learned(b);
  const v = JSON.stringify(r); if (v === lsGet('toeic-rival:' + w)) return;
  try { localStorage.setItem('toeic-rival:' + w, v); } catch (e) {}
  if (/^(#home|#duel|)$/.test(location.hash) && !/INPUT|SELECT/.test(document.activeElement.tagName) && !document.querySelector('.dlg')) render();
};
function person(w) {
  if (w === WHO) return {days:S.days, known:learned(S.box), gok:Object.keys(S.gok).length};
  const r = SYNC.token && parse('toeic-rival:' + w); if (r) return r;  // 연동 중이면 연동된 기록, 아니면 이 기기에 있는 기록
  const s = parse(OLD_KEY + ':' + w); return s ? {days:s.days || {}, known:learned(s.box || {}), gok:Object.keys(s.gok || {}).length} : null;
}
const addDays = (d, n) => { d = new Date(d); d.setDate(d.getDate() + n); return d; };
const monday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return addDays(d, -((d.getDay() + 6) % 7)); };
const sumDays = (days, from) => Array.from({length:7}, (_, i) => days[ds(addDays(from, i))] || 0).reduce((a, b) => a + b, 0);
function duel() {
  const ids = Object.keys(PEOPLE), m = monday();
  const P = ids.map(id => { const p = person(id) || {days:{}, known:0, gok:0, none:true}; return {id, ...PEOPLE[id], ...p, today:p.days[today()] || 0, week:sumDays(p.days, m), streak:streakOf(p.days), wins:0}; });
  // 지난 주(월~일)까지의 전적. 둘 다 쉰 주는 세지 않아요
  const first = P.flatMap(p => Object.keys(p.days)).sort()[0];
  if (first) for (let w = addDays(m, -7); ds(addDays(w, 6)) >= first; w = addDays(w, -7)) { const [a, b] = P.map(p => sumDays(p.days, w)); if (a > b) P[0].wins++; else if (b > a) P[1].wins++; }
  const me = P.find(p => p.id === WHO), ri = P.find(p => p.id !== WHO), gap = me.week - ri.week;
  const msg = ri.none ? `아직 ${ri.n}의 기록이 없어요. ${ri.n}도 시작하면 바로 대결이에요!`
    : !me.week && !ri.week ? '이번 주는 아직 0 대 0. 먼저 시작하는 사람이 앞서가요!'
    : gap > 0 ? `${me.n}이 <b>${gap}개</b> 앞서고 있어요! ${ri.n}이 따라오기 전에 더 벌려요 🔥`
    : gap < 0 ? `${ri.n}이 <b>${-gap}개</b> 앞서요. 딱 <b>${1 - gap}개</b>만 더 하면 역전! 💪` : `${me.week} 대 ${ri.week}, 동점! 지금 한 문제면 앞서가요 ⚡`;
  return {P, msg, ri};
}
const duKey = p => `<i class="du-key" style="background:${p.c}"></i>${p.n}`;
const duBars = P => { const mx = Math.max(1, ...P.map(p => p.week)); return P.map(p => `<div class="du-bar"><b>${duKey(p)}</b><div class="t"><i style="width:${p.week / mx * 80}%;background:${p.c}"></i><b>${p.week.toLocaleString()}</b></div></div>`).join(''); };
const duelCard = () => { const {P, msg} = duel(); return `<section class="card" style="margin-top:24px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">⚔️ 이번 주 공부량 대결</h3><a href="#duel">자세히 보기 →</a></div><p style="margin:10px 0">${msg}</p>${duBars(P)}</section>`; };
function duWeek(P) {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  const D = Array.from({length:7}, (_, i) => addDays(t, i - 6)), top = Math.max(1, ...D.flatMap(d => P.map(p => p.days[ds(d)] || 0)));
  const step = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000].find(s => s * 4 >= top) || Math.ceil(top / 4), mx = step * Math.max(2, Math.ceil(top / step)), tk = Array.from({length:mx / step + 1}, (_, i) => i * step);
  const nm = d => `${d.getMonth() + 1}/${d.getDate()} (${'일월화수목금토'[d.getDay()]})`;
  return `<div class="du-chart"><div class="du-ax" aria-hidden="true">${tk.map(v => `<span style="bottom:${v / mx * 100}%">${v.toLocaleString()}</span>`).join('')}</div>
<div class="du-plot">${tk.slice(1).map(v => `<div class="du-gl" style="bottom:${v / mx * 100}%"></div>`).join('')}${D.map(d => { const v = P.map(p => p.days[ds(d)] || 0); return `<button class="du-day" aria-label="${nm(d)} ${P.map((p, i) => `${p.n} ${v[i]}개`).join(', ')}">${P.map((p, i) => `<i style="height:${v[i] / mx * 100}%;background:${p.c}"></i>`).join('')}<span class="du-tip"><b>${nm(d)}</b><br>${P.map((p, i) => `${duKey(p)} ${v[i]}개`).join('<br>')}</span></button>`; }).join('')}</div>
<div class="du-x" aria-hidden="true">${D.map((d, i) => `<span>${i === 6 ? '오늘' : '일월화수목금토'[d.getDay()]}</span>`).join('')}</div></div>`;
}
function vDuel() {
  const {P, msg, ri} = duel();
  const rows = [['오늘 공부량', 'today', '개'], ['이번 주 공부량', 'week', '개'], ['연속 학습', 'streak', '일'], ['외운 단어', 'known', '개'], ['맞힌 문법·짝 문제', 'gok', '개'], ['지난 주까지 전적', 'wins', '승']];
  return `<h2>⚔️ ${P[0].n} vs ${P[1].n}</h2>
<div class="grid" style="align-items:start">
<section class="card"><h3>이번 주 공부량</h3><p>${msg}</p>${duBars(P)}<p class="small mute" style="margin-bottom:0">카드 한 장 넘기기, 문제 하나 풀기가 각각 1개예요. 매주 월요일에 새로 시작해요.</p></section>
<section class="card"><div class="row" style="justify-content:space-between;margin-bottom:22px"><h3 style="margin:0">최근 7일</h3><span class="small">${P.map(duKey).join('&emsp;')}</span></div>${duWeek(P)}</section>
<section class="card"><h3>항목별 비교</h3><table class="du-tb"><thead><tr><th></th>${P.map(p => `<th scope="col">${duKey(p)}</th>`).join('')}</tr></thead><tbody>${rows.map(([t, k, u]) => `<tr><th scope="row">${t}</th>${P.map((p, i) => { const win = p[k] > P[1 - i][k]; return `<td class="${win ? 'w' : ''}">${win ? '👑 ' : ''}${p[k].toLocaleString()}${u}</td>`; }).join('')}</tr>`).join('')}</tbody></table></section>
</div>
<div class="row" style="margin-top:20px"><a href="#learn"><button class="pri">카드 외우고 점수 올리기</button></a><a href="#quiz"><button class="hot">퀴즈로 점수 올리기</button></a>${SYNC.token ? '<button data-act="syncnow">상대 기록 새로 가져오기</button>' : ''}</div>
${SYNC.token ? `<p class="small mute" id="syncst" role="status">${syncText()}</p>` : `<div class="tip" style="margin-top:16px">서로 다른 기기로 공부한다면 <a href="#prefs">설정의 기록 연동</a>을 두 사람 기기에 모두 연결해야 ${ri.n}의 공부량이 보여요.</div>`}`;
}
const whoBtns = () => Object.entries(PEOPLE).map(([k, p]) => `<button class="${k === WHO ? 'chip on' : 'chip'}" data-act="who" data-v="${k}"><i class="du-key" style="background:${p.c}"></i>${p.n}</button>`).join('');
const whoCard = () => `<div class="card"><h3>공부하는 사람</h3><p class="small mute">이 기기에서 하는 공부는 <b>${PEOPLE[WHO].n}</b>의 기록에 쌓여요.</p><div class="row">${whoBtns()}</div></div>`;
function vWho() {
  const old = parse(OLD_KEY), n = old ? learned(old.box || {}) : 0;
  return `<section class="card" style="max-width:560px;margin:8vh auto 0;text-align:center"><h2>누가 공부하나요?</h2>
<p>기록은 사람마다 따로 쌓이고, 대결 그래프에서 서로 비교할 수 있어요.</p>
${old ? `<div class="tip" style="margin-bottom:16px">이 기기에 있던 기록(외운 단어 ${n}개)은 <b>지금 고르는 사람</b>의 기록이 돼요. 원래 공부하던 사람을 골라 주세요.</div>` : ''}
<div class="row" style="justify-content:center">${Object.entries(PEOPLE).map(([k, p]) => `<button data-act="who" data-v="${k}" style="flex:1;min-height:96px;font-size:34px;font-family:Jua,sans-serif;background:${p.c};color:#fff">${p.n}</button>`).join('')}</div>
<p class="small mute" style="margin-bottom:0">나중에 설정에서 바꿀 수 있어요.</p></section>`;
}
async function setWho(w) {
  if (w === WHO || !Object.hasOwn(PEOPLE, w)) return;
  hush();
  if (WHO && SYNC.token) { toast('기록을 저장하고 바꾸는 중…'); await Promise.race([SYNC.run(), new Promise(r => setTimeout(r, 4000))]); }
  try {
    const old = !WHO && lsGet(OLD_KEY);
    if (old && !lsGet(OLD_KEY + ':' + w)) {  // 두 사람으로 나누기 전의 기록을 처음 고른 사람에게 옮기고, 원본은 백업으로 남겨요
      localStorage.setItem(OLD_KEY + ':' + w, old);
      const m = lsGet('toeic900-meta'); if (m) localStorage.setItem('toeic900-meta:' + w, m);
      localStorage.setItem(OLD_KEY + '-backup', old); localStorage.removeItem(OLD_KEY);
    }
    localStorage.setItem('toeic-who', w);
  } catch (e) { toast('이 브라우저에 저장하지 못했어요'); return; }
  location.hash = 'home'; location.reload();
}

// ---------- 설정 ----------
function vPrefs() {
  const acc = [['en-US', '미국'], ['en-GB', '영국'], ['en-AU', '호주'], ['en-CA', '캐나다']];
  const has = l => voices.some(v => v.lang.replace('_', '-') === l);
  return `<h2>설정</h2><div class="grid" style="align-items:start">
${whoCard()}
<div class="card"><h3>발음</h3><p class="small mute">토익 LC에는 미국·영국·호주·캐나다 발음이 섞여 나와요. 바꿔 가며 들어보세요.</p>
 <div class="row">${acc.map(a => `<button class="chip ${S.acc === a[0] ? 'on' : ''}" data-act="acc" data-v="${a[0]}">${a[1]}${voices.length && !has(a[0]) ? ' (기기에 없음)' : ''}</button>`).join('')}</div>
 <label style="display:block;margin-top:16px">말하기 속도 <b id="ratev">${S.rate.toFixed(1)}</b>배<br><input id="rate" type="range" min="0.6" max="1.3" step="0.1" value="${S.rate}" style="width:100%;border:0"></label>
 <label class="row" style="margin-top:8px"><input type="checkbox" id="autosay" ${S.autoSay ? 'checked' : ''} style="min-height:auto;width:20px;height:20px"> 카드 넘길 때 자동으로 발음 듣기</label>
 <button data-act="say" data-t="The quarterly report will be distributed to all department heads." style="margin-top:10px">🔊 예문으로 테스트</button></div>
<div class="card"><h3>목표</h3>
 <label>하루 목표 (DAY)<br><select id="goal">${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${S.goalDays === n ? 'selected' : ''}>하루 ${n}과 (${COURSE[course()].per.replace(/\d+/, x => x * n)}단어)</option>`).join('')}</select></label>
 <label style="display:block;margin-top:12px">토익 시험일 (D-day)<br><input id="dday" type="date" value="${esc(S.dday)}"></label>
 <button data-act="resetask" style="background:var(--bad);color:#fff;margin-top:8px">학습 기록 초기화</button></div>
${syncCard()}</div>`;
}

// ---------- 라우터 ----------
const NAV = ['home', 'duel', 'learn', 'list', 'quiz', 'listen', 'gichul', 'grammar', 'gnote', 'gvoca', 'trend', 'mock', 'notes', 'prefs'];
function render() {
  if (!WHO) { app.innerHTML = vWho(); return; }
  const h = location.hash.slice(1) || 'home';
  const g = h.startsWith('grammar-') && GRAMMAR.find(x => x.id === h.slice(8)), page = NAV.includes(h) ? h : h.startsWith('grammar') ? 'grammar' : 'home';
  const base = g && g.own ? OWN[g.own] : page;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + base));
  if (base !== 'mock') clearInterval(M.timer);
  const v = {home:vHome, duel:vDuel, gvoca:vGvoca, learn:vLearn, list:vList, quiz:vQuiz, listen:vListen, gichul:vGichul, grammar:() => vGrammar(h.slice(8)), gnote:vGnote, trend:vTrend, mock:vMock, notes:vNotes, prefs:vPrefs}[page];
  app.innerHTML = v();
}
let lastBase = '';
addEventListener('hashchange', () => {
  const b = location.hash.slice(1);
  if (T.playing && b !== 'list') { T.playing = false; hush(); }
  if (b !== 'mock' && M.timer && M.qs && M.qs[M.i] && M.picked == null) M.qs[M.i].left = M.left;
  if (b === 'mock' && M.qs && M.qs[M.i] && M.picked == null) mTimer();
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
    case 'llv': L.lv = v; L.th = ''; L.day = firstDay(v); buildDeck(); render(); break;
    case 'dayGo': L.lv = dayLv(+v); L.day = +v; L.f = dayPct(+v) === 100 ? 'all' : 'todo'; L.init = 1; buildDeck(); location.hash = 'learn'; render(); scrollTo(0, 0); break;
    case 'dayTest': Q.lv = dayLv(+v); Q.day = +v; Q.type = 'mix'; Q.n = dayWords(+v).length; startQuiz(); scrollTo(0, 0); break;
    case 'giday': { const lv = dayLv(+v); GI[lv] = shortDay(+v); if (location.hash !== '#' + OWN[lv]) location.hash = OWN[lv]; } render(); $('gipanel').scrollIntoView({block:'start', behavior:'smooth'}); break;
    case 'gilist': T.lv = dayLv(+v); T.day = +v; T.q = ''; location.hash = 'list'; break;
    case 'who': setWho(v); break;
    case 'gilisten': LQ.lv = dayLv(+v); LQ.day = +v; LQ.mode = 'word'; LQ.n = dayWords(+v).length; startListen(); location.hash = 'listen'; break;
    case 'planMore': { const n = planMore(); render(); if (n) toast(`${dayName(n)}을 오늘 목표에 추가했어요`); break; }
    case 'tlv': T.lv = v; T.day = 0; render(); break;
    case 'unhide': el.classList.toggle('hide'); break;
    case 'play': T.playing = !T.playing; hush(); if (T.playing) playFrom(T.cur > 0 ? T.cur : 0); else { T.cur = -1; } render(); if (T.playing && T.cur >= 0) { const r = $('row' + T.cur); r && (r.style.outline = '3px solid var(--acc)'); } break;
    case 'qlv': Q.lv = v; Q.day = 0; render(); break;
    case 'qtype': Q.type = v; render(); break;
    case 'qn': Q.n = +v; render(); break;
    case 'qstart': startQuiz(); break;
    case 'qreset': Q.items = null; render(); break;
    case 'qretry': { const ws = Q.wrongs; Q.items = shuffle(ws).map(x => makeQ(x, qType(x))); Q.i = 0; Q.score = 0; Q.picked = null; Q.wrongs = []; render(); autoQ(); break; }
    case 'qpick': { if (Q.picked != null) return; const it = Q.items[Q.i]; Q.picked = it.pk = +v; const ok = +v === it.ans; if (ok) Q.score++; else Q.wrongs.push(it.x); grade(it.x, ok); render(); if (it.type === 'blank') say(it.x.ex); break; }
    case 'lqmode': LQ.mode = v; render(); break;
    case 'lqlv': LQ.lv = v; LQ.day = 0; render(); break;
    case 'lqn': LQ.n = +v; render(); break;
    case 'lqstart': startListen(); scrollTo(0, 0); break;
    case 'lqreset': LQ.items = null; hush(); render(); break;
    case 'lqplay': playLQ(); break;
    case 'lqslow': playLQ(true); break;
    case 'lqpick': { if (LQ.picked != null) return; const it = LQ.items[LQ.i]; LQ.picked = it.pk = +v; const ok = +v === it.ans; if (ok) LQ.score++; else LQ.wrongs.push(it); grade(it.x, ok); render(); break; }
    case 'lqnext': if (moveQ(LQ, LQ.items, 1)) playLQ(); break;
    case 'lqprev': moveQ(LQ, LQ.items, -1); break;
    case 'lqretry': { const ws = LQ.wrongs; LQ.items = shuffle(ws).map(it => { const all = shuffle([it.x, ...distract(it.x, 3, it.mode === 'word' && !!it.x.pos, it.mode === 'sent')]); return {x:it.x, mode:it.mode, all, ans:all.indexOf(it.x)}; }); LQ.i = 0; LQ.score = 0; LQ.picked = null; LQ.wrongs = []; render(); playLQ(); break; }
    case 'qnext': if (moveQ(Q, Q.items, 1)) autoQ(); break;
    case 'qprev': moveQ(Q, Q.items, -1); break;
    case 'gpick': gPick(el.dataset.k, +v); break;
    case 'greset': GRAMMAR.find(g => g.id === v).q.forEach((_, i) => delete G[v + ':' + i]); render(); break;
    case 'lctab': LC.tab = v; LC.items = null; render(); scrollTo(0, 0); break;
    case 'lchide': LC.hide = !LC.hide; render(); break;
    case 'memgo': startMem(+v); render(); scrollTo(0, 0); break;
    case 'mempick': memPick(+v); break;
    case 'memnext': LC.i++; LC.picked = null; render(); break;
    case 'memend': LC.items = null; render(); scrollTo(0, 0); break;
    case 'lcmock': M.src = v; location.hash = 'mock'; startMock(); scrollTo(0, 0); break;
    case 'msrc': M.src = v; render(); break;
    case 'mlv': M.lv = v; render(); break;
    case 'mn': M.n = +v; render(); break;
    case 'mstart': startMock(); break;
    case 'mreset': M.qs = null; if (!MSRC.some(s => s[0] === M.src)) M.src = ''; render(); break;
    case 'mpick': mPick(+v); break;
    case 'mnext': if (moveQ(M, M.qs, 1)) { mTimer(); render(); } break;
    case 'mprev': clearInterval(M.timer); if (M.picked == null && M.qs[M.i]) M.qs[M.i].left = M.left; moveQ(M, M.qs, -1); break;
    case 'course': S.course = v; save(); setCourse(); render(); break;
    case 'syncnow': SYNC.status = ''; SYNC.onStatus(); SYNC.run(); break;
    case 'syncoff': SYNC.disconnect(); render(); toast('이 기기의 연동을 해제했어요. 기록은 남아 있어요'); break;
    case 'trtab': p2run++; hush(); TR.tab = v; render(); scrollTo(0, 0); break;
    case 'trvoca': L.lv = 'lv900'; L.day = 0; L.th = '2026 트렌드'; L.f = 'all'; L.init = 1; buildDeck(); location.hash = 'learn'; break;
    case 'p6pick': TR.a6[TR.p6 + ':' + el.dataset.k] = +v; tick(); render(); break;
    case 'p6prev': TR.p6--; render(); scrollTo(0, 0); break;
    case 'p6next': TR.p6++; render(); scrollTo(0, 0); break;
    case 'p6reset': TREND_P6[TR.p6].q.forEach((_, i) => delete TR.a6[TR.p6 + ':' + i]); render(); scrollTo(0, 0); break;
    case 'p2play': playP2(); break;
    case 'p2pick': p2run++; hush(); TR.a2[TR.p2] = +v; tick(); render(); break;
    case 'p2prev': p2run++; hush(); TR.p2--; render(); break;
    case 'p2next': TR.p2++; render(); if (TR.a2[TR.p2] == null) playP2(); break;
    case 'p2reset': TR.a2 = {}; TR.p2 = 0; render(); break;
    case 'lback': backCard(); break;
    case 'ntab': NT = v; render(); break;
    case 'nquiz': Q.lv = v; Q.type = 'mix'; startQuiz(); break;
    case 'nclear': S[v] = {}; save(); render(); toast('비웠어요'); break;
    case 'acc': S.acc = v; save(); render(); say('Welcome to the TOEIC listening test.'); break;
    case 'resetask': confirmBox('학습 기록(외운 단어, 오답, 별표, 실전 기록)을 모두 지울까요?' + (SYNC.token ? ' 연동된 다른 기기의 기록도 함께 지워져요.' : ''), () => { const keep = {rate:S.rate, acc:S.acc, daily:S.daily, dday:S.dday, autoSay:S.autoSay, course:S.course}; S = {...DEF, box:{}, wrong:{}, star:{}, gw:{}, gok:{}, days:{}, mock:[], dayDone:{}, plan:null, goalDays:S.goalDays, ...keep}; L.deck = []; L.i = 0; L.init = 0; L.day = 0; save(); render(); toast('초기화했어요'); }); break;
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
  if (e.key === 'ArrowLeft') { const b = app.querySelector('[data-act=lback],[data-act=qprev],[data-act=lqprev],[data-act=mprev],[data-act=p2prev],[data-act=p6prev]'); if (b) { b.click(); return; } }
  if (h === 'listen' && LQ.items && LQ.i < LQ.items.length) {
    if (e.key.toLowerCase() === 'r') { playLQ(); return; }
    if (e.key.toLowerCase() === 's') { playLQ(true); return; }
  }
  if ((h === 'listen' && LQ.items && LQ.picked == null) || (h === 'quiz' && Q.items && Q.picked == null) || (h === 'mock' && M.qs && M.picked == null) || (h === 'grammar-' + LC.id && LC.items && LC.picked == null)) {
    const i = 'abcd1234'.indexOf(e.key.toLowerCase()) % 4;
    if (i >= 0 && 'abcd1234'.includes(e.key.toLowerCase())) { const b = app.querySelectorAll('.opt')[i]; b && b.click(); }
  }
  if (e.key === 'Enter') { const n = app.querySelector('[data-act=qnext],[data-act=mnext],[data-act=lqnext],[data-act=memnext]'); if (n) { e.preventDefault(); n.click(); } }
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
const setCourse = () => { T.lv = Q.lv = LQ.lv = course(); T.day = Q.day = LQ.day = 0; Q.items = LQ.items = null; L.init = 0; L.th = ''; L.deck = []; L.i = 0; };
const boot = d => { if (!load() && d && d.S) S = {...DEF, ...d.S}; setCourse(); lastBase = location.hash.slice(1); if (WHO) { SYNC.who = WHO; SYNC.start(S); } render(); };
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});
}

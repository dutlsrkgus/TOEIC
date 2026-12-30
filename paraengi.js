// 파랭이 코스·기출 단어장·필기노트 열기: 자료는 암호화된 paraengi.json으로만 올라가 있어요.
// 비밀번호를 한 번 맞히면 이 기기(localStorage)에 저장하고, 다음부터는 바로 열려요.
const PARAENGI = {
  key: 'toeic-paraengi',
  async open(pw) {
    const res = await fetch('paraengi.json', {cache:'no-cache'});
    if (!res.ok) throw new Error('load');
    const p = await res.json(), bin = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const raw = new TextEncoder().encode(pw.toLowerCase().replace(/[^a-z0-9]/g, ''));
    const base = await crypto.subtle.importKey('raw', raw, 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({name:'PBKDF2', hash:'SHA-256', salt:bin(p.salt), iterations:p.iter}, base, {name:'AES-GCM', length:256}, false, ['decrypt']);
    let out;
    try { out = await crypto.subtle.decrypt({name:'AES-GCM', iv:bin(p.iv)}, key, bin(p.data)); } catch (e) { throw new Error('password'); }
    localStorage.setItem(this.key, new TextDecoder().decode(out));
  }
};
// 이 컴퓨터에 원본 파일(norangi.js)이 없으면, 저장해 둔 단어를 꺼내 써요
if (typeof NORANGI === 'undefined' || typeof GICHUL === 'undefined' || typeof GNOTE === 'undefined' || typeof GVOCA === 'undefined') {
  try {
    const v = JSON.parse(localStorage.getItem(PARAENGI.key) || 'null') || {};
    if (typeof NORANGI === 'undefined' && v.words && v.words.length) { window.NORANGI = v.words; window.EXTRA_EX = v.ex; }
    if (typeof GICHUL === 'undefined' && v.gichul) window.GICHUL = v.gichul;
    if (typeof GNOTE === 'undefined' && v.gnote) window.GNOTE = v.gnote;
    if (typeof GVOCA === 'undefined' && v.gvoca) window.GVOCA = v.gvoca;
  } catch (e) {}
}
